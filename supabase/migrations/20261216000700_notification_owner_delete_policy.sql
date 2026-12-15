create policy "Lecturers delete their own notifications"
on public.notifications
for delete
to authenticated
using ((select auth.uid()) = owner_user_id);
