create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists private.ai_request_guard (
  id uuid primary key,
  owner_user_id uuid not null references auth.users(id) on delete cascade,
  task_type text not null,
  status text not null default 'reserved' check (status in ('reserved','succeeded','failed')),
  created_at timestamptz not null default now(),
  completed_at timestamptz
);
create index if not exists ai_request_guard_owner_created_idx
  on private.ai_request_guard(owner_user_id, created_at desc);
alter table private.ai_request_guard enable row level security;
revoke all on private.ai_request_guard from public, anon, authenticated;

create or replace function public.reserve_lecturnex_ai_request(
  p_request_id uuid,
  p_task_type text,
  p_daily_limit integer default 5,
  p_minute_limit integer default 2
) returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_existing private.ai_request_guard%rowtype;
  v_daily bigint;
  v_minute bigint;
begin
  if v_user is null then
    raise exception 'authentication_required' using errcode = '28000';
  end if;
  if p_request_id is null or p_task_type is null or length(p_task_type) > 50 then
    raise exception 'invalid_request' using errcode = '22023';
  end if;
  select * into v_existing from private.ai_request_guard
   where id = p_request_id and owner_user_id = v_user;
  if found then
    return jsonb_build_object('allowed', false, 'duplicate', true, 'status', v_existing.status);
  end if;
  perform pg_advisory_xact_lock(hashtextextended(v_user::text, 0));
  select count(*) into v_minute from private.ai_request_guard
   where owner_user_id = v_user and created_at >= now() - interval '60 seconds';
  if v_minute >= greatest(1, least(coalesce(p_minute_limit, 2), 10)) then
    return jsonb_build_object('allowed', false, 'reason', 'minute_limit', 'retry_after_seconds', 60);
  end if;
  select count(*) into v_daily from private.ai_request_guard
   where owner_user_id = v_user and created_at >= now() - interval '24 hours'
     and status in ('reserved','succeeded');
  if v_daily >= greatest(1, least(coalesce(p_daily_limit, 5), 100)) then
    return jsonb_build_object('allowed', false, 'reason', 'daily_limit', 'daily_used', v_daily);
  end if;
  insert into private.ai_request_guard(id,owner_user_id,task_type)
  values(p_request_id,v_user,p_task_type);
  return jsonb_build_object('allowed',true,'duplicate',false,'daily_used',v_daily+1);
end;
$$;

create or replace function public.finish_lecturnex_ai_request(
  p_request_id uuid,
  p_status text
) returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare v_user uuid := auth.uid();
begin
  if v_user is null then raise exception 'authentication_required' using errcode = '28000'; end if;
  if p_status not in ('succeeded','failed') then raise exception 'invalid_status' using errcode = '22023'; end if;
  update private.ai_request_guard set status=p_status,completed_at=now()
   where id=p_request_id and owner_user_id=v_user and status='reserved';
  return found;
end;
$$;

revoke all on function public.reserve_lecturnex_ai_request(uuid,text,integer,integer) from public, anon;
revoke all on function public.finish_lecturnex_ai_request(uuid,text) from public, anon;
grant execute on function public.reserve_lecturnex_ai_request(uuid,text,integer,integer) to authenticated;
grant execute on function public.finish_lecturnex_ai_request(uuid,text) to authenticated;

create table if not exists public.lecturnex_plan_catalog (
  plan_key text primary key check (plan_key in ('free','pro','extended_pro')),
  display_name text not null,
  daily_ai_credits integer not null check (daily_ai_credits >= 0),
  max_exam_questions integer not null check (max_exam_questions >= 1),
  enabled boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.lecturnex_plan_catalog enable row level security;
revoke all on public.lecturnex_plan_catalog from anon, authenticated;
grant select on public.lecturnex_plan_catalog to authenticated;
drop policy if exists lecturnex_plan_catalog_read_enabled on public.lecturnex_plan_catalog;
create policy lecturnex_plan_catalog_read_enabled on public.lecturnex_plan_catalog
for select to authenticated using (enabled = true);
insert into public.lecturnex_plan_catalog(plan_key,display_name,daily_ai_credits,max_exam_questions)
values ('free','Free',5,10),('pro','Pro',30,50),('extended_pro','Extended Pro',100,100)
on conflict (plan_key) do update set
 display_name=excluded.display_name,
 daily_ai_credits=excluded.daily_ai_credits,
 max_exam_questions=excluded.max_exam_questions,
 updated_at=now();

create table if not exists public.user_plan_entitlements (
  owner_user_id uuid primary key references auth.users(id) on delete cascade,
  plan_key text not null default 'free' references public.lecturnex_plan_catalog(plan_key),
  status text not null default 'active' check (status in ('active','past_due','cancelled','suspended')),
  starts_at timestamptz not null default now(),
  ends_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.user_plan_entitlements enable row level security;
revoke all on public.user_plan_entitlements from anon, authenticated;
grant select on public.user_plan_entitlements to authenticated;
drop policy if exists user_plan_entitlements_read_own on public.user_plan_entitlements;
create policy user_plan_entitlements_read_own on public.user_plan_entitlements
for select to authenticated using (owner_user_id = (select auth.uid()));

insert into public.user_plan_entitlements(owner_user_id,plan_key)
select id,'free' from auth.users
on conflict (owner_user_id) do nothing;

grant select, insert on public.lecturer_feedback to authenticated;
drop policy if exists lecturer_feedback_insert_own on public.lecturer_feedback;
create policy lecturer_feedback_insert_own on public.lecturer_feedback
for insert to authenticated with check (owner_user_id = (select auth.uid()));
drop policy if exists lecturer_feedback_select_own on public.lecturer_feedback;
create policy lecturer_feedback_select_own on public.lecturer_feedback
for select to authenticated using (owner_user_id = (select auth.uid()));
