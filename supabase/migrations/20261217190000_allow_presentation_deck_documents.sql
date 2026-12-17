-- Allow the Academic Work Engine's editable PowerPoint document type.
-- Existing presentation_content rows remain valid; this is additive.
alter table public.generated_documents
  drop constraint if exists generated_documents_document_type_check;

alter table public.generated_documents
  add constraint generated_documents_document_type_check
  check (document_type = any (array[
    'lecture_notes',
    'lesson_plan',
    'course_outline',
    'presentation_content',
    'presentation_deck',
    'exam_questions',
    'assignment',
    'marking_guide',
    'student_feedback',
    'rubric',
    'research_summary',
    'research_draft',
    'other'
  ]::text[]));
