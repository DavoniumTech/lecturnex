create or replace function public.get_lecturnex_admin_overview()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_result jsonb;
begin
  if auth.uid() is null
     or coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') <> 'admin'
     or coalesce(auth.jwt() -> 'app_metadata' ->> 'is_lecturnex_owner', 'false') <> 'true' then
    raise exception 'administrator_access_required' using errcode = '42501';
  end if;
  select jsonb_build_object(
    'users_total', (select count(*) from auth.users where email_confirmed_at is not null),
    'courses_total', (select count(*) from public.courses),
    'documents_total', (select count(*) from public.generated_documents),
    'ai_generations_total', (select count(*) from public.ai_generation_events where status = 'succeeded'),
    'ai_generations_7d', (select count(*) from public.ai_generation_events where status = 'succeeded' and created_at >= pg_catalog.now() - interval '7 days'),
    'feedback_total', (select count(*) from public.lecturer_feedback),
    'feedback_new', (select count(*) from public.lecturer_feedback where status = 'new'),
    'workflows_total', (select count(*) from public.academic_workflows),
    'workflows_active', (select count(*) from public.academic_workflows where status = 'active')
  ) into v_result;
  return v_result;
end;
$$;
revoke all on function public.get_lecturnex_admin_overview() from public, anon;
grant execute on function public.get_lecturnex_admin_overview() to authenticated;
