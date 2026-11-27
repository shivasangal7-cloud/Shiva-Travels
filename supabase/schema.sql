-- Run in Supabase SQL Editor. Review policies and test with a non-admin account before launch.
create extension if not exists pgcrypto;

create table if not exists public.packages (
 id uuid primary key default gen_random_uuid(),
 slug text unique not null,
 name text not null,
 destination text not null,
 duration text not null,
 price_per_person integer not null check(price_per_person >= 0),
 summary text not null,
 image_url text,
 highlights text[] not null default '{}',
 active boolean not null default true,
 created_at timestamptz not null default now()
);

create table if not exists public.hotels (
 id uuid primary key default gen_random_uuid(),
 name text not null,
 destination text not null,
 address text,
 category text,
 description text,
 image_url text,
 active boolean not null default true,
 created_at timestamptz not null default now()
);

create table if not exists public.room_inventory (
 id uuid primary key default gen_random_uuid(),
 hotel_id uuid not null references public.hotels(id) on delete cascade,
 room_type text not null,
 price_per_night integer not null check(price_per_night >= 0),
 total_rooms integer not null default 1 check(total_rooms > 0),
 created_at timestamptz not null default now()
);

create table if not exists public.enquiries (
 id uuid primary key default gen_random_uuid(),
 name text not null,
 email text not null,
 phone text not null,
 destination text,
 travel_date date not null,
 travelers integer not null check(travelers between 1 and 50),
 budget text,
 type text,
 notes text,
 package_name text,
 status text not null default 'new' check(status in ('new','contacted','quoted','converted','closed')),
 created_at timestamptz not null default now()
);

create table if not exists public.bookings (
 id uuid primary key default gen_random_uuid(),
 enquiry_id uuid references public.enquiries(id),
 customer_name text not null,
 customer_email text not null,
 customer_phone text not null,
 package_id uuid references public.packages(id),
 hotel_id uuid references public.hotels(id),
 check_in date,
 check_out date,
 guests integer not null check(guests > 0),
 total_amount integer not null check(total_amount >= 0),
 advance_amount integer not null default 0 check(advance_amount >= 0),
 payment_status text not null default 'pending' check(payment_status in ('pending','paid','partially_paid','refunded','failed')),
 booking_status text not null default 'pending' check(booking_status in ('pending','confirmed','cancelled','completed')),
 created_at timestamptz not null default now()
);

alter table public.packages enable row level security;
alter table public.hotels enable row level security;
alter table public.room_inventory enable row level security;
alter table public.enquiries enable row level security;
alter table public.bookings enable row level security;

-- Public read access only to active catalogue data.
create policy "Public can view active packages" on public.packages for select using (active = true);
create policy "Public can view active hotels" on public.hotels for select using (active = true);
-- Do not add public read policies for enquiries or bookings.
-- Insert enquiries through a server-side API using a restricted server credential or a
-- dedicated Supabase Edge Function with rate limiting, CAPTCHA and abuse monitoring.
-- Admin CRUD policies should be added only after defining and verifying an admin role.
