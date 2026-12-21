-- Allow multiple verified LECTURENEX accounts to use the same browser installation.
-- AI quotas and rate limits remain account-scoped in lecturnex-ai.
-- The device hash remains private; clients receive no direct table privileges.

alter table private.ai_device_bindings
  drop constraint ai_device_bindings_pkey;

alter table private.ai_device_bindings
  add constraint ai_device_bindings_pkey primary key (device_hash, owner_user_id);

create or replace function private.claim_lecturnex_device(p_device_hash text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user uuid := auth.uid();
  v_already_linked boolean;
begin
  if v_user is null then
    raise exception 'authentication_required' using errcode = '28000';
  end if;
  if p_device_hash is null or p_device_hash !~ '^[a-f0-9]{64}$' then
    raise exception 'invalid_device_identity' using errcode = '22023';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(p_device_hash, 1));

  select exists (
    select 1
    from private.ai_device_bindings
    where device_hash = p_device_hash
      and owner_user_id = v_user
  ) into v_already_linked;

  if v_already_linked then
    update private.ai_device_bindings
      set last_seen_at = now()
      where device_hash = p_device_hash
        and owner_user_id = v_user;
  else
    insert into private.ai_device_bindings(device_hash, owner_user_id)
      values (p_device_hash, v_user);
  end if;

  return jsonb_build_object(
    'allowed', true,
    'already_linked', v_already_linked
  );
end;
$function$;

revoke all on function private.claim_lecturnex_device(text) from public, anon;
grant execute on function private.claim_lecturnex_device(text) to authenticated;
