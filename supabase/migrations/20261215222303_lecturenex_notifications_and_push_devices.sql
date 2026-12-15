create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null references auth.users(id) on delete cascade,
  category text not null default 'system' check (category in ('system','billing','academic','security','product')),
  title text not null check (char_length(btrim(title)) between 1 and 180),
  body text not null check (char_length(btrim(body)) between 1 and 2000),
  action_url text,
  read_at timestamptz,
  created_at timestamptz not null default now(),
  expires_at timestamptz
);
create index if not exists notifications_owner_created_idx on public.notifications(owner_user_id, created_at desc);
create index if not exists notifications_unread_owner_idx on public.notifications(owner_user_id, created_at desc) where read_at is null;
alter table public.notifications enable row level security;
drop policy if exists "Lecturers read their own notifications" on public.notifications;
create policy "Lecturers read their own notifications" on public.notifications
 for select to authenticated using ((select auth.uid()) = owner_user_id);
drop policy if exists "Lecturers update their own notifications" on public.notifications;
create policy "Lecturers update their own notifications" on public.notifications
 for update to authenticated using ((select auth.uid()) = owner_user_id)
 with check ((select auth.uid()) = owner_user_id);
revoke insert, delete on public.notifications from anon, authenticated;
grant select, update on public.notifications to authenticated;

create table if not exists public.push_devices (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null references auth.users(id) on delete cascade,
  fcm_token text not null unique,
  platform text not null default 'web' check (platform in ('web','android','ios')),
  device_label text,
  enabled boolean not null default true,
  last_seen_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);
create index if not exists push_devices_owner_enabled_idx on public.push_devices(owner_user_id) where enabled;
alter table public.push_devices enable row level security;
drop policy if exists "Lecturers manage their own push devices" on public.push_devices;
create policy "Lecturers manage their own push devices" on public.push_devices
 for all to authenticated using ((select auth.uid()) = owner_user_id)
 with check ((select auth.uid()) = owner_user_id);
grant select, insert, update, delete on public.push_devices to authenticated;

create table if not exists public.notification_preferences (
  owner_user_id uuid primary key references auth.users(id) on delete cascade,
  in_app_enabled boolean not null default true,
  push_enabled boolean not null default false,
  billing_enabled boolean not null default true,
  academic_enabled boolean not null default true,
  product_updates_enabled boolean not null default false,
  weekly_digest_enabled boolean not null default false,
  updated_at timestamptz not null default now()
);
alter table public.notification_preferences enable row level security;
drop policy if exists "Lecturers manage their notification preferences" on public.notification_preferences;
create policy "Lecturers manage their notification preferences" on public.notification_preferences
 for all to authenticated using ((select auth.uid()) = owner_user_id)
 with check ((select auth.uid()) = owner_user_id);
grant select, insert, update, delete on public.notification_preferences to authenticated;