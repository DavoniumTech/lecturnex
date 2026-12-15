CREATE OR REPLACE FUNCTION private.enforce_lecturnex_library_limits()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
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

  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(v_user::text, 41)
  );

  select p.max_library_documents, p.max_library_bytes
    into v_doc_limit, v_byte_limit
    from public.user_plan_entitlements e
    join public.lecturnex_plan_catalog p on p.plan_key = e.plan_key
   where e.owner_user_id = v_user
     and e.status = 'active'
     and e.starts_at <= pg_catalog.now()
     and (e.ends_at is null or e.ends_at > pg_catalog.now())
     and p.enabled = true
   order by e.updated_at desc
   limit 1;

  if v_doc_limit is null then
    select p.max_library_documents, p.max_library_bytes
      into v_doc_limit, v_byte_limit
      from public.lecturnex_plan_catalog p
     where p.plan_key = 'free' and p.enabled = true
     limit 1;
  end if;

  v_doc_limit := greatest(1, least(coalesce(v_doc_limit, 150), 10000));
  v_byte_limit := greatest(1048576, least(coalesce(v_byte_limit, 10485760), 2147483648));
  v_new_bytes := pg_catalog.octet_length(coalesce(new.title, ''))
    + pg_catalog.octet_length(coalesce(new.content_markdown, ''))
    + pg_catalog.pg_column_size(coalesce(new.structured_content, '{}'::jsonb));

  if tg_op = 'UPDATE' then
    v_old_bytes := pg_catalog.octet_length(coalesce(old.title, ''))
      + pg_catalog.octet_length(coalesce(old.content_markdown, ''))
      + pg_catalog.pg_column_size(coalesce(old.structured_content, '{}'::jsonb));

    select pg_catalog.count(*)::integer,
           coalesce(pg_catalog.sum(
             pg_catalog.octet_length(coalesce(d.title, ''))
             + pg_catalog.octet_length(coalesce(d.content_markdown, ''))
             + pg_catalog.pg_column_size(coalesce(d.structured_content, '{}'::jsonb))
           ), 0)::bigint
      into v_doc_count, v_bytes_used
      from public.generated_documents d
     where d.owner_user_id = v_user and d.id <> old.id;
  else
    select pg_catalog.count(*)::integer,
           coalesce(pg_catalog.sum(
             pg_catalog.octet_length(coalesce(d.title, ''))
             + pg_catalog.octet_length(coalesce(d.content_markdown, ''))
             + pg_catalog.pg_column_size(coalesce(d.structured_content, '{}'::jsonb))
           ), 0)::bigint
      into v_doc_count, v_bytes_used
      from public.generated_documents d
     where d.owner_user_id = v_user;
  end if;

  if pg_catalog.pg_database_size(pg_catalog.current_database()) >= 419430400
     and (tg_op = 'INSERT' or v_new_bytes > v_old_bytes) then
    raise exception 'platform_database_capacity_reached'
      using errcode = 'P0001',
            detail = 'LECTURENEX is temporarily at its saved-work capacity. Please try again later.';
  end if;

  if (tg_op = 'INSERT' and v_doc_count + 1 > v_doc_limit)
     or (tg_op = 'UPDATE' and v_doc_count + 1 > v_doc_limit and v_new_bytes > v_old_bytes) then
    raise exception 'library_document_limit_reached'
      using errcode = 'P0001',
            detail = 'Your plan has reached its saved-document limit. Delete documents you no longer need or review plan options.';
  end if;

  if v_bytes_used + v_new_bytes > v_byte_limit
     and (tg_op = 'INSERT' or v_new_bytes > v_old_bytes) then
    raise exception 'library_storage_limit_reached'
      using errcode = 'P0001',
            detail = 'Your saved library has reached its storage allowance. Remove older documents or review plan options.';
  end if;

  return new;
end;
$function$
;
CREATE OR REPLACE FUNCTION public.get_lecturnex_workspace_usage()
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE
 SET search_path TO ''
AS $function$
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
  if v_user is null then
    raise exception 'authentication_required' using errcode = '28000';
  end if;

  select e.plan_key, p.display_name, p.max_library_documents,
         p.max_library_bytes, p.max_courses, p.max_active_workflows
    into v_plan_key, v_plan_name, v_doc_limit, v_byte_limit,
         v_course_limit, v_workflow_limit
    from public.user_plan_entitlements e
    join public.lecturnex_plan_catalog p on p.plan_key = e.plan_key
   where e.owner_user_id = v_user
     and e.status = 'active'
     and e.starts_at <= pg_catalog.now()
     and (e.ends_at is null or e.ends_at > pg_catalog.now())
     and p.enabled = true
   order by e.updated_at desc
   limit 1;

  if v_doc_limit is null then
    select p.plan_key, p.display_name, p.max_library_documents,
           p.max_library_bytes, p.max_courses, p.max_active_workflows
      into v_plan_key, v_plan_name, v_doc_limit, v_byte_limit,
           v_course_limit, v_workflow_limit
      from public.lecturnex_plan_catalog p
     where p.plan_key = 'free' and p.enabled = true
     limit 1;
  end if;

  select pg_catalog.count(*)::integer,
         coalesce(pg_catalog.sum(
           pg_catalog.octet_length(coalesce(d.title, ''))
           + pg_catalog.octet_length(coalesce(d.content_markdown, ''))
           + pg_catalog.pg_column_size(coalesce(d.structured_content, '{}'::jsonb))
         ), 0)::bigint
    into v_doc_count, v_bytes_used
    from public.generated_documents d
   where d.owner_user_id = v_user;

  select pg_catalog.count(*)::integer into v_course_count
    from public.courses c where c.owner_user_id = v_user;

  select pg_catalog.count(*)::integer into v_workflow_count
    from public.academic_workflows w
   where w.owner_user_id = v_user and w.status = 'active';

  return pg_catalog.jsonb_build_object(
    'plan_key', coalesce(v_plan_key, 'free'),
    'platform_capacity_available', pg_catalog.pg_database_size(pg_catalog.current_database()) < 419430400,
    'plan_name', coalesce(v_plan_name, 'Free'),
    'library', pg_catalog.jsonb_build_object(
      'used', v_doc_count, 'limit', coalesce(v_doc_limit, 150),
      'bytes_used', v_bytes_used, 'bytes_limit', coalesce(v_byte_limit, 20971520),
      'remaining', greatest(0, coalesce(v_doc_limit, 150) - v_doc_count)
    ),
    'courses', pg_catalog.jsonb_build_object(
      'used', v_course_count, 'limit', coalesce(v_course_limit, 5),
      'remaining', greatest(0, coalesce(v_course_limit, 5) - v_course_count)
    ),
    'active_workflows', pg_catalog.jsonb_build_object(
      'used', v_workflow_count, 'limit', coalesce(v_workflow_limit, 3),
      'remaining', greatest(0, coalesce(v_workflow_limit, 3) - v_workflow_count)
    )
  );
end;
$function$
