alter table public.notification_preferences
  alter column product_updates_enabled set default true;

alter table public.notification_preferences
  alter column weekly_digest_enabled set default true;
