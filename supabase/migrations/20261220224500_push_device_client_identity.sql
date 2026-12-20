-- Stable per-browser identity lets account switching detach every token
-- previously registered by this browser, including rotated Firebase tokens.
alter table public.push_devices
  add column if not exists client_device_id uuid;

create index if not exists push_devices_owner_client_device_idx
  on public.push_devices(owner_user_id, client_device_id)
  where client_device_id is not null;
