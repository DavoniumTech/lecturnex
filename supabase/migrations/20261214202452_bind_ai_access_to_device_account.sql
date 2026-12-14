-- Bind a persistent browser installation to the first LECTURENEX account that uses AI.
-- Only the SHA-256 digest is stored. Sign-out and account switching do not reset it.
create table if not exists private.ai_device_bindings (
  device_hash text primary key check (device_hash ~ '^[a-f0-9]{64}$'),
  owner_user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now()
);
alter table private.ai_device_bindings enable row level security;
revoke all on table private.ai_device_bindings from public, anon, authenticated;
grant usage on schema private to authenticated;

create or replace function private.claim_lecturnex_device(p_device_hash text)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_owner uuid;
begin
  if v_user is null then raise exception 'authentication_required' using errcode = '28000'; end if;
  if p_device_hash is null or p_device_hash !~ '^[a-f0-9]{64}$' then raise exception 'invalid_device_identity' using errcode = '22023'; end if;
  perform pg_advisory_xact_lock(hashtextextended(p_device_hash, 1));
  select owner_user_id into v_owner from private.ai_device_bindings where device_hash = p_device_hash for update;
  if found then
    if v_owner <> v_user then return jsonb_build_object('allowed',false,'reason','device_account_mismatch'); end if;
    update private.ai_device_bindings set last_seen_at = now() where device_hash = p_device_hash;
    return jsonb_build_object('allowed',true,'already_linked',true);
  end if;
  insert into private.ai_device_bindings(device_hash,owner_user_id) values(p_device_hash,v_user) on conflict(device_hash) do nothing;
  select owner_user_id into v_owner from private.ai_device_bindings where device_hash = p_device_hash;
  if v_owner = v_user then return jsonb_build_object('allowed',true,'already_linked',false); end if;
  return jsonb_build_object('allowed',false,'reason','device_account_mismatch');
end;
$$;
revoke all on function private.claim_lecturnex_device(text) from public, anon;
grant execute on function private.claim_lecturnex_device(text) to authenticated;

create or replace function public.claim_lecturnex_device(p_device_hash text)
returns jsonb language sql security invoker set search_path = ''
as $$ select private.claim_lecturnex_device(p_device_hash); $$;
revoke all on function public.claim_lecturnex_device(text) from public, anon;
grant execute on function public.claim_lecturnex_device(text) to authenticated;
