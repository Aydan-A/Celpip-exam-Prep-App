-- CELPIP Prep: run once in Supabase → SQL Editor → New query → Run.
-- Creates the per-user data table and the private recordings bucket, each
-- locked so a signed-in user can only see and change their own data.

-- One row per user per kind of data (scores, answers, vocab, exams, profile).
create table if not exists public.user_data (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  kind text not null check (kind in ('scores', 'answers', 'vocab', 'exams', 'profile')),
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, kind)
);

alter table public.user_data enable row level security;

drop policy if exists "Users manage their own data" on public.user_data;
create policy "Users manage their own data" on public.user_data
  for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Speaking recordings, stored as <user id>/<answer id>.
insert into storage.buckets (id, name, public)
values ('recordings', 'recordings', false)
on conflict (id) do nothing;

drop policy if exists "Users read their own recordings" on storage.objects;
create policy "Users read their own recordings" on storage.objects
  for select to authenticated
  using (bucket_id = 'recordings' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "Users upload their own recordings" on storage.objects;
create policy "Users upload their own recordings" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'recordings' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "Users replace their own recordings" on storage.objects;
create policy "Users replace their own recordings" on storage.objects
  for update to authenticated
  using (bucket_id = 'recordings' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "Users delete their own recordings" on storage.objects;
create policy "Users delete their own recordings" on storage.objects
  for delete to authenticated
  using (bucket_id = 'recordings' and (storage.foldername(name))[1] = auth.uid()::text);
