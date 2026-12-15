-- LECTURENEX workspace capacity: generous library allowance with server-side enforcement.
-- Existing lecturer documents and courses are preserved.

alter table public.lecturnex_plan_catalog
  add column if not exists max_library_documents integer not null default 150 check (max_library_documents between 1 and 10000),
  add column if not exists max_library_bytes bigint not null default 20971520 check (max_library_bytes between 1048576 and 2147483648),
  add column if not exists max_active_workflows integer not null default 3 check (max_active_workflows between 1 and 1000);

update public.lecturnex_plan_catalog
set max_library_documents = case plan_key when 'free' then 150 when 'pro' then 1000 when 'extended_pro' then 3000 else max_library_documents end,
    max_library_bytes = case plan_key when 'free' then 20971520 when 'pro' then 104857600 when 'extended_pro' then 209715200 else max_library_bytes end,
    max_active_workflows = case plan_key when 'free' then 3 when 'pro' then 25 when 'extended_pro' then 100 else max_active_workflows end,
    updated_at = pg_catalog.now();

create or replace function private.enforce_lecturnex_library_limits()
returns trigger language plpgsql security invoker set search_path = ''
as $function$
declare
  v_user uuid := auth.uid();
  v_doc_limit integer;
  v_byte_limit bigint;
  v_doc_count integer := 0;
  v_bytes_used bigint := 0;
  v_new_bytes bigint;
  v_old_bytes bigint := 0;
begin
  if v_user is null then
    if current_user = 'service_role' then return new; end if;
    raise exception 'authentication_required' using errcode = '28000';
  end if;
  if new.owner_user_id is distinct from v_user then
    raise exception 'document_owner_mismatch' using errcode = '42501';
  end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user::text, 41));

  select p.max_library_documents, p.max_library_bytes into v_doc_limit, v_byte_limit
  from public.user_plan_entitlements e
  join public.lecturnex_plan_catalog p on p.plan_key = e.plan_key
  where e.owner_user_id = v_user and e.status = 'active'
    and e.starts_at <= pg_catalog.now()
    and (e.ends_at is null or e.ends_at > pg_catalog.now())
    and p.enabled = true
  order by e.updated_at desc limit 1;

  if v_doc_limit is null then
    select p.max_library_documents, p.max_library_bytes into v_doc_limit, v_byte_limit
    from public.lecturnex_plan_catalog p
    where p.plan_key = 'free' and p.enabled = true limit 1;
  end if;
  v_doc_limit := greatest(1, least(coalesce(v_doc_limit, 150), 10000));
  v_byte_limit := greatest(1048576, least(coalesce(v_byte_limit, 20971520), 2147483648));
  v_new_bytes := pg_catalog.octet_length(coalesce(new.title, ''))
    + pg_catalog.octet_length(coalesce(new.content_markdown, ''))
    + pg_catalog.pg_column_size(coalesce(new.structured_content, '{}'::jsonb));

  if tg_op = 'UPDATE' then
    v_old_bytes := pg_catalog.octet_length(coalesce(old.title, ''))
      + pg_catalog.octet_length(coalesce(old.content_markdown, ''))
      + pg_catalog.pg_column_size(coalesce(old.structured_content, '{}'::jsonb));
    select pg_catalog.count(*)::integer,
      coalesce(pg_catalog.sum(pg_catalog.octet_length(coalesce(d.title, '')) + pg_catalog.octet_length(coalesce(d.content_markdown, '')) + pg_catalog.pg_column_size(coalesce(d.structured_content, '{}'::jsonb))), 0)::bigint
    into v_doc_count, v_bytes_used
    from public.generated_documents d where d.owner_user_id = v_user and d.id <> old.id;
  else
    select pg_catalog.count(*)::integer,
      coalesce(pg_catalog.sum(pg_catalog.octet_length(coalesce(d.title, '')) + pg_catalog.octet_length(coalesce(d.content_markdown, '')) + pg_catalog.pg_column_size(coalesce(d.structured_content, '{}'::jsonb))), 0)::bigint
    into v_doc_count, v_bytes_used
    from public.generated_documents d where d.owner_user_id = v_user;
  end if;

  if v_doc_count + 1 > v_doc_limit then
    raise exception 'library_document_limit_reached' using errcode = 'P0001',
      detail = 'Your plan has reached its saved-document limit. Delete documents you no longer need or review plan options.';
  end if;
  if v_bytes_used + v_new_bytes > v_byte_limit and (tg_op = 'INSERT' or v_new_bytes > v_old_bytes) then
    raise exception 'library_storage_limit_reached' using errcode = 'P0001',
      detail = 'Your saved library has reached its storage allowance. Remove older documents or review plan options.';
  end if;
  return new;
