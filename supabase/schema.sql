-- NEXORA SaaS Schema (PostgreSQL / Supabase)
create extension if not exists "uuid-ossp";

create table if not exists public.users (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  username text unique not null,
  email text unique not null,
  password_hash text not null,
  role text not null default 'user' check (role in ('user', 'admin', 'moderator')),
  avatar_url text,
  bio text default '',
  theme text default 'dark',
  language text default 'it',
  notifications_enabled boolean default true,
  is_private boolean default false,
  is_banned boolean default false,
  created_at timestamptz default now()
);

create table if not exists public.posts (
  id uuid primary key default uuid_generate_v4(),
  author_id uuid references public.users(id) on delete cascade,
  content text not null,
  tag text default 'Generale',
  likes_count int default 0,
  created_at timestamptz default now()
);

create table if not exists public.comments (
  id uuid primary key default uuid_generate_v4(),
  post_id uuid references public.posts(id) on delete cascade,
  author_id uuid references public.users(id) on delete cascade,
  content text not null,
  created_at timestamptz default now()
);

create table if not exists public.chat_rooms (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  is_group boolean default false,
  created_at timestamptz default now()
);

create table if not exists public.messages (
  id uuid primary key default uuid_generate_v4(),
  room_id uuid references public.chat_rooms(id) on delete cascade,
  sender_id uuid references public.users(id) on delete cascade,
  content text not null,
  created_at timestamptz default now()
);

create table if not exists public.ai_conversations (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.users(id) on delete cascade,
  title text not null,
  prompt text not null,
  response text not null,
  created_at timestamptz default now()
);

create table if not exists public.products (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text not null,
  price numeric(10,2) not null,
  category text not null,
  rating numeric(2,1) default 4.8,
  seller_name text default 'NEXORA Labs',
  image_url text,
  created_at timestamptz default now()
);

create table if not exists public.favorites (
  user_id uuid references public.users(id) on delete cascade,
  product_id uuid references public.products(id) on delete cascade,
  primary key (user_id, product_id)
);

-- Seed iniziale marketplace
insert into public.products (title, description, price, category, rating, seller_name) values
  ('NEXORA UI Kit Pro', 'Set completo di 120+ componenti React glassmorphic e dark mode.', 49.00, 'Design', 4.9, 'NEXORA Labs'),
  ('AI Prompt Masterpack', 'Oltre 300 prompt ottimizzati per coding, marketing e analytics.', 29.00, 'AI', 4.8, 'Elena AI'),
  ('SaaS Starter Template', 'Boilerplate full-stack React + Express + Supabase pronto al deploy.', 79.00, 'Codice', 5.0, 'DevCore')
on conflict do nothing;
