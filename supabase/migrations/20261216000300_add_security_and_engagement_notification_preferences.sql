alter table public.notification_preferences
  add column if not exists security_enabled boolean not null default true,
  add column if not exists engagement_enabled boolean not null default true;

alter table public.notification_preferences
  alter column product_updates_enabled set default true,
  alter column weekly_digest_enabled set default true;
