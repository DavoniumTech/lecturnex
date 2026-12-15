-- Free-tier file export limits. Exported files are generated locally;
-- this table stores only small quota reservations, never document contents.
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists private.export_quota_reservations (
  id uuid primary key default pg_catalog.gen_random_uuid(),
  owner_user_id uuid not null references auth.users(id) on delete cascade,
  export_type text not null check (export_type in ('pdf','pptx')),
  usage_day date not null,
  status text not null default 'reserved' check (status in ('reserved','completed','released')),
  reserved_at timestamptz not null default pg_catalog.now(),
  completed_at timestamptz
);

create index if not exists export_quota_reservations_lookup_idx
  on private.export_quota_reservations(owner_user_id, usage_day, export_type, status, reserved_at);

alter table private.export_quota_reservations enable row level security;
revoke all on private.export_quota_reservations from public, anon, authenticated;

create or replace function public.reserve_export_quota(p_export_type text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_plan_key text := 'free';
  v_timezone text := 'UTC';
  v_today date;
  v_resets_at timestamptz;
  v_limit integer;
  v_used integer;
  v_reservation_id uuid;
begin
  if v_user is null then
    raise exception 'authentication_required' using errcode = '28000';
  end if;
  if p_export_type is null or p_export_type not in ('pdf','pptx') then
    raise exception 'invalid_export_type' using errcode = '22023';
  end if;

  select e.plan_key into v_plan_key
  from public.user_plan_entitlements e
  where e.owner_user_id = v_user
    and e.status = 'active'
    and e.starts_at <= pg_catalog.now()
    and (e.ends_at is null or e.ends_at > pg_catalog.now())
  order by e.updated_at desc
  limit 1;

  v_plan_key := coalesce(v_plan_key, 'free');
  if v_plan_key not in ('free','pro','extended_pro') then
    v_plan_key := 'free';
  end if;

  if v_plan_key <> 'free' then
    return pg_catalog.jsonb_build_object(
      'allowed', true, 'unlimited', true, 'reservation_id', null,
      'used', null, 'daily_limit', null, 'remaining', null,
      'plan_key', v_plan_key, 'resets_at', null
    );
  end if;

  select p.time_zone into v_timezone
  from public.profiles p
  where p.id = v_user;

  if v_timezone is null or not exists (
    select 1 from pg_catalog.pg_timezone_names z where z.name = v_timezone
  ) then
    v_timezone := 'UTC';
  end if;

  v_today := (pg_catalog.now() at time zone v_timezone)::date;
  v_resets_at := ((v_today + 1)::timestamp at time zone v_timezone);
  v_limit := case when p_export_type = 'pdf' then 5 else 3 end;

  -- Serialize reservations for this lecturer, format and local calendar day.
  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(v_user::text || ':' || p_export_type || ':' || v_today::text, 0)
  );

  delete from private.export_quota_reservations
  where owner_user_id = v_user and usage_day < v_today - 2;

  select pg_catalog.count(*)::integer into v_used
  from private.export_quota_reservations r
  where r.owner_user_id = v_user
    and r.export_type = p_export_type
    and r.usage_day = v_today
    and (
      r.status = 'completed'
      or (r.status = 'reserved' and r.reserved_at > pg_catalog.now() - interval '30 minutes')
    );

  if v_used >= v_limit then
    return pg_catalog.jsonb_build_object(
      'allowed', false, 'unlimited', false, 'reason', 'daily_limit',
      'reservation_id', null, 'used', v_used, 'daily_limit', v_limit,
      'remaining', 0, 'plan_key', v_plan_key, 'resets_at', v_resets_at
    );
  end if;

  insert into private.export_quota_reservations(owner_user_id, export_type, usage_day)
  values (v_user, p_export_type, v_today)
  returning id into v_reservation_id;

  return pg_catalog.jsonb_build_object(
    'allowed', true, 'unlimited', false, 'reservation_id', v_reservation_id,
    'used', v_used + 1, 'daily_limit', v_limit,
    'remaining', v_limit - v_used - 1, 'plan_key', v_plan_key,
    'resets_at', v_resets_at
  );
end;
$$;

create or replace function public.get_export_quota_status()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_plan_key text := 'free';
  v_timezone text := 'UTC';
  v_today date;
  v_resets_at timestamptz;
  v_pdf_used integer := 0;
  v_pptx_used integer := 0;
begin
  if v_user is null then
    raise exception 'authentication_required' using errcode = '28000';
  end if;

  select e.plan_key into v_plan_key
  from public.user_plan_entitlements e
  where e.owner_user_id = v_user
    and e.status = 'active'
    and e.starts_at <= pg_catalog.now()
    and (e.ends_at is null or e.ends_at > pg_catalog.now())
  order by e.updated_at desc
  limit 1;

  v_plan_key := coalesce(v_plan_key, 'free');
  if v_plan_key not in ('free','pro','extended_pro') then
    v_plan_key := 'free';
  end if;

  if v_plan_key <> 'free' then
    return pg_catalog.jsonb_build_object(
      'plan_key', v_plan_key, 'unlimited', true,
      'pdf', pg_catalog.jsonb_build_object('used', 0, 'daily_limit', null, 'remaining', null),
      'pptx', pg_catalog.jsonb_build_object('used', 0, 'daily_limit', null, 'remaining', null),
      'resets_at', null
    );
  end if;

  select p.time_zone into v_timezone
  from public.profiles p
  where p.id = v_user;

  if v_timezone is null or not exists (
    select 1 from pg_catalog.pg_timezone_names z where z.name = v_timezone
  ) then
    v_timezone := 'UTC';
  end if;

  v_today := (pg_catalog.now() at time zone v_timezone)::date;
  v_resets_at := ((v_today + 1)::timestamp at time zone v_timezone);

  select pg_catalog.count(*)::integer into v_pdf_used
  from private.export_quota_reservations r
  where r.owner_user_id = v_user and r.export_type = 'pdf' and r.usage_day = v_today
    and (r.status = 'completed' or (r.status = 'reserved' and r.reserved_at > pg_catalog.now() - interval '30 minutes'));

  select pg_catalog.count(*)::integer into v_pptx_used
  from private.export_quota_reservations r
  where r.owner_user_id = v_user and r.export_type = 'pptx' and r.usage_day = v_today
    and (r.status = 'completed' or (r.status = 'reserved' and r.reserved_at > pg_catalog.now() - interval '30 minutes'));

  return pg_catalog.jsonb_build_object(
    'plan_key', v_plan_key, 'unlimited', false,
    'pdf', pg_catalog.jsonb_build_object('used', v_pdf_used, 'daily_limit', 5, 'remaining', pg_catalog.greatest(0, 5 - v_pdf_used)),
    'pptx', pg_catalog.jsonb_build_object('used', v_pptx_used, 'daily_limit', 3, 'remaining', pg_catalog.greatest(0, 3 - v_pptx_used)),
    'resets_at', v_resets_at
  );
end;
$$;

create or replace function public.complete_export_quota(p_reservation_id uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
begin
  if v_user is null then
    raise exception 'authentication_required' using errcode = '28000';
  end if;
  if p_reservation_id is null then
    return true;
  end if;
  update private.export_quota_reservations
  set status = 'completed', completed_at = pg_catalog.now()
  where id = p_reservation_id and owner_user_id = v_user and status = 'reserved';
  return found;
end;
$$;

create or replace function public.release_export_quota(p_reservation_id uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
begin
  if v_user is null then
    raise exception 'authentication_required' using errcode = '28000';
  end if;
  if p_reservation_id is null then
    return true;
  end if;
  update private.export_quota_reservations
  set status = 'released'
  where id = p_reservation_id and owner_user_id = v_user and status = 'reserved';
  return found;
end;
$$;

revoke all on function public.reserve_export_quota(text) from public, anon;
revoke all on function public.get_export_quota_status() from public, anon;
revoke all on function public.complete_export_quota(uuid) from public, anon;
revoke all on function public.release_export_quota(uuid) from public, anon;
grant execute on function public.reserve_export_quota(text) to authenticated;
grant execute on function public.get_export_quota_status() to authenticated;
grant execute on function public.complete_export_quota(uuid) to authenticated;
grant execute on function public.release_export_quota(uuid) to authenticated;
