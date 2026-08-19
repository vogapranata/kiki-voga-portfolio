-- Kiki Voga Portfolio CMS - Supabase schema
-- Run this entire file once in Supabase SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text,
  role text not null default 'editor' check (role in ('super_admin','editor')),
  created_at timestamptz not null default now()
);

create table if not exists public.cms_singletons (
  key text primary key,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.cms_items (
  collection text not null,
  id text not null,
  sort_order integer not null default 0,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (collection, id)
);

create index if not exists cms_items_collection_sort_idx on public.cms_items(collection, sort_order);
create index if not exists cms_items_data_gin_idx on public.cms_items using gin(data);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  company text,
  project_type text not null default 'Other',
  budget_range text,
  message text not null,
  status text not null default 'unread' check (status in ('unread','read','archived')),
  created_at timestamptz not null default now()
);

create index if not exists contact_messages_status_created_idx on public.contact_messages(status, created_at desc);

-- Security-definer function used by RLS and Storage policies.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users au where au.user_id = auth.uid()
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

alter table public.admin_users enable row level security;
alter table public.cms_singletons enable row level security;
alter table public.cms_items enable row level security;
alter table public.contact_messages enable row level security;

-- Admin profile: signed-in users may only read their own allow-list record.
drop policy if exists "admin can read own profile" on public.admin_users;
create policy "admin can read own profile"
on public.admin_users for select
to authenticated
using (user_id = auth.uid());

-- Public content can be read by everyone; writes require an allow-listed admin.
drop policy if exists "public read singletons" on public.cms_singletons;
create policy "public read singletons"
on public.cms_singletons for select
to anon, authenticated
using (true);

drop policy if exists "admin manage singletons" on public.cms_singletons;
create policy "admin manage singletons"
on public.cms_singletons for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

-- Public may read all CMS collections except unpublished projects.
drop policy if exists "public read cms items" on public.cms_items;
create policy "public read cms items"
on public.cms_items for select
to anon, authenticated
using (
  (collection not in ('projects', 'media'))
  or (collection = 'projects' and coalesce(data ->> 'published', 'false') = 'true')
);

drop policy if exists "admin manage cms items" on public.cms_items;
create policy "admin manage cms items"
on public.cms_items for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

-- Contact form: anyone may create a reasonable message, only admins can read/manage it.
drop policy if exists "public submit contact messages" on public.contact_messages;
create policy "public submit contact messages"
on public.contact_messages for insert
to anon, authenticated
with check (
  status = 'unread'
  and char_length(trim(name)) between 2 and 120
  and char_length(trim(email)) between 5 and 254
  and position('@' in email) > 1
  and char_length(trim(message)) between 10 and 5000
);

drop policy if exists "admin read contact messages" on public.contact_messages;
create policy "admin read contact messages"
on public.contact_messages for select
to authenticated
using (public.is_admin());

drop policy if exists "admin update contact messages" on public.contact_messages;
create policy "admin update contact messages"
on public.contact_messages for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "admin delete contact messages" on public.contact_messages;
create policy "admin delete contact messages"
on public.contact_messages for delete
to authenticated
using (public.is_admin());

-- Explicit grants (RLS still applies).
grant select on public.admin_users to authenticated;
grant select on public.cms_singletons to anon, authenticated;
grant insert, update, delete on public.cms_singletons to authenticated;
grant select on public.cms_items to anon, authenticated;
grant insert, update, delete on public.cms_items to authenticated;
grant insert on public.contact_messages to anon, authenticated;
grant select, update, delete on public.contact_messages to authenticated;

-- Storage bucket for project images, logos and CV PDFs.
insert into storage.buckets (id, name, public, file_size_limit)
values ('portfolio-media', 'portfolio-media', true, 15728640)
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit;

drop policy if exists "public read portfolio media" on storage.objects;
create policy "public read portfolio media"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'portfolio-media');

drop policy if exists "admin upload portfolio media" on storage.objects;
create policy "admin upload portfolio media"
on storage.objects for insert
to authenticated
with check (bucket_id = 'portfolio-media' and public.is_admin());

drop policy if exists "admin update portfolio media" on storage.objects;
create policy "admin update portfolio media"
on storage.objects for update
to authenticated
using (bucket_id = 'portfolio-media' and public.is_admin())
with check (bucket_id = 'portfolio-media' and public.is_admin());

drop policy if exists "admin delete portfolio media" on storage.objects;
create policy "admin delete portfolio media"
on storage.objects for delete
to authenticated
using (bucket_id = 'portfolio-media' and public.is_admin());
