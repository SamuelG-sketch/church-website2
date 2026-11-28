-- ============================================
-- Strong Tower of Zion — Supabase Setup SQL
-- Run this in Supabase → SQL Editor
-- ============================================

-- 1. Media posts table (gallery)
create table if not exists media_posts (
  id           uuid primary key default gen_random_uuid(),
  title        text not null,
  caption      text,
  type         text not null check (type in ('image','video')),
  storage_path text not null,
  public_url   text not null,
  created_at   timestamptz default now()
);

-- Allow public read
alter table media_posts enable row level security;
drop policy if exists "Public can read media_posts" on media_posts;
create policy "Public can read media_posts"
  on media_posts for select using (true);
drop policy if exists "Authenticated users can insert" on media_posts;
create policy "Authenticated users can insert"
  on media_posts for insert with check (auth.role() = 'authenticated');
drop policy if exists "Authenticated users can delete" on media_posts;
create policy "Authenticated users can delete"
  on media_posts for delete using (auth.role() = 'authenticated');

-- 2. Enquiries table (contact form)
create table if not exists enquiries (
  id          uuid primary key default gen_random_uuid(),
  first_name  text not null,
  last_name   text not null,
  email       text not null,
  interest    text not null,
  message     text,
  created_at  timestamptz default now()
);

alter table enquiries enable row level security;
drop policy if exists "Anyone can insert enquiry" on enquiries;
create policy "Anyone can insert enquiry"
  on enquiries for insert with check (true);
drop policy if exists "Authenticated users can read enquiries" on enquiries;
create policy "Authenticated users can read enquiries"
  on enquiries for select using (auth.role() = 'authenticated');
drop policy if exists "Authenticated users can delete enquiries" on enquiries;
create policy "Authenticated users can delete enquiries"
  on enquiries for delete using (auth.role() = 'authenticated');

-- 3. Storage bucket for media
insert into storage.buckets (id, name, public)
values ('ministry-media', 'ministry-media', true)
on conflict do nothing;

drop policy if exists "Public can read ministry-media" on storage.objects;
create policy "Public can read ministry-media"
  on storage.objects for select using (bucket_id = 'ministry-media');
drop policy if exists "Authenticated users can upload" on storage.objects;
create policy "Authenticated users can upload"
  on storage.objects for insert
  with check (bucket_id = 'ministry-media' and auth.role() = 'authenticated');
drop policy if exists "Authenticated users can delete media" on storage.objects;
create policy "Authenticated users can delete media"
  on storage.objects for delete
  using (bucket_id = 'ministry-media' and auth.role() = 'authenticated');
