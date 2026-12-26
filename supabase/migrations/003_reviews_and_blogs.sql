-- Ayurco Pharma — Reviews (Testimonials) & Blogs Schema + Least-Privilege RLS
-- Safe to run on an existing project that already ran 001_initial_schema.sql.

-- 1. Reviews (Customer Testimonials)
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  author text not null,
  label text not null default '',
  quote text not null,
  product_mentioned text,
  rating integer not null default 5 check (rating >= 1 and rating <= 5),
  sort_order integer not null default 0,
  status text not null default 'published' check (status in ('published', 'draft')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists reviews_status_sort_idx
  on public.reviews (status, sort_order asc, created_at desc);

-- 2. Blogs (Ayurvedic Journal / Knowledge Hub)
create table if not exists public.blogs (
  slug text primary key,
  title text not null,
  subtitle text not null default '',
  category text not null default 'Rasa Shastra & Formulations',
  published_date text not null default '',
  read_time text not null default '5 min read',
  author text not null default 'Ayurco Editorial Desk',
  cover_image text not null default '/images/brand/background-scene.webp',
  cover_image_storage_path text,
  cover_alt text not null default '',
  summary text not null default '',
  key_takeaways text[] not null default '{}',
  sections jsonb not null default '[]'::jsonb,
  comparison_table jsonb,
  related_category_slug text,
  related_product_name text,
  sort_order integer not null default 0,
  status text not null default 'published' check (status in ('published', 'draft')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists blogs_status_sort_idx
  on public.blogs (status, sort_order asc, updated_at desc);

-- 3. updated_at triggers (reuses public.set_updated_at from 001_initial_schema.sql)
drop trigger if exists trg_reviews_updated_at on public.reviews;
create trigger trg_reviews_updated_at
  before update on public.reviews
  for each row execute function public.set_updated_at();

drop trigger if exists trg_blogs_updated_at on public.blogs;
create trigger trg_blogs_updated_at
  before update on public.blogs
  for each row execute function public.set_updated_at();

-- 4. Least-privilege grants
grant select on public.reviews to anon;
grant select on public.blogs to anon;

grant select, insert, update, delete on public.reviews to authenticated;
grant select, insert, update, delete on public.blogs to authenticated;

grant all on public.reviews to service_role;
grant all on public.blogs to service_role;

-- 5. Row Level Security Policies
alter table public.reviews enable row level security;
alter table public.blogs enable row level security;

-- reviews: public reads published only; admin manages all
drop policy if exists "reviews_public_read_published" on public.reviews;
create policy "reviews_public_read_published"
  on public.reviews for select
  to anon, authenticated
  using (status = 'published' or public.is_admin());

drop policy if exists "reviews_admin_insert" on public.reviews;
create policy "reviews_admin_insert"
  on public.reviews for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "reviews_admin_update" on public.reviews;
create policy "reviews_admin_update"
  on public.reviews for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "reviews_admin_delete" on public.reviews;
create policy "reviews_admin_delete"
  on public.reviews for delete
  to authenticated
  using (public.is_admin());

-- blogs: public reads published only; admin manages all
drop policy if exists "blogs_public_read_published" on public.blogs;
create policy "blogs_public_read_published"
  on public.blogs for select
  to anon, authenticated
  using (status = 'published' or public.is_admin());

drop policy if exists "blogs_admin_insert" on public.blogs;
create policy "blogs_admin_insert"
  on public.blogs for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "blogs_admin_update" on public.blogs;
create policy "blogs_admin_update"
  on public.blogs for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "blogs_admin_delete" on public.blogs;
create policy "blogs_admin_delete"
  on public.blogs for delete
  to authenticated
  using (public.is_admin());
