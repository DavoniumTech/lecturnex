revoke all on function public.claim_lecturnex_device(text) from public, anon, authenticated;
revoke all on function public.reserve_lecturnex_ai_request(uuid,text,integer,integer) from public, anon, authenticated;
revoke all on function public.finish_lecturnex_ai_request(uuid,text) from public, anon, authenticated;

revoke all on function private.claim_lecturnex_device(text) from public, anon, authenticated;
revoke all on function private.reserve_lecturnex_ai_request(uuid,text,integer,integer) from public, anon, authenticated;
revoke all on function private.finish_lecturnex_ai_request(uuid,text) from public, anon, authenticated;

drop function public.claim_lecturnex_device(text);
drop function public.reserve_lecturnex_ai_request(uuid,text,integer,integer);
drop function public.finish_lecturnex_ai_request(uuid,text);
