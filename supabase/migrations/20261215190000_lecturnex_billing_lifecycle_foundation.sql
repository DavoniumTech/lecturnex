-- Provider-neutral billing lifecycle foundation.
-- No checkout is enabled by this migration. Verified payment webhooks will
-- populate these private records before public plan entitlements are changed.

create table if not exists private.billing_customers (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null references auth.users(id) on delete cascade,
  provider text not null check (provider in ('stripe', 'paystack', 'flutterwave', 'manual')),
  external_customer_id text not null,
  created_at timestamptz not null default now(),
  unique (provider, external_customer_id),
  unique (owner_user_id, provider),
  unique (id, owner_user_id, provider)
);

create index if not exists billing_customers_owner_user_id_idx
  on private.billing_customers (owner_user_id);

create table if not exists private.billing_subscriptions (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null,
  owner_user_id uuid not null references auth.users(id) on delete cascade,
  provider text not null check (provider in ('stripe', 'paystack', 'flutterwave', 'manual')),
  foreign key (customer_id, owner_user_id, provider)
    references private.billing_customers(id, owner_user_id, provider) on delete cascade,
  external_subscription_id text not null,
  plan_key text not null references public.lecturnex_plan_catalog(plan_key),
  status text not null check (status in ('incomplete', 'trialing', 'active', 'past_due', 'unpaid', 'canceled', 'incomplete_expired', 'paused')),
  currency text check (currency is null or currency ~ '^[A-Z]{3}$'),
  unit_amount_minor bigint check (unit_amount_minor is null or unit_amount_minor >= 0),
  billing_interval text check (billing_interval is null or billing_interval in ('month', 'year')),
  current_period_start timestamptz,
  current_period_end timestamptz,
  cancel_at_period_end boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (provider, external_subscription_id),
  check (current_period_end is null or current_period_start is null or current_period_end > current_period_start)
);

create index if not exists billing_subscriptions_owner_status_idx
  on private.billing_subscriptions (owner_user_id, status);
create unique index if not exists billing_subscriptions_one_current_per_owner_idx
  on private.billing_subscriptions (owner_user_id)
  where status in ('trialing', 'active', 'past_due');
create index if not exists billing_subscriptions_period_end_idx
  on private.billing_subscriptions (current_period_end)
  where status in ('active', 'trialing', 'past_due');

create table if not exists private.billing_webhook_events (
  id uuid primary key default gen_random_uuid(),
  provider text not null check (provider in ('stripe', 'paystack', 'flutterwave', 'manual')),
  provider_event_id text not null,
  event_type text not null,
  payload_sha256 text check (payload_sha256 is null or payload_sha256 ~ '^[a-f0-9]{64}$'),
  status text not null default 'received' check (status in ('received', 'processing', 'processed', 'failed')),
  attempts integer not null default 0 check (attempts >= 0),
  last_error_code text,
  received_at timestamptz not null default now(),
  processed_at timestamptz,
  unique (provider, provider_event_id)
);

create index if not exists billing_webhook_events_status_received_idx
  on private.billing_webhook_events (status, received_at);

alter table private.billing_customers enable row level security;
alter table private.billing_subscriptions enable row level security;
alter table private.billing_webhook_events enable row level security;

revoke all on table private.billing_customers from public, anon, authenticated;
revoke all on table private.billing_subscriptions from public, anon, authenticated;
revoke all on table private.billing_webhook_events from public, anon, authenticated;

grant all on table private.billing_customers to service_role;
grant all on table private.billing_subscriptions to service_role;
grant all on table private.billing_webhook_events to service_role;

comment on table private.billing_customers is
  'Private mapping from a LECTURENEX account to a payment-provider customer. Never expose provider identifiers to the browser.';
comment on table private.billing_subscriptions is
  'Private provider subscription mirror. Public feature access continues to be determined by public.user_plan_entitlements.';
comment on table private.billing_webhook_events is
  'Idempotency ledger for verified billing webhooks; stores event metadata and a digest, not raw payment payloads.';
