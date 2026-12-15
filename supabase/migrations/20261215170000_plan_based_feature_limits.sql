-- Plan-based limits for presentation size, exam questions and course workspaces.
-- This is additive: existing lecturer data is preserved, and only new course inserts
-- are checked against the account's current server-controlled entitlement.

alter table public.lecturnex_plan_catalog
  add column if not exists max_presentation_slides integer not null default 5
    check (max_presentation_slides between 5 and 30),
  add column if not exists max_courses integer not null default 5
    check (max_courses between 1 and 500);

update public.lecturnex_plan_catalog
set
  max_exam_questions = case plan_key
    when 'free' then 5
    when 'pro' then 50
    when 'extended_pro' then 100
    else max_exam_questions
  end,
  max_presentation_slides = case plan_key
    when 'free' then 5
    when 'pro' then 15
    when 'extended_pro' then 30
    else max_presentation_slides
  end,
  max_courses = case plan_key
    when 'free' then 5
    when 'pro' then 25
    when 'extended_pro' then 100
    else max_courses
  end,
  updated_at = pg_catalog.now();

create or replace function public.enforce_lecturnex_course_limit()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $function$
declare
  v_user uuid := auth.uid();
  v_limit integer;
  v_count integer;
begin
  -- Trusted server-side maintenance may bypass end-user plan caps.
  if v_user is null then
    if current_user = 'service_role' then
      return new;
    end if;
    raise exception 'authentication_required' using errcode = '28000';
  end if;

  if new.owner_user_id is distinct from v_user then
    raise exception 'course_owner_mismatch' using errcode = '42501';
  end if;

  -- Serialize concurrent course creation so two requests cannot slip past the cap.
  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(v_user::text, 23)
  );

  select p.max_courses
    into v_limit
    from public.user_plan_entitlements e
    join public.lecturnex_plan_catalog p on p.plan_key = e.plan_key
   where e.owner_user_id = v_user
     and e.status = 'active'
     and e.starts_at <= pg_catalog.now()
     and (e.ends_at is null or e.ends_at > pg_catalog.now())
     and p.enabled = true
   order by e.updated_at desc
   limit 1;

  if v_limit is null then
    select p.max_courses
      into v_limit
      from public.lecturnex_plan_catalog p
     where p.plan_key = 'free'
       and p.enabled = true
     limit 1;
  end if;

  select pg_catalog.count(*)::integer
    into v_count
    from public.courses c
   where c.owner_user_id = v_user;

  if v_count >= greatest(1, least(coalesce(v_limit, 5), 500)) then
    raise exception 'course_limit_reached'
      using errcode = 'P0001',
            detail = 'Your current plan has reached its course workspace limit. Review Plans & Usage for available options.';
  end if;

  return new;
end;
$function$;

revoke all on function public.enforce_lecturnex_course_limit() from public, anon;
grant execute on function public.enforce_lecturnex_course_limit() to authenticated, service_role;

drop trigger if exists lecturnex_enforce_course_limit on public.courses;
create trigger lecturnex_enforce_course_limit
before insert on public.courses
for each row execute function public.enforce_lecturnex_course_limit();
