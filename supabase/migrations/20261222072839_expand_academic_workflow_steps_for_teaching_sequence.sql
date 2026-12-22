-- Expand academic workflow persistence to cover the complete teaching sequence.
-- Research preparation remains optional; it occupies step 1 when present.
-- The six formal teaching stages then occupy steps 2 through 7.

alter table public.academic_workflow_steps
  drop constraint if exists academic_workflow_steps_step_key_check;

alter table public.academic_workflow_steps
  add constraint academic_workflow_steps_step_key_check
  check (step_key = any (array[
    'research_analysis',
    'course_outline',
    'lesson_plan',
    'lecture_notes',
    'presentation_deck',
    'exam_questions',
    'marking_guide'
  ]::text[]));

alter table public.academic_workflow_steps
  drop constraint if exists academic_workflow_steps_step_order_check;

alter table public.academic_workflow_steps
  add constraint academic_workflow_steps_step_order_check
  check (step_order >= 1 and step_order <= 7);

alter table public.academic_workflows
  drop constraint if exists academic_workflows_current_stage_check;

alter table public.academic_workflows
  add constraint academic_workflows_current_stage_check
  check (current_stage = any (array[
    'research_analysis',
    'course_outline',
    'lesson_plan',
    'lecture_notes',
    'presentation_deck',
    'exam_questions',
    'marking_guide',
    'completed'
  ]::text[]));
