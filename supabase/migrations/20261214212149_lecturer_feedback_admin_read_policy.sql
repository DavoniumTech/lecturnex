-- Allow only users with server-managed Supabase app_metadata.role = 'admin'
-- to read all lecturer feedback. Lecturers retain the existing own-row policy.
create policy lecturer_feedback_select_admin
on public.lecturer_feedback
for select
to authenticated
using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
