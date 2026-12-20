-- Durable status records for server-side AI generation.
-- The browser owns only its own job rows; only the Edge Function service role
-- can move jobs through their lifecycle or attach the generated document.

create table if not exists public.ai_background_jobs (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null references auth.users(id) on delete cascade,
  task_type text not null check (task_type in (
    'lecture_notes','lesson_plan','exam_questions','marking_guide',
    'course_outline','research_summary','presentation_deck'
  )),
  topic text not null check (char_length(btrim(topic)) between 3 and 250),
  status text not null default 'queued'
    check (status in ('queued','running','completed','failed')),
  document_id uuid references public.generated_documents(id) on delete set null,
  safe_error_code text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  finished_at timestamptz
);

create index if not exists ai_background_jobs_owner_created_idx
  on public.ai_background_jobs(owner_user_id, created_at desc);
create index if not exists ai_background_jobs_pending_idx
  on public.ai_background_jobs(status, updated_at)
  where status in ('queued','running');

alter table public.ai_background_jobs enable row level security;
revoke all on public.ai_background_jobs from public, anon, authenticated;
grant select, insert on public.ai_background_jobs to authenticated;
grant all on table public.ai_background_jobs to service_role;

drop policy if exists ai_background_jobs_select_own on public.ai_background_jobs;
create policy ai_background_jobs_select_own
  on public.ai_background_jobs for select to authenticated
  using (owner_user_id = (select auth.uid()));

drop policy if exists ai_background_jobs_insert_own on public.ai_background_jobs;
create policy ai_background_jobs_insert_own
  on public.ai_background_jobs for insert to authenticated
  with check (
    owner_user_id = (select auth.uid())
    and status = 'queued'
    and document_id is null
    and safe_error_code is null
    and finished_at is null
  );

-- A bounded cleanup prevents a worker terminated by the platform's execution
-- ceiling from leaving a task displayed as "running" forever.
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create or replace function private.expire_stale_ai_background_jobs()
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  expired_count integer;
begin
  update public.ai_background_jobs
     set status = 'failed',
         safe_error_code = 'background_worker_timeout',
         finished_at = now(),
         updated_at = now()
   where status in ('queued','running')
     and updated_at < now() - interval '4 minutes';
  get diagnostics expired_count = row_count;
  return expired_count;
end;
$$;
revoke all on function private.expire_stale_ai_background_jobs() from public, anon, authenticated;

do $$
begin
  if not exists (
    select 1 from cron.job where jobname = 'lecturenex-expire-stale-ai-jobs'
  ) then
    perform cron.schedule(
      'lecturenex-expire-stale-ai-jobs',
      '* * * * *',
      'select private.expire_stale_ai_background_jobs();'
    );
  end if;
end;
$$;
