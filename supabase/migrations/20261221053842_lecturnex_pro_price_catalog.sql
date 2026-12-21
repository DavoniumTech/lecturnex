-- Store proposed Pro prices as drafts. No payment provider or checkout is activated by this migration.
create table if not exists private.billing_price_catalog (
  id uuid primary key default gen_random_uuid(),
  plan_key text not null references public.lecturnex_plan_catalog(plan_key) on delete restrict,
  currency text not null check (currency in ('NGN', 'USD')),
  billing_interval text not null check (billing_interval in ('month', 'quarter', 'half_year', 'year')),
  amount_minor bigint not null check (amount_minor > 0),
  provider text check (provider is null or provider in ('stripe', 'paystack', 'flutterwave', 'manual')),
  provider_price_id text,
  status text not null default 'draft' check (status in ('draft', 'active', 'retired')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (plan_key, currency, billing_interval)
);

alter table private.billing_price_catalog enable row level security;
revoke all on private.billing_price_catalog from public, anon, authenticated;
grant all on private.billing_price_catalog to service_role;

insert into private.billing_price_catalog
  (plan_key, currency, billing_interval, amount_minor, status)
values
  ('pro', 'NGN', 'month', 600000, 'draft'),
  ('pro', 'NGN', 'quarter', 1620000, 'draft'),
  ('pro', 'NGN', 'half_year', 3060000, 'draft'),
  ('pro', 'NGN', 'year', 5760000, 'draft'),
  ('pro', 'USD', 'month', 700, 'draft'),
  ('pro', 'USD', 'quarter', 1890, 'draft'),
  ('pro', 'USD', 'half_year', 3570, 'draft'),
  ('pro', 'USD', 'year', 6720, 'draft')
on conflict (plan_key, currency, billing_interval)
do update set
  amount_minor = excluded.amount_minor,
  status = 'draft',
  provider = null,
  provider_price_id = null,
  updated_at = now();

comment on table private.billing_price_catalog is
  'Provider-neutral LECTURENEX price catalogue. Draft rows are proposals only and must not be charged until provider configuration and billing lifecycle verification are complete.';
