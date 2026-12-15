create extension if not exists pg_cron with schema pg_catalog;

create table if not exists public.notification_cron_auth (
  id boolean primary key default true check (id = true),
  secret text not null,
  created_at timestamptz not null default now()
);
alter table public.notification_cron_auth enable row level security;
revoke all on table public.notification_cron_auth from public, anon, authenticated;
grant select on table public.notification_cron_auth to service_role;

select vault.create_secret('https://nldydufapvnnajmsbubb.supabase.co', 'lecturenex_project_url');
select vault.create_secret('sb_publishable_7vmYrQqGLpmQTf8bOLcUcw_ZIRMRFn_', 'lecturenex_publishable_key');

with generated as (
  select encode(extensions.gen_random_bytes(32), 'hex') as secret
), saved as (
  insert into public.notification_cron_auth (id, secret)
  select true, secret from generated
  on conflict (id) do update set secret = excluded.secret
  returning secret
)
select vault.create_secret(secret, 'lecturenex_notification_cron_secret') from saved;