end;
$function$;

revoke all on function private.enforce_lecturnex_library_limits() from public, anon;
grant execute on function private.enforce_lecturnex_library_limits() to authenticated, service_role;
drop trigger if exists lecturnex_enforce_library_limits on public.generated_documents;
create trigger lecturnex_enforce_library_limits
before insert or update of owner_user_id, title, content_markdown, structured_content
on public.generated_documents for each row execute function private.enforce_lecturnex_library_limits();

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
    select p.max_active_workflows into v_limit from public.lecturnex_plan_catalog p
    where p.plan_key = 'free' and p.enabled = true limit 1;
  end if;

  if tg_op = 'UPDATE' then
    select pg_catalog.count(*)::integer into v_count from public.academic_workflows w
    where w.owner_user_id = v_user and w.status = 'active' and w.id <> old.id;
  else
    select pg_catalog.count(*)::integer into v_count from public.academic_workflows w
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
drop trigger if exists lecturnex_enforce_active_workflow_limit on public.academic_workflows;
create trigger lecturnex_enforce_active_workflow_limit
before insert or update of owner_user_id, status
on public.academic_workflows for each row execute function private.enforce_lecturnex_active_workflow_limit();

create or replace function public.get_lecturnex_workspace_usage()
returns jsonb language plpgsql stable security invoker set search_path = ''
as $function$
declare
  v_user uuid := auth.uid();
  v_plan_key text := 'free';
  v_plan_name text := 'Free';
  v_doc_limit integer := 150;
  v_byte_limit bigint := 20971520;
  v_course_limit integer := 5;
  v_workflow_limit integer := 3;
  v_doc_count integer := 0;
  v_bytes_used bigint := 0;
  v_course_count integer := 0;
  v_workflow_count integer := 0;
begin
  if v_user is null then raise exception 'authentication_required' using errcode = '28000'; end if;
  select e.plan_key, p.display_name, p.max_library_documents, p.max_library_bytes, p.max_courses, p.max_active_workflows
  into v_plan_key, v_plan_name, v_doc_limit, v_byte_limit, v_course_limit, v_workflow_limit
  from public.user_plan_entitlements e
  join public.lecturnex_plan_catalog p on p.plan_key = e.plan_key
  where e.owner_user_id = v_user and e.status = 'active'
    and e.starts_at <= pg_catalog.now()
    and (e.ends_at is null or e.ends_at > pg_catalog.now())
    and p.enabled = true
  order by e.updated_at desc limit 1;
  if v_doc_limit is null then
    select p.plan_key, p.display_name, p.max_library_documents, p.max_library_bytes, p.max_courses, p.max_active_workflows
    into v_plan_key, v_plan_name, v_doc_limit, v_byte_limit, v_course_limit, v_workflow_limit
    from public.lecturnex_plan_catalog p where p.plan_key = 'free' and p.enabled = true limit 1;
  end if;

  select pg_catalog.count(*)::integer,
    coalesce(pg_catalog.sum(pg_catalog.octet_length(coalesce(d.title, '')) + pg_catalog.octet_length(coalesce(d.content_markdown, '')) + pg_catalog.pg_column_size(coalesce(d.structured_content, '{}'::jsonb))), 0)::bigint
  into v_doc_count, v_bytes_used from public.generated_documents d where d.owner_user_id = v_user;
  select pg_catalog.count(*)::integer into v_course_count from public.courses c where c.owner_user_id = v_user;
  select pg_catalog.count(*)::integer into v_workflow_count from public.academic_workflows w where w.owner_user_id = v_user and w.status = 'active';

  return pg_catalog.jsonb_build_object(
    'plan_key', coalesce(v_plan_key, 'free'), 'plan_name', coalesce(v_plan_name, 'Free'),
    'library', pg_catalog.jsonb_build_object('used', v_doc_count, 'limit', coalesce(v_doc_limit, 150), 'bytes_used', v_bytes_used, 'bytes_limit', coalesce(v_byte_limit, 20971520), 'remaining', greatest(0, coalesce(v_doc_limit, 150) - v_doc_count)),
    'courses', pg_catalog.jsonb_build_object('used', v_course_count, 'limit', coalesce(v_course_limit, 5), 'remaining', greatest(0, coalesce(v_course_limit, 5) - v_course_count)),
    'active_workflows', pg_catalog.jsonb_build_object('used', v_workflow_count, 'limit', coalesce(v_workflow_limit, 3), 'remaining', greatest(0, coalesce(v_workflow_limit, 3) - v_workflow_count))
  );
end;
$function$;

revoke all on function public.get_lecturnex_workspace_usage() from public, anon;
grant execute on function public.get_lecturnex_workspace_usage() to authenticated;
