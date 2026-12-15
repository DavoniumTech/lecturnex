alter table public.push_devices
  add column if not exists fcm_fid text;

alter table public.push_devices
  alter column fcm_token drop not null;

create unique index if not exists push_devices_fcm_fid_unique
  on public.push_devices (fcm_fid)
  where fcm_fid is not null;

comment on column public.push_devices.fcm_fid is
  'Firebase Installation ID used by current FCM web registration API; fcm_token remains for legacy registrations.';
