-- 7 Deserts CMS schema.
-- Run this in Supabase Dashboard -> SQL Editor -> New query.
-- Supersedes the old supabase/schema.sql (profiles/bookings tables from the
-- removed customer-auth/booking feature). Those old tables are unused by any
-- code now and can be dropped separately if desired -- this script does not
-- touch them.
--
-- No RLS is used anywhere here (decided trade-off for a small business site
-- with no sensitive data): all tables below are plain public tables. The only
-- gate on editing is the admin login UI, checked client-side against
-- admin_users after a Supabase Auth sign-in. See PLAN notes for details.

-- Allowlist of Supabase Auth users allowed into the /admin panel.
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz default now()
);

create table if not exists public.tour_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  order_index int not null default 0,
  title jsonb not null default '{}'::jsonb,
  is_active boolean not null default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.tours (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.tour_categories (id) on delete cascade,
  tour_slug text not null,
  order_index int not null default 0,
  title jsonb not null default '{}'::jsonb,
  description jsonb not null default '{}'::jsonb,
  notes jsonb not null default '{}'::jsonb,
  image_url text,
  is_active boolean not null default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique (category_id, tour_slug)
);

-- One row per named, code-defined section on a page (e.g. page_slug='home',
-- section_key='testimonials'). For 'list' sections the data lives in
-- content_items; for other types the data lives directly in `fields`.
create table if not exists public.content_sections (
  id uuid primary key default gen_random_uuid(),
  page_slug text not null,
  section_key text not null,
  section_type text not null check (section_type in ('richtext', 'stats', 'hero_image', 'list', 'fields')),
  order_index int not null default 0,
  fields jsonb not null default '{}'::jsonb,
  updated_at timestamptz default now(),
  unique (page_slug, section_key)
);

-- Repeatable cards belonging to a 'list'-type content_section
-- (e.g. one row per testimonial, one row per stat, one row per value pillar).
create table if not exists public.content_items (
  id uuid primary key default gen_random_uuid(),
  section_id uuid not null references public.content_sections (id) on delete cascade,
  order_index int not null default 0,
  is_active boolean not null default true,
  fields jsonb not null default '{}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Standalone images not tied to a repeatable card (hero backgrounds, section
-- images, gallery photos). `key` mirrors the semantic keys already used in
-- src/lib/images.ts (e.g. 'hero.about', 'sections.desert', 'gallery.0').
create table if not exists public.site_images (
  key text primary key,
  url text not null,
  updated_at timestamptz default now()
);

create index if not exists tours_category_id_idx on public.tours (category_id);
create index if not exists content_items_section_id_idx on public.content_items (section_id);
create index if not exists content_sections_page_slug_idx on public.content_sections (page_slug);

-- Storage bucket for admin-uploaded images. Public read/write, no policy
-- (consistent with the no-RLS decision above). Create via the dashboard if
-- this insert fails due to permissions in your project.
insert into storage.buckets (id, name, public)
values ('site-media', 'site-media', true)
on conflict (id) do nothing;
