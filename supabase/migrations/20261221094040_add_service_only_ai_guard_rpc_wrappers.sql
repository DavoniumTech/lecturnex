create or replace function public.claim_lecturnex_device_for_user(p_owner_user_id uuid, p_device_hash text)
returns jsonb language plpgsql set search_path to ''
as $function$
begin
  if coalesce(pg_catalog.current_setting('request.jwt.claim.role', true), '') <> 'service_role' then
    raise exception 'service_role_required' using errcode = '42501';
  end if;
  if p_owner_user_id is null then
    raise exception 'authentication_required' using errcode = '28000';
  end if;
  perform pg_catalog.set_config('request.jwt.claim.sub', p_owner_user_id::text, true);
  return private.claim_lecturnex_device(p_device_hash);
end;
$function$;

create or replace function public.reserve_lecturnex_ai_request_for_user(
  p_owner_user_id uuid,
  p_request_id uuid,
  p_task_type text,
  p_daily_limit integer default 5,
  p_minute_limit integer default 2
)
returns jsonb language plpgsql set search_path to ''
as $function$
begin
  if coalesce(pg_catalog.current_setting('request.jwt.claim.role', true), '') <> 'service_role' then
    raise exception 'service_role_required' using errcode = '42501';
  end if;
  if p_owner_user_id is null then
    raise exception 'authentication_required' using errcode = '28000';
  end if;
  perform pg_catalog.set_config('request.jwt.claim.sub', p_owner_user_id::text, true);
  return private.reserve_lecturnex_ai_request(p_request_id, p_task_type, p_daily_limit, p_minute_limit);
end;
$function$;

create or replace function public.finish_lecturnex_ai_request_for_user(
  p_owner_user_id uuid,
  p_request_id uuid,
  p_status text
)
returns boolean language plpgsql set search_path to ''
as $function$
begin
  if coalesce(pg_catalog.current_setting('request.jwt.claim.role', true), '') <> 'service_role' then
    raise exception 'service_role_required' using errcode = '42501';
  end if;
  if p_owner_user_id is null then
    raise exception 'authentication_required' using errcode = '28000';
  end if;
  perform pg_catalog.set_config('request.jwt.claim.sub', p_owner_user_id::text, true);
  return private.finish_lecturnex_ai_request(p_request_id, p_status);
end;
$function$;

grant usage on schema private to service_role;
grant execute on function private.claim_lecturnex_device(text) to service_role;
grant execute on function private.reserve_lecturnex_ai_request(uuid,text,integer,integer) to service_role;
grant execute on function private.finish_lecturnex_ai_request(uuid,text) to service_role;
revoke all on function public.claim_lecturnex_device_for_user(uuid,text) from public, anon, authenticated;
revoke all on function public.reserve_lecturnex_ai_request_for_user(uuid,uuid,text,integer,integer) from public, anon, authenticated;
revoke all on function public.finish_lecturnex_ai_request_for_user(uuid,uuid,text) from public, anon, authenticated;
grant execute on function public.claim_lecturnex_device_for_user(uuid,text) to service_role;
grant execute on function public.reserve_lecturnex_ai_request_for_user(uuid,uuid,text,integer,integer) to service_role;
grant execute on function public.finish_lecturnex_ai_request_for_user(uuid,uuid,text) to service_role;
