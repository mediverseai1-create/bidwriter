-- Run once on a project that already ran schema.sql: fixes sign-up and table permissions.
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$ begin insert into public.profiles(id,email) values (new.id,new.email) on conflict (id) do nothing; return new; end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Table access. Row Level Security still limits users to their own rows.
grant usage on schema public to anon, authenticated, service_role;
grant all on public.profiles, public.projects, public.questions, public.library_items, public.ai_usage, public.contact_messages to service_role;
grant usage, select on all sequences in schema public to service_role;
grant select on public.profiles, public.ai_usage to authenticated;
grant select, insert, update, delete on public.projects, public.questions, public.library_items to authenticated;
-- A question may only be attached to the user's own project.
drop policy if exists own_questions on public.questions;
create policy own_questions on public.questions for all using (user_id = auth.uid())
  with check (user_id = auth.uid() and exists (select 1 from public.projects p where p.id = project_id and p.user_id = auth.uid()));
