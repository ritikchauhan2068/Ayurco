-- Ayurco Pharma — Initial Supabase PostgreSQL Schema & Row Level Security
-- Run this migration first in the Supabase SQL Editor or via Supabase CLI.

create extension if not exists pgcrypto;

-- 1. Authorized single-admin registry
create table if not exists public.admin_users (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  user_id uuid unique references auth.users(id) on delete set null,
  role text not null default 'admin' check (role = 'admin'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists admin_users_email_lower_idx
  on public.admin_users (lower(email));

-- 2. Categories (preserves exact existing slug keys and metadata)
create table if not exists public.categories (
  id text primary key,
  slug text not null unique,
  name text not null,
  hindi_name text not null default '',
  description text not null default '',
  image_url text not null default '/images/brand/background-scene.webp',
  image_storage_path text,
  moq_summary text not null default 'MOQ: 1 kg+ Bulk',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists categories_sort_order_idx
  on public.categories (sort_order asc, name asc);

-- 3. Subcategories (used by "Others": Pishti, Pak / Avaleha, extensible)
create table if not exists public.subcategories (
  slug text primary key,
  category_slug text not null references public.categories(slug) on update cascade on delete cascade,
  name text not null,
  hindi_name text not null default '',
  description text not null default '',
  image_url text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists subcategories_category_slug_idx
  on public.subcategories (category_slug, sort_order asc);

-- 4. Products (preserves full Ayurco Pharma MOQ & bottle packaging structures)
create table if not exists public.products (
  id text primary key,
  slug text not null unique,
  name text not null,
  category_slug text not null references public.categories(slug) on update cascade on delete restrict,
  category_name text not null,
  subcategory text references public.subcategories(slug) on update cascade on delete set null,
  subcategory_name text,
  description text not null default '',
  image_url text,
  secondary_image_url text,
  image_storage_path text,
  secondary_image_storage_path text,
  pack_size text,
  verified_note text not null default '',
  featured boolean not null default false,
  has_gold boolean not null default false,
  aliases text[] not null default '{}',
  moq_options jsonb not null default '[]'::jsonb,
  moq_label text not null default 'MOQ: 1 kg+ · No Limit',
  bottle_packaging jsonb,
  status text not null default 'published' check (status in ('published', 'draft')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_category_slug_idx
  on public.products (category_slug);

create index if not exists products_subcategory_idx
  on public.products (subcategory) where subcategory is not null;

create index if not exists products_status_idx
  on public.products (status);

create index if not exists products_featured_idx
  on public.products (featured) where featured = true;

create index if not exists products_updated_at_idx
  on public.products (updated_at desc);

create index if not exists products_aliases_gin_idx
  on public.products using gin (aliases);

-- 5. Automatic updated_at trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_admin_users_updated_at on public.admin_users;
create trigger trg_admin_users_updated_at
  before update on public.admin_users
  for each row execute function public.set_updated_at();

drop trigger if exists trg_categories_updated_at on public.categories;
create trigger trg_categories_updated_at
  before update on public.categories
  for each row execute function public.set_updated_at();

drop trigger if exists trg_subcategories_updated_at on public.subcategories;
create trigger trg_subcategories_updated_at
  before update on public.subcategories
  for each row execute function public.set_updated_at();

drop trigger if exists trg_products_updated_at on public.products;
create trigger trg_products_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

-- 6. Single-admin authorization helper (SECURITY DEFINER with locked search_path)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users au
    where au.role = 'admin'
      and auth.uid() is not null
      and (
        au.user_id = auth.uid()
        or (
          coalesce(auth.jwt() ->> 'email', '') <> ''
          and lower(au.email) = lower(auth.jwt() ->> 'email')
        )
      )
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated, service_role;

-- 7. Explicit least-privilege table grants (required alongside RLS on newer Supabase projects)
grant usage on schema public to anon, authenticated, service_role;

-- anon: read-only on public catalog tables (RLS further filters products to published only)
revoke all on public.admin_users from anon;
grant select on public.categories to anon;
grant select on public.subcategories to anon;
grant select on public.products to anon;

-- authenticated: read admin_users (RLS restricts to admin); CRUD on catalog tables (RLS enforces is_admin() for writes/drafts)
grant select on public.admin_users to authenticated;
grant select, insert, update, delete on public.categories to authenticated;
grant select, insert, update, delete on public.subcategories to authenticated;
grant select, insert, update, delete on public.products to authenticated;

-- service_role: full access for CLI migrations/maintenance
grant all on public.admin_users to service_role;
grant all on public.categories to service_role;
grant all on public.subcategories to service_role;
grant all on public.products to service_role;

-- 8. Row Level Security Policies
alter table public.admin_users enable row level security;
alter table public.categories enable row level security;
alter table public.subcategories enable row level security;
alter table public.products enable row level security;

-- admin_users: only authorized admin can read; inserts/deletes managed in SQL Editor or service role
drop policy if exists "admin_users_select_admin_only" on public.admin_users;
create policy "admin_users_select_admin_only"
  on public.admin_users for select
  to authenticated
  using (public.is_admin());

-- categories: public read, admin-only write
drop policy if exists "categories_public_read" on public.categories;
create policy "categories_public_read"
  on public.categories for select
  to anon, authenticated
  using (true);

drop policy if exists "categories_admin_insert" on public.categories;
create policy "categories_admin_insert"
  on public.categories for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "categories_admin_update" on public.categories;
create policy "categories_admin_update"
  on public.categories for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "categories_admin_delete" on public.categories;
create policy "categories_admin_delete"
  on public.categories for delete
  to authenticated
  using (public.is_admin());

-- subcategories: public read, admin-only write
drop policy if exists "subcategories_public_read" on public.subcategories;
create policy "subcategories_public_read"
  on public.subcategories for select
  to anon, authenticated
  using (true);

drop policy if exists "subcategories_admin_insert" on public.subcategories;
create policy "subcategories_admin_insert"
  on public.subcategories for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "subcategories_admin_update" on public.subcategories;
create policy "subcategories_admin_update"
  on public.subcategories for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "subcategories_admin_delete" on public.subcategories;
create policy "subcategories_admin_delete"
  on public.subcategories for delete
  to authenticated
  using (public.is_admin());

-- products: public can read PUBLISHED only; admin can read/write ALL
drop policy if exists "products_public_read_published" on public.products;
create policy "products_public_read_published"
  on public.products for select
  to anon, authenticated
  using (status = 'published' or public.is_admin());

drop policy if exists "products_admin_insert" on public.products;
create policy "products_admin_insert"
  on public.products for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "products_admin_update" on public.products;
create policy "products_admin_update"
  on public.products for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "products_admin_delete" on public.products;
create policy "products_admin_delete"
  on public.products for delete
  to authenticated
  using (public.is_admin());

-- IMPORTANT: After creating your single admin user in Supabase Auth (disable public signups!),
-- run this once in the SQL Editor replacing the email with your admin email:
--
--   insert into public.admin_users (email, user_id, role)
--   select email, id, 'admin'
--   from auth.users
--   where lower(email) = lower('your-admin-email@example.com')
--   on conflict (email) do update set user_id = excluded.user_id;
