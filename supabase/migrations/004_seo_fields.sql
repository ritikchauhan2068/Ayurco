-- ============================================================================
-- Ayurco Pharma — Non-Destructive SEO Metadata Migration (004)
-- Adds optional SEO fields to public.products and public.categories.
-- Safe to run on existing databases; preserves all existing records.
-- ============================================================================

alter table public.products
  add column if not exists seo_title text,
  add column if not exists seo_description text,
  add column if not exists image_alt text,
  add column if not exists og_image_url text,
  add column if not exists canonical_url_override text,
  add column if not exists indexable boolean not null default true;

alter table public.categories
  add column if not exists seo_title text,
  add column if not exists seo_description text,
  add column if not exists image_alt text,
  add column if not exists og_image_url text,
  add column if not exists canonical_url_override text,
  add column if not exists indexable boolean not null default true;

create index if not exists products_indexable_status_idx
  on public.products (status, indexable);

create index if not exists categories_indexable_sort_idx
  on public.categories (indexable, sort_order asc);
