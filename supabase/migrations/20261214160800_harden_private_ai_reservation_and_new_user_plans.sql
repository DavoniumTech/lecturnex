create or replace function private.reserve_lecturnex_ai_request(
  p_request_id uuid,
  p_task_type text,
  p_daily_limit integer default 5,
  p_minute_limit integer default 2
) returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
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
$$;

create or replace function private.finish_lecturnex_ai_request(
  p_request_id uuid, p_status text
) returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare v_user uuid := auth.uid();
begin
  if v_user is null then raise exception 'authentication_required' using errcode = '28000'; end if;
  if p_status not in ('succeeded','failed') then raise exception 'invalid_status' using errcode = '22023'; end if;
  update private.ai_request_guard set status=p_status,completed_at=now()
   where id=p_request_id and owner_user_id=v_user and status='reserved';
  return found;
end;
$$;

drop function if exists public.reserve_lecturnex_ai_request(uuid,text,integer,integer);
drop function if exists public.finish_lecturnex_ai_request(uuid,text);

alter table private.ai_request_guard disable row level security;
revoke all on private.ai_request_guard from public, anon, authenticated;
grant usage on schema private to authenticated;
revoke all on function private.reserve_lecturnex_ai_request(uuid,text,integer,integer) from public, anon;
revoke all on function private.finish_lecturnex_ai_request(uuid,text) from public, anon;
grant execute on function private.reserve_lecturnex_ai_request(uuid,text,integer,integer) to authenticated;
grant execute on function private.finish_lecturnex_ai_request(uuid,text) to authenticated;

create or replace function public.reserve_lecturnex_ai_request(
 p_request_id uuid,p_task_type text,p_daily_limit integer default 5,p_minute_limit integer default 2
) returns jsonb language sql security invoker set search_path='' as $$
 select private.reserve_lecturnex_ai_request(p_request_id,p_task_type,p_daily_limit,p_minute_limit);
$$;
create or replace function public.finish_lecturnex_ai_request(
 p_request_id uuid,p_status text
) returns boolean language sql security invoker set search_path='' as $$
 select private.finish_lecturnex_ai_request(p_request_id,p_status);
$$;
revoke all on function public.reserve_lecturnex_ai_request(uuid,text,integer,integer) from public,anon;
revoke all on function public.finish_lecturnex_ai_request(uuid,text) from public,anon;
grant execute on function public.reserve_lecturnex_ai_request(uuid,text,integer,integer) to authenticated;
grant execute on function public.finish_lecturnex_ai_request(uuid,text) to authenticated;

create or replace function private.assign_free_plan_to_new_user()
returns trigger language plpgsql security definer set search_path='' as $$
begin
 insert into public.user_plan_entitlements(owner_user_id,plan_key,status)
 values(new.id,'free','active') on conflict(owner_user_id) do nothing;
 return new;
end;
$$;
revoke all on function private.assign_free_plan_to_new_user() from public,anon,authenticated;
drop trigger if exists lecturnex_assign_free_plan on auth.users;
create trigger lecturnex_assign_free_plan after insert on auth.users
for each row execute function private.assign_free_plan_to_new_user();
