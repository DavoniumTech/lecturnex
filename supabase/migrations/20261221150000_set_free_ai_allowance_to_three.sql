-- Keep the Free AI allowance aligned across the live plan catalogue and application defaults.
UPDATE public.lecturnex_plan_catalog
SET daily_ai_credits = 3
WHERE plan_key = 'free';

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM public.lecturnex_plan_catalog
    WHERE plan_key = 'free'
      AND daily_ai_credits = 3
      AND enabled = true
  ) THEN
    RAISE EXCEPTION 'Free AI allowance was not updated to three';
  END IF;
END;
$$;
