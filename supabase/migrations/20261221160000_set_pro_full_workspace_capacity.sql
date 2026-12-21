-- Give the single Premium plan the complete former top-tier workspace capacity.
UPDATE public.lecturnex_plan_catalog
SET
  daily_ai_credits = 15,
  max_exam_questions = 100,
  max_presentation_slides = 30,
  max_courses = 100,
  max_library_documents = 3000,
  max_library_bytes = 104857600,
  max_active_workflows = 100,
  assessment_marking_studio_enabled = true,
  course_alignment_checker_enabled = true
WHERE plan_key = 'pro';

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM public.lecturnex_plan_catalog
    WHERE plan_key = 'pro'
      AND enabled = true
      AND daily_ai_credits = 15
      AND max_exam_questions = 100
      AND max_presentation_slides = 30
      AND max_courses = 100
      AND max_library_documents = 3000
      AND max_library_bytes = 104857600
      AND max_active_workflows = 100
      AND assessment_marking_studio_enabled = true
      AND course_alignment_checker_enabled = true
  ) THEN
    RAISE EXCEPTION 'Premium full workspace entitlements were not applied';
  END IF;
END;
$$;
