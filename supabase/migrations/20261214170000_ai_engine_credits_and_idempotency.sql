-- LECTURENEX AI engine foundation: daily credits, idempotency and provider telemetry.
-- Additive only. Apply first to an isolated Supabase development branch.

create table if not exists public.ai_daily_credit_usage (
  owner_user_id uuid not null references auth.users(id) on delete cascade,
  usage_date date not null default (timezone('utc', now()))::date,
  credits_used integer not null default 0 check (credits_used >= 0),
  credits_reserved integer not null default 0 check (credits_reserved >= 0),
  updated_at timestamptz not null default now(),
  primary key (owner_user_id, usage_date)
);

alter table public.ai_daily_credit_usage enable row level security;
drop policy if exists "Users can read their own AI credit usage" on public.ai_daily_credit_usage;
create policy "Users can read their own AI credit usage"
  on public.ai_daily_credit_usage for select to authenticated
  using ((select auth.uid()) = owner_user_id);
revoke all on public.ai_daily_credit_usage from anon, authenticated;
grant select on public.ai_daily_credit_usage to authenticated;

create table if not exists public.ai_generation_requests (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null references auth.users(id) on delete cascade,
  idempotency_key text not null check (length(idempotency_key) between 16 and 128),
  request_hash text not null check (length(request_hash) = 64),
  status text not null default 'processing' check (status in ('processing','completed','failed')),
  generated_document_id uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (owner_user_id, idempotency_key),
  foreign key (generated_document_id)
    references public.generated_documents(id) on delete set null
);

create index if not exists ai_generation_requests_owner_created_idx
  on public.ai_generation_requests(owner_user_id, created_at desc);
alter table public.ai_generation_requests enable row level security;
drop policy if exists "Users can read their own AI request claims" on public.ai_generation_requests;
create policy "Users can read their own AI request claims"
  on public.ai_generation_requests for select to authenticated
  using ((select auth.uid()) = owner_user_id);
drop policy if exists "Users can create their own AI request claims" on public.ai_generation_requests;
create policy "Users can create their own AI request claims"
  on public.ai_generation_requests for insert to authenticated
  with check ((select auth.uid()) = owner_user_id);
drop policy if exists "Users can update their own AI request claims" on public.ai_generation_requests;
create policy "Users can update their own AI request claims"
  on public.ai_generation_requests for update to authenticated
  using ((select auth.uid()) = owner_user_id)
  with check ((select auth.uid()) = owner_user_id);
grant select, insert, update on public.ai_generation_requests to authenticated;

create or replace function public.reserve_ai_daily_credit(p_daily_limit integer default 5)
returns table(allowed boolean, usage_date date, credits_used integer, credits_reserved integer, credits_remaining integer)
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_uid uuid := auth.uid();
  v_date date := (timezone('utc', now()))::date;
  v_used integer;
  v_reserved integer;
begin
  if v_uid is null then raise exception 'authentication_required' using errcode = '42501'; end if;
  if p_daily_limit < 1 or p_daily_limit > 100 then raise exception 'invalid_daily_limit' using errcode = '22023'; end if;

  insert into public.ai_daily_credit_usage(owner_user_id, usage_date)
  values (v_uid, v_date)
  on conflict (owner_user_id, usage_date) do nothing;

  select u.credits_used, u.credits_reserved
    into v_used, v_reserved
  from public.ai_daily_credit_usage u
  where u.owner_user_id = v_uid and u.usage_date = v_date
  for update;

  if v_used + v_reserved >= p_daily_limit then
    return query select false, v_date, v_used, v_reserved, 0;
    return;
  end if;

  update public.ai_daily_credit_usage
  set credits_reserved = credits_reserved + 1, updated_at = now()
  where owner_user_id = v_uid and usage_date = v_date
  returning ai_daily_credit_usage.credits_used, ai_daily_credit_usage.credits_reserved
    into v_used, v_reserved;

  return query select true, v_date, v_used, v_reserved, greatest(0, p_daily_limit - v_used - v_reserved);
end;
$$;

create or replace function public.settle_ai_daily_credit(p_usage_date date, p_commit boolean)
returns void
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare v_uid uuid := auth.uid();
begin
  if v_uid is null then raise exception 'authentication_required' using errcode = '42501'; end if;
  if p_usage_date is null or p_usage_date > (timezone('utc', now()))::date then
    raise exception 'invalid_usage_date' using errcode = '22023';
  end if;

  update public.ai_daily_credit_usage
  set credits_reserved = greatest(0, credits_reserved - 1),
      credits_used = credits_used + case when p_commit then 1 else 0 end,
      updated_at = now()
  where owner_user_id = v_uid and usage_date = p_usage_date
    and credits_reserved > 0;

  if not found then raise exception 'credit_reservation_not_found' using errcode = 'P0002'; end if;
end;
$$;

