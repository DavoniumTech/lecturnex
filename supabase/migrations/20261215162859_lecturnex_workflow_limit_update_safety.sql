create or replace function private.enforce_lecturnex_active_workflow_limit()
returns trigger language plpgsql security invoker set search_path = ''
as $function$
declare
  v_user uuid := auth.uid();
  v_limit integer;
  v_count integer;
begin
  if v_user is null then
    if current_user = 'service_role' then return new; end if;
    raise exception 'authentication_required' using errcode = '28000';
  end if;
  if new.owner_user_id is distinct from v_user then
    raise exception 'workflow_owner_mismatch' using errcode = '42501';
  end if;
  if new.status <> 'active' then return new; end if;
  if tg_op = 'UPDATE' and old.status = 'active' then return new; end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user::text, 43));

  select p.max_active_workflows into v_limit
  from public.user_plan_entitlements e
  join public.lecturnex_plan_catalog p on p.plan_key = e.plan_key
  where e.owner_user_id = v_user and e.status = 'active'
    and e.starts_at <= pg_catalog.now()
    and (e.ends_at is null or e.ends_at > pg_catalog.now())
    and p.enabled = true
  order by e.updated_at desc limit 1;
  if v_limit is null then
    select p.max_active_workflows into v_limit
    from public.lecturnex_plan_catalog p
    where p.plan_key = 'free' and p.enabled = true limit 1;
  end if;

  if tg_op = 'UPDATE' then
    select pg_catalog.count(*)::integer into v_count
    from public.academic_workflows w
    where w.owner_user_id = v_user and w.status = 'active' and w.id <> old.id;
  else
    select pg_catalog.count(*)::integer into v_count
    from public.academic_workflows w
    where w.owner_user_id = v_user and w.status = 'active';
  end if;

  if v_count >= greatest(1, least(coalesce(v_limit, 3), 1000)) then
    raise exception 'active_workflow_limit_reached' using errcode = 'P0001',
      detail = 'Your plan has reached its active workflow limit. Complete or pause an existing workflow before starting another.';
  end if;
  return new;
end;
$function$;

revoke all on function private.enforce_lecturnex_active_workflow_limit() from public, anon;
grant execute on function private.enforce_lecturnex_active_workflow_limit() to authenticated, service_role;