create table if not exists profiles (id uuid primary key references auth.users on delete cascade, email text, plan text not null default 'free', created_at timestamptz default now());
create table if not exists projects (id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users on delete cascade, name text not null, status text not null default 'draft', due_date date, created_at timestamptz default now());
create table if not exists questions (id uuid primary key default gen_random_uuid(), project_id uuid not null references projects on delete cascade, user_id uuid not null references auth.users on delete cascade, prompt text not null, answer text, confidence text, created_at timestamptz default now());
create table if not exists library_items (id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users on delete cascade, question text not null, answer text not null, tags text[] default '{}', created_at timestamptz default now());
create table if not exists ai_usage (id bigint generated always as identity primary key, user_id uuid not null references auth.users on delete cascade, created_at timestamptz default now());
create index on projects(user_id); create index on questions(project_id); create index on library_items(user_id); create index on ai_usage(user_id, created_at);
alter table profiles enable row level security; alter table projects enable row level security; alter table questions enable row level security; alter table library_items enable row level security; alter table ai_usage enable row level security;
create policy own_profile_read on profiles for select using (id = auth.uid());
create policy own_projects on projects for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy own_questions on questions for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy own_library on library_items for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy own_usage_read on ai_usage for select using (user_id = auth.uid());
-- plan is changed only by the webhook (service role), never by the client.
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$ begin insert into public.profiles(id,email) values (new.id,new.email) on conflict (id) do nothing; return new; end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Contact form messages: written only by the server (service role); no client access.
create table if not exists contact_messages (id uuid primary key default gen_random_uuid(), name text not null, email text not null, message text not null, created_at timestamptz default now());
alter table contact_messages enable row level security;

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
