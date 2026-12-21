-- Set the Free and Premium daily allowances and unlock all Premium academic automation.
UPDATE public.lecturnex_plan_catalog
SET daily_ai_credits = 3
WHERE plan_key = 'free';

UPDATE public.lecturnex_plan_catalog
SET
  daily_ai_credits = 15,
  max_exam_questions = 100,
  max_presentation_slides = 30,
  assessment_marking_studio_enabled = true,
  course_alignment_checker_enabled = true
WHERE plan_key = 'pro';

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.lecturnex_plan_catalog
    WHERE plan_key = 'free' AND enabled = true AND daily_ai_credits = 3
  ) THEN
    RAISE EXCEPTION 'Free daily AI allowance must be three';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.lecturnex_plan_catalog
    WHERE plan_key = 'pro'
      AND enabled = true
      AND daily_ai_credits = 15
      AND max_exam_questions = 100
      AND max_presentation_slides = 30
      AND assessment_marking_studio_enabled = true
      AND course_alignment_checker_enabled = true
  ) THEN
    RAISE EXCEPTION 'Premium plan settings were not applied';
  END IF;
END;
$$;