revoke all on function public.reserve_ai_daily_credit(integer) from public, anon;
revoke all on function public.settle_ai_daily_credit(date, boolean) from public, anon;
grant execute on function public.reserve_ai_daily_credit(integer) to authenticated;
grant execute on function public.settle_ai_daily_credit(date, boolean) to authenticated;

comment on table public.ai_daily_credit_usage is
  'UTC-day AI credit ledger. Credits are reserved atomically before provider calls and settled only after a document is saved.';
comment on table public.ai_generation_requests is
  'Per-user idempotency claims for safe retry handling; never stores raw prompts or API credentials.';


-- Global provider guardrails shared across all LECTURENEX users.
create table if not exists public.ai_provider_daily_usage (
  provider_name text not null check (provider_name in ('groq','gemini','openrouter','nvidia','cloudflare')),
  usage_date date not null default (timezone('utc', now()))::date,
  requests_used integer not null default 0 check (requests_used >= 0),
  requests_reserved integer not null default 0 check (requests_reserved >= 0),
  tokens_used bigint not null default 0 check (tokens_used >= 0),
  tokens_reserved bigint not null default 0 check (tokens_reserved >= 0),
  updated_at timestamptz not null default now(),
  primary key (provider_name, usage_date)
);
alter table public.ai_provider_daily_usage enable row level security;
revoke all on public.ai_provider_daily_usage from public, anon, authenticated;

create or replace function public.reserve_ai_provider_budget(
  p_provider text,
  p_daily_request_limit integer default 250,
  p_daily_token_limit bigint default 2000000,
  p_reserved_tokens integer default 3500
)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_uid uuid := auth.uid();
  v_date date := (timezone('utc', now()))::date;
  v_requests integer;
  v_reserved integer;
  v_tokens bigint;
  v_tokens_reserved bigint;
begin
  if v_uid is null then raise exception 'authentication_required' using errcode = '42501'; end if;
  if p_provider not in ('groq','gemini','openrouter','nvidia','cloudflare')
     or p_daily_request_limit < 1 or p_daily_request_limit > 100000
     or p_daily_token_limit < 1 or p_reserved_tokens < 1 or p_reserved_tokens > 100000 then
    raise exception 'invalid_provider_budget' using errcode = '22023';
  end if;

  insert into public.ai_provider_daily_usage(provider_name, usage_date)
  values (p_provider, v_date)
  on conflict (provider_name, usage_date) do nothing;

  select requests_used, requests_reserved, tokens_used, tokens_reserved
    into v_requests, v_reserved, v_tokens, v_tokens_reserved
  from public.ai_provider_daily_usage
  where provider_name = p_provider and usage_date = v_date
  for update;

  if v_requests + v_reserved >= p_daily_request_limit
     or v_tokens + v_tokens_reserved + p_reserved_tokens > p_daily_token_limit then
    return false;
  end if;

  update public.ai_provider_daily_usage
  set requests_reserved = requests_reserved + 1,
      tokens_reserved = tokens_reserved + p_reserved_tokens,
      updated_at = now()
  where provider_name = p_provider and usage_date = v_date;

  return true;
end;
$$;

create or replace function public.settle_ai_provider_budget(
  p_provider text,
  p_succeeded boolean,
  p_reserved_tokens integer default 3500,
  p_actual_tokens integer default 0
)
returns void
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_uid uuid := auth.uid();
  v_date date := (timezone('utc', now()))::date;
begin
  if v_uid is null then raise exception 'authentication_required' using errcode = '42501'; end if;
  if p_provider not in ('groq','gemini','openrouter','nvidia','cloudflare')
     or p_reserved_tokens < 1 or p_actual_tokens < 0 then
    raise exception 'invalid_provider_settlement' using errcode = '22023';
  end if;

  update public.ai_provider_daily_usage
  set requests_reserved = greatest(0, requests_reserved - 1),
      requests_used = requests_used + 1,
      tokens_reserved = greatest(0, tokens_reserved - p_reserved_tokens),
      tokens_used = tokens_used + case when p_succeeded then p_actual_tokens else 0 end,
      updated_at = now()
  where provider_name = p_provider and usage_date = v_date
    and requests_reserved > 0;

  if not found then raise exception 'provider_reservation_not_found' using errcode = 'P0002'; end if;
end;
$$;

revoke all on function public.reserve_ai_provider_budget(text,integer,bigint,integer) from public, anon;
revoke all on function public.settle_ai_provider_budget(text,boolean,integer,integer) from public, anon;
grant execute on function public.reserve_ai_provider_budget(text,integer,bigint,integer) to authenticated;
grant execute on function public.settle_ai_provider_budget(text,boolean,integer,integer) to authenticated;
comment on table public.ai_provider_daily_usage is
  'Global UTC-day provider request and token budgets shared across all LECTURENEX users.';
