-- Pro specialist tool entitlements and complete subscription interval foundation.
-- Checkout remains disabled until a payment provider and lifecycle controls are verified.

alter table public.lecturnex_plan_catalog
  add column if not exists assessment_marking_studio_enabled boolean not null default false,
  add column if not exists course_alignment_checker_enabled boolean not null default false;

update public.lecturnex_plan_catalog
set
  assessment_marking_studio_enabled = (plan_key in ('pro', 'extended_pro')),
  course_alignment_checker_enabled = (plan_key in ('pro', 'extended_pro')),
  updated_at = pg_catalog.now();

alter table private.billing_subscriptions
  drop constraint if exists billing_subscriptions_billing_interval_check;

alter table private.billing_subscriptions
  add constraint billing_subscriptions_billing_interval_check
  check (
    billing_interval is null
    or billing_interval in ('month', 'quarter', 'half_year', 'year')
  );

comment on column public.lecturnex_plan_catalog.assessment_marking_studio_enabled is
  'Server-enforced entitlement for the Pro Assessment Marking Studio.';
comment on column public.lecturnex_plan_catalog.course_alignment_checker_enabled is
  'Server-enforced entitlement for the Pro Course Alignment Checker.';
comment on column private.billing_subscriptions.billing_interval is
  'Provider-neutral subscription interval: month, quarter, half_year or year. Checkout is enabled only after provider configuration and verified webhook handling.';
