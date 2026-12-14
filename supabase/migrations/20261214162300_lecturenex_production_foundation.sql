-- LECTURENEX production foundation (applied to project nldydufapvnnajmsbubb on 2026-12-14).
-- Additive only: existing user data and generated documents are preserved.

create table if not exists public.lecturer_feedback (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  feedback_type text not null check (feedback_type in ('suggestion','problem','experience','billing','other')),
  rating smallint check (rating is null or rating between 1 and 5),
  subject text not null default '' check (char_length(subject) <= 160),
  message text not null check (char_length(btrim(message)) between 20 and 4000),
  page_key text not null default 'feedback' check (char_length(page_key) <= 80),
  app_version text not null default '0.1.0' check (char_length(app_version) <= 30),
  status text not null default 'new' check (status in ('new','reviewing','planned','resolved','closed')),
  created_at timestamptz not null default now()
);
alter table public.lecturer_feedback enable row level security;
revoke all on table public.lecturer_feedback from anon, authenticated;
grant select, insert on table public.lecturer_feedback to authenticated;
drop policy if exists lecturer_feedback_insert_own on public.lecturer_feedback;
create policy lecturer_feedback_insert_own on public.lecturer_feedback for insert to authenticated
  with check (owner_user_id = (select auth.uid()));
drop policy if exists lecturer_feedback_select_own on public.lecturer_feedback;
create policy lecturer_feedback_select_own on public.lecturer_feedback for select to authenticated
  using (owner_user_id = (select auth.uid()));
create index if not exists lecturer_feedback_owner_created_idx on public.lecturer_feedback(owner_user_id,created_at desc);
create index if not exists lecturer_feedback_status_created_idx on public.lecturer_feedback(status,created_at desc);

create or replace function public.enforce_lecturer_feedback_daily_limit()
returns trigger language plpgsql security definer set search_path = pg_catalog, public
as $function$
declare recent_count integer;
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(new.owner_user_id::text,0));
  select count(*)::integer into recent_count from public.lecturer_feedback
    where owner_user_id=new.owner_user_id and created_at>=pg_catalog.now()-interval '24 hours';
  if recent_count>=5 then
    raise exception 'feedback_daily_limit_reached' using errcode='P0001';
  end if;
  return new;
end;
$function$;
revoke all on function public.enforce_lecturer_feedback_daily_limit() from public,anon,authenticated;
drop trigger if exists lecturer_feedback_daily_limit on public.lecturer_feedback;
create trigger lecturer_feedback_daily_limit before insert on public.lecturer_feedback
  for each row execute function public.enforce_lecturer_feedback_daily_limit();

create table if not exists public.academic_workflows (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  workflow_type text not null default 'research_to_teaching'
    check (workflow_type in ('research_to_teaching','teaching_to_assessment')),
  title text not null check (char_length(btrim(title)) between 1 and 180),
  source_document_id uuid,
  current_stage text not null default 'research_analysis'
    check (current_stage in ('research_analysis','lesson_plan','lecture_notes','exam_questions','marking_guide','completed')),
  status text not null default 'active' check (status in ('active','paused','completed','archived')),
  workflow_metadata jsonb not null default '{}'::jsonb check (jsonb_typeof(workflow_metadata)='object'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint academic_workflows_id_owner_unique unique(id,owner_user_id),
  constraint academic_workflows_source_owner_fk foreign key(source_document_id,owner_user_id)
    references public.generated_documents(id,owner_user_id) on delete set null(source_document_id)
);
create table if not exists public.academic_workflow_steps (
  id uuid primary key default gen_random_uuid(),
  workflow_id uuid not null,
  owner_user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  step_key text not null check (step_key in ('research_analysis','lesson_plan','lecture_notes','exam_questions','marking_guide')),
  step_order smallint not null check (step_order between 1 and 5),
  status text not null default 'pending' check (status in ('pending','ready','failed','cancelled')),
  input_document_id uuid,
  output_document_id uuid,
  error_code text check (error_code is null or char_length(error_code)<=100),
  step_metadata jsonb not null default '{}'::jsonb check (jsonb_typeof(step_metadata)='object'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint academic_workflow_steps_workflow_owner_fk foreign key(workflow_id,owner_user_id)
    references public.academic_workflows(id,owner_user_id) on delete cascade,
  constraint academic_workflow_steps_input_owner_fk foreign key(input_document_id,owner_user_id)
    references public.generated_documents(id,owner_user_id) on delete set null(input_document_id),
  constraint academic_workflow_steps_output_owner_fk foreign key(output_document_id,owner_user_id)
    references public.generated_documents(id,owner_user_id) on delete set null(output_document_id),
  constraint academic_workflow_steps_key_unique unique(workflow_id,owner_user_id,step_key),
  constraint academic_workflow_steps_order_unique unique(workflow_id,owner_user_id,step_order)
);
alter table public.academic_workflows enable row level security;
alter table public.academic_workflow_steps enable row level security;
revoke all on table public.academic_workflows from anon,authenticated;
revoke all on table public.academic_workflow_steps from anon,authenticated;
grant select,insert,update,delete on table public.academic_workflows to authenticated;
grant select,insert,update,delete on table public.academic_workflow_steps to authenticated;
drop policy if exists academic_workflows_select_own on public.academic_workflows;
create policy academic_workflows_select_own on public.academic_workflows for select to authenticated using(owner_user_id=(select auth.uid()));
drop policy if exists academic_workflows_insert_own on public.academic_workflows;
create policy academic_workflows_insert_own on public.academic_workflows for insert to authenticated with check(owner_user_id=(select auth.uid()));
drop policy if exists academic_workflows_update_own on public.academic_workflows;
create policy academic_workflows_update_own on public.academic_workflows for update to authenticated using(owner_user_id=(select auth.uid())) with check(owner_user_id=(select auth.uid()));
drop policy if exists academic_workflows_delete_own on public.academic_workflows;
create policy academic_workflows_delete_own on public.academic_workflows for delete to authenticated using(owner_user_id=(select auth.uid()));
drop policy if exists academic_workflow_steps_select_own on public.academic_workflow_steps;
create policy academic_workflow_steps_select_own on public.academic_workflow_steps for select to authenticated using(owner_user_id=(select auth.uid()));
drop policy if exists academic_workflow_steps_insert_own on public.academic_workflow_steps;
create policy academic_workflow_steps_insert_own on public.academic_workflow_steps for insert to authenticated with check(owner_user_id=(select auth.uid()));
drop policy if exists academic_workflow_steps_update_own on public.academic_workflow_steps;
create policy academic_workflow_steps_update_own on public.academic_workflow_steps for update to authenticated using(owner_user_id=(select auth.uid())) with check(owner_user_id=(select auth.uid()));
drop policy if exists academic_workflow_steps_delete_own on public.academic_workflow_steps;
create policy academic_workflow_steps_delete_own on public.academic_workflow_steps for delete to authenticated using(owner_user_id=(select auth.uid()));
create index if not exists academic_workflows_owner_updated_idx on public.academic_workflows(owner_user_id,updated_at desc);
create index if not exists academic_workflow_steps_workflow_order_idx on public.academic_workflow_steps(workflow_id,owner_user_id,step_order);
create index if not exists academic_workflows_source_owner_fk_idx on public.academic_workflows(source_document_id,owner_user_id);
create index if not exists academic_workflow_steps_owner_fk_idx on public.academic_workflow_steps(owner_user_id);
create index if not exists academic_workflow_steps_input_owner_fk_idx on public.academic_workflow_steps(input_document_id,owner_user_id);
create index if not exists academic_workflow_steps_output_owner_fk_idx on public.academic_workflow_steps(output_document_id,owner_user_id);

alter table public.ai_generation_events drop constraint if exists ai_generation_events_provider_check;
alter table public.ai_generation_events add constraint ai_generation_events_provider_check
  check(provider is null or provider in ('groq','gemini','cloudflare','openrouter','nvidia','xai','other'));

create index if not exists ai_generation_events_document_owner_fk_idx on public.ai_generation_events(generated_document_id,owner_user_id);
create index if not exists assessment_questions_owner_fk_idx on public.assessment_questions(owner_user_id);
create index if not exists assessments_course_owner_fk_idx on public.assessments(course_id,owner_user_id);
create index if not exists assessments_rubric_owner_fk_idx on public.assessments(rubric_id,owner_user_id);
create index if not exists course_topics_owner_fk_idx on public.course_topics(owner_user_id);
create index if not exists generated_document_sources_material_owner_fk_idx on public.generated_document_sources(material_id,owner_user_id);
create index if not exists generated_document_sources_document_owner_fk_idx on public.generated_document_sources(generated_document_id,owner_user_id);
create index if not exists generated_document_sources_owner_fk_idx on public.generated_document_sources(owner_user_id);
create index if not exists generated_documents_course_owner_fk_idx on public.generated_documents(course_id,owner_user_id);
create index if not exists generated_documents_research_owner_fk_idx on public.generated_documents(research_project_id,owner_user_id);
create index if not exists materials_course_owner_fk_idx on public.materials(course_id,owner_user_id);
create index if not exists materials_research_owner_fk_idx on public.materials(research_project_id,owner_user_id);
create index if not exists research_notes_owner_fk_idx on public.research_notes(owner_user_id);
create index if not exists research_notes_project_owner_fk_idx on public.research_notes(research_project_id,owner_user_id);
create index if not exists rubric_criteria_owner_fk_idx on public.rubric_criteria(owner_user_id);
create index if not exists rubric_criteria_rubric_owner_fk_idx on public.rubric_criteria(rubric_id,owner_user_id);
create index if not exists rubrics_course_owner_fk_idx on public.rubrics(course_id,owner_user_id);

revoke all on function public.rls_auto_enable() from public,anon,authenticated;
