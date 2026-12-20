create or replace function private.promote_verified_lecturnex_owner()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if lower(coalesce(new.email, '')) = 'davoniumtech@gmail.com'
     and new.email_confirmed_at is not null then
    new.raw_app_meta_data :=
      coalesce(new.raw_app_meta_data, '{}'::jsonb)
      || jsonb_build_object('role', 'admin', 'is_lecturnex_owner', true);
  elsif coalesce(new.raw_app_meta_data ->> 'is_lecturnex_owner', 'false') = 'true' then
    new.raw_app_meta_data :=
      (coalesce(new.raw_app_meta_data, '{}'::jsonb) - 'role' - 'is_lecturnex_owner');
  end if;
  return new;
end;
$$;

revoke all on function private.promote_verified_lecturnex_owner() from public, anon, authenticated;
drop trigger if exists lecturnex_verified_owner_role on auth.users;
create trigger lecturnex_verified_owner_role
before insert or update of email, email_confirmed_at
on auth.users
for each row execute function private.promote_verified_lecturnex_owner();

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
    'users_total', (select count(*) from auth.users),
    'courses_total', (select count(*) from public.courses),
    'documents_total', (select count(*) from public.generated_documents),
    'ai_generations_total', (select count(*) from public.ai_generation_events),
    'ai_generations_7d', (select count(*) from public.ai_generation_events where created_at >= pg_catalog.now() - interval '7 days'),
    'feedback_total', (select count(*) from public.lecturer_feedback),
    'feedback_new', (select count(*) from public.lecturer_feedback where status = 'new'),
    'workflows_total', (select count(*) from public.academic_workflows),
    'workflows_active', (select count(*) from public.academic_workflows where status in ('queued','running','awaiting_review'))
  ) into v_result;

  return v_result;
end;
$$;

revoke all on function public.get_lecturnex_admin_overview() from public, anon;
grant execute on function public.get_lecturnex_admin_overview() to authenticated;
