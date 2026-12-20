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
    'workflows_active', (select count(*) from public.academic_workflows where status = 'active'),
    'ai_tokens_total', (select coalesce(sum(input_tokens + output_tokens),0) from public.ai_generation_events where status = 'succeeded'),
    'ai_cost_estimate_usd_30d', (select coalesce(sum(estimated_cost_usd),0) from public.ai_generation_events where status = 'succeeded' and created_at >= pg_catalog.now() - interval '30 days'),
    'ai_generation_trend_30d', (
      select coalesce(jsonb_agg(jsonb_build_object(
        'day', to_char(d.day, 'YYYY-MM-DD'),
        'generations', d.generations,
        'input_tokens', d.input_tokens,
        'output_tokens', d.output_tokens,
        'estimated_cost_usd', d.estimated_cost_usd
      ) order by d.day), '[]'::jsonb)
      from (
        select gs.day::date as day,
          count(e.id) as generations,
          coalesce(sum(e.input_tokens),0) as input_tokens,
          coalesce(sum(e.output_tokens),0) as output_tokens,
          coalesce(sum(e.estimated_cost_usd),0) as estimated_cost_usd
        from generate_series(current_date - 29, current_date, interval '1 day') as gs(day)
        left join public.ai_generation_events e
          on e.created_at >= gs.day
         and e.created_at < gs.day + interval '1 day'
         and e.status = 'succeeded'
        group by gs.day
      ) d
    ),
    'ai_generation_by_task_30d', (
      select coalesce(jsonb_agg(jsonb_build_object('task_type', t.task_type, 'generations', t.generations) order by t.generations desc), '[]'::jsonb)
      from (
        select coalesce(task_type,'other') as task_type, count(*) as generations
        from public.ai_generation_events
        where status = 'succeeded' and created_at >= pg_catalog.now() - interval '30 days'
        group by task_type
      ) t
    )
  ) into v_result;

  return v_result;
end;
$$;

revoke all on function public.get_lecturnex_admin_overview() from public, anon;
grant execute on function public.get_lecturnex_admin_overview() to authenticated;
