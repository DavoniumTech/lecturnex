-- Preserve the existing owner/admin visibility rules while consolidating permissive SELECT policies.
drop policy if exists lecturer_feedback_select_admin on public.lecturer_feedback;
drop policy if exists lecturer_feedback_select_own on public.lecturer_feedback;

create policy lecturer_feedback_select_own_or_admin
on public.lecturer_feedback
for select
to authenticated
using (
  owner_user_id = (select auth.uid())
  or (select ((auth.jwt() -> 'app_metadata'::text) ->> 'role'::text)) = 'admin'::text
);