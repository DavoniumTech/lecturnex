-- Conservative AI budgets for the first SaaS release. Free remains useful; paid capacity grows without assuming unlimited provider spend.
update public.lecturnex_plan_catalog
set daily_ai_credits = case plan_key
  when 'free' then 5
  when 'pro' then 20
  when 'extended_pro' then 50
  else daily_ai_credits
end,
updated_at = pg_catalog.now();

comment on column public.lecturnex_plan_catalog.max_library_documents is
  'Maximum saved academic documents per lecturer account. Enforced by a database trigger.';
comment on column public.lecturnex_plan_catalog.max_library_bytes is
  'Approximate text and structured-content bytes in saved academic documents. Not file uploads.';
comment on column public.lecturnex_plan_catalog.max_active_workflows is
  'Maximum concurrently active academic workflows per lecturer account.';
comment on column public.lecturnex_plan_catalog.daily_ai_credits is
  'Successful AI generation allowance per rolling 24-hour period, enforced by the private reservation function.';