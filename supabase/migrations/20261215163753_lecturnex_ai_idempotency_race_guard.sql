CREATE OR REPLACE FUNCTION private.reserve_lecturnex_ai_request(p_request_id uuid, p_task_type text, p_daily_limit integer DEFAULT 5, p_minute_limit integer DEFAULT 2)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_user uuid := auth.uid();
  v_existing private.ai_request_guard%rowtype;
  v_daily bigint;
  v_minute bigint;
begin
  if v_user is null then raise exception 'authentication_required' using errcode = '28000'; end if;
  if p_request_id is null or p_task_type is null or length(p_task_type) > 50 then
    raise exception 'invalid_request' using errcode = '22023';
  end if;
  select * into v_existing from private.ai_request_guard
   where id = p_request_id and owner_user_id = v_user;
  if found then
    return jsonb_build_object('allowed', false, 'duplicate', true, 'status', v_existing.status);
  end if;
  perform pg_advisory_xact_lock(hashtextextended(v_user::text, 0));

  -- Recheck after acquiring the per-user lock so simultaneous retries stay idempotent.
  select * into v_existing from private.ai_request_guard
   where id = p_request_id and owner_user_id = v_user;
  if found then
    return jsonb_build_object('allowed', false, 'duplicate', true, 'status', v_existing.status);
  end if;

  -- The guard only needs a 30-day idempotency and rate-limit window.
  delete from private.ai_request_guard
   where owner_user_id = v_user
     and created_at < now() - interval '30 days';

  select count(*) into v_minute from private.ai_request_guard
   where owner_user_id = v_user and created_at >= now() - interval '60 seconds';
  if v_minute >= greatest(1, least(coalesce(p_minute_limit, 2), 10)) then
    return jsonb_build_object('allowed', false, 'reason', 'minute_limit', 'retry_after_seconds', 60);
  end if;

  update private.ai_request_guard set status='failed', completed_at=now()
   where owner_user_id=v_user and status='reserved' and created_at < now() - interval '5 minutes';
  select count(*) into v_daily from private.ai_request_guard
   where owner_user_id=v_user and created_at >= now() - interval '24 hours'
     and (status='succeeded' or (status='reserved' and created_at >= now() - interval '5 minutes'));
  if v_daily >= greatest(1, least(coalesce(p_daily_limit, 5), 100)) then
    return jsonb_build_object('allowed', false, 'reason', 'daily_limit', 'daily_used', v_daily);
  end if;
  insert into private.ai_request_guard(id,owner_user_id,task_type) values(p_request_id,v_user,p_task_type);
  return jsonb_build_object('allowed',true,'duplicate',false,'daily_used',v_daily+1);
end;
$function$
