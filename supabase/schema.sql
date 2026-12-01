-- Run this in Supabase SQL Editor (Dashboard → SQL → New query)

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  phone text,
  created_at timestamptz default now()
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  tour_id text not null,
  tour_title text not null,
  category_slug text not null,
  travel_date date not null,
  guests int not null default 1,
  full_name text not null,
  email text not null,
  phone text not null,
  notes text,
  amount numeric(10, 2) default 0,
  status text not null default 'pending',
  payment_status text not null default 'pending',
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;
alter table public.bookings enable row level security;

create policy "Users read own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users read own bookings"
  on public.bookings for select
  using (auth.uid() = user_id);

create policy "Users insert own bookings"
  on public.bookings for insert
  with check (auth.uid() = user_id);

create policy "Users update own bookings"
  on public.bookings for update
  using (auth.uid() = user_id);
