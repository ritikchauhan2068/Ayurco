import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { BLOG_ARTICLES } from "../src/data/blog";
import { TESTIMONIALS } from "../src/data/company";
import {
  CATEGORIES,
  OTHERS_SUBCATEGORIES,
  PRODUCTS,
} from "../src/data/products";

const ADMIN_EMAIL = "ritikchauhan2068@gmail.com";

function sqlStr(val: string | null | undefined): string {
  if (val === null || val === undefined) return "NULL";
  return `'${String(val).replace(/'/g, "''")}'`;
}

function sqlBool(val: boolean | undefined): string {
  return val ? "true" : "false";
}

function sqlJson(val: unknown): string {
  if (val === null || val === undefined) return "NULL";
  const serialized = JSON.stringify(val).replace(/'/g, "''");
  return `'${serialized}'::jsonb`;
}

function sqlTextArray(arr: string[] | undefined): string {
  if (!arr || arr.length === 0) return "'{}'::text[]";
  const items = arr.map((s) => `'${String(s).replace(/'/g, "''")}'`).join(", ");
  return `ARRAY[${items}]::text[]`;
}

function deterministicUuid(seed: string): string {
  const hash = crypto.createHash("sha256").update(seed).digest("hex");
  return [
    hash.slice(0, 8),
    hash.slice(8, 12),
    `5${hash.slice(13, 16)}`,
    `a${hash.slice(17, 20)}`,
    hash.slice(20, 32),
  ].join("-");
}

function main() {
  const root = process.cwd();
  const supabaseDir = path.join(root, "supabase");
  const migrationsDir = path.join(supabaseDir, "migrations");
  fs.mkdirSync(supabaseDir, { recursive: true });

  // 1. Catalog seed.sql
  const catalogLines: string[] = [
    "-- ============================================================================",
    "-- Ayurco Pharma — Idempotent Supabase Catalog Seed",
    "-- Auto-generated from src/data/products.ts",
    `-- Categories: ${CATEGORIES.length} | Subcategories: ${OTHERS_SUBCATEGORIES.length} | Products: ${PRODUCTS.length}`,
    "-- Safe to re-run multiple times (uses ON CONFLICT ... DO UPDATE).",
    "-- ============================================================================",
    "",
    "BEGIN;",
    "",
    "-- 1. Categories",
  ];

  CATEGORIES.forEach((cat, idx) => {
    catalogLines.push(
      `INSERT INTO public.categories (id, slug, name, hindi_name, description, image_url, image_storage_path, moq_summary, sort_order) VALUES (${sqlStr(cat.slug)}, ${sqlStr(cat.slug)}, ${sqlStr(cat.name)}, ${sqlStr(cat.hindiName)}, ${sqlStr(cat.description)}, ${sqlStr(cat.image)}, NULL, ${sqlStr(cat.moqSummary)}, ${idx + 1}) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, hindi_name = EXCLUDED.hindi_name, description = EXCLUDED.description, image_url = EXCLUDED.image_url, moq_summary = EXCLUDED.moq_summary, sort_order = EXCLUDED.sort_order, updated_at = timezone('utc', now());`
    );
  });

  catalogLines.push("", "-- 2. Subcategories");
  OTHERS_SUBCATEGORIES.forEach((sub, idx) => {
    catalogLines.push(
      `INSERT INTO public.subcategories (slug, category_slug, name, hindi_name, description, image_url, sort_order) VALUES (${sqlStr(sub.slug)}, 'others', ${sqlStr(sub.name)}, ${sqlStr(sub.hindiName)}, ${sqlStr(sub.description)}, ${sqlStr(sub.image ?? null)}, ${idx + 1}) ON CONFLICT (slug) DO UPDATE SET category_slug = EXCLUDED.category_slug, name = EXCLUDED.name, hindi_name = EXCLUDED.hindi_name, description = EXCLUDED.description, image_url = EXCLUDED.image_url, sort_order = EXCLUDED.sort_order;`
    );
  });

  catalogLines.push("", "-- 3. Products");
  PRODUCTS.forEach((p) => {
    catalogLines.push(
      `INSERT INTO public.products (id, slug, name, category_slug, category_name, subcategory, subcategory_name, description, image_url, secondary_image_url, image_storage_path, secondary_image_storage_path, pack_size, verified_note, featured, has_gold, aliases, moq_options, moq_label, bottle_packaging, status) VALUES (${sqlStr(p.id)}, ${sqlStr(p.slug ?? p.id)}, ${sqlStr(p.name)}, ${sqlStr(p.category)}, ${sqlStr(p.categoryName)}, ${sqlStr(p.subcategory ?? null)}, ${sqlStr(p.subcategoryName ?? null)}, ${sqlStr(p.description ?? "")}, ${sqlStr(p.image ?? null)}, ${sqlStr(p.secondaryImage ?? null)}, NULL, NULL, ${sqlStr(p.packSize ?? null)}, ${sqlStr(p.verifiedNote)}, ${sqlBool(p.featured)}, ${sqlBool(p.hasGold)}, ${sqlTextArray(p.aliases)}, ${sqlJson(p.moqOptions)}, ${sqlStr(p.moqLabel)}, ${sqlJson(p.bottlePackaging && p.bottlePackaging.length > 0 ? p.bottlePackaging : null)}, 'published') ON CONFLICT (id) DO UPDATE SET slug = EXCLUDED.slug, name = EXCLUDED.name, category_slug = EXCLUDED.category_slug, category_name = EXCLUDED.category_name, subcategory = EXCLUDED.subcategory, subcategory_name = EXCLUDED.subcategory_name, description = EXCLUDED.description, image_url = EXCLUDED.image_url, secondary_image_url = EXCLUDED.secondary_image_url, pack_size = EXCLUDED.pack_size, verified_note = EXCLUDED.verified_note, featured = EXCLUDED.featured, has_gold = EXCLUDED.has_gold, aliases = EXCLUDED.aliases, moq_options = EXCLUDED.moq_options, moq_label = EXCLUDED.moq_label, bottle_packaging = EXCLUDED.bottle_packaging, updated_at = timezone('utc', now());`
    );
  });

  catalogLines.push("", "COMMIT;", "");
  const seedSql = catalogLines.join("\n");
  fs.writeFileSync(path.join(supabaseDir, "seed.sql"), seedSql, "utf8");

  // 2. Reviews & Blogs seed_reviews_and_blogs.sql
  const contentLines: string[] = [
    "-- ============================================================================",
    "-- Ayurco Pharma — Idempotent Supabase Reviews & Blogs Seed",
    "-- Auto-generated from src/data/company.ts and src/data/blog.ts",
    `-- Reviews: ${TESTIMONIALS.length} | Blogs: ${BLOG_ARTICLES.length}`,
    "-- Safe to re-run multiple times (deterministic UUIDs + ON CONFLICT DO UPDATE).",
    "-- ============================================================================",
    "",
    "BEGIN;",
    "",
    "-- 1. Reviews (Testimonials)",
  ];

  TESTIMONIALS.forEach((review, idx) => {
    const id = deterministicUuid(`ayurco-review:${idx + 1}:${review.author}`);
    contentLines.push(
      `INSERT INTO public.reviews (id, author, label, quote, product_mentioned, rating, sort_order, status) VALUES (${sqlStr(id)}::uuid, ${sqlStr(review.author)}, ${sqlStr(review.label)}, ${sqlStr(review.quote)}, ${sqlStr(review.productMentioned ?? null)}, ${review.rating ?? 5}, ${idx + 1}, 'published') ON CONFLICT (id) DO UPDATE SET author = EXCLUDED.author, label = EXCLUDED.label, quote = EXCLUDED.quote, product_mentioned = EXCLUDED.product_mentioned, rating = EXCLUDED.rating, sort_order = EXCLUDED.sort_order, updated_at = timezone('utc', now());`
    );
  });

  contentLines.push("", "-- 2. Blog Articles");
  BLOG_ARTICLES.forEach((article, idx) => {
    contentLines.push(
      `INSERT INTO public.blogs (slug, title, subtitle, category, published_date, read_time, author, cover_image, cover_image_storage_path, cover_alt, summary, key_takeaways, sections, comparison_table, related_category_slug, related_product_name, sort_order, status) VALUES (${sqlStr(article.slug)}, ${sqlStr(article.title)}, ${sqlStr(article.subtitle)}, ${sqlStr(article.category)}, ${sqlStr(article.publishedDate)}, ${sqlStr(article.readTime)}, ${sqlStr(article.author)}, ${sqlStr(article.coverImage)}, NULL, ${sqlStr(article.coverAlt)}, ${sqlStr(article.summary)}, ${sqlTextArray(article.keyTakeaways)}, ${sqlJson(article.sections)}, ${sqlJson(article.comparisonTable ?? null)}, ${sqlStr(article.relatedCategorySlug ?? null)}, ${sqlStr(article.relatedProductName ?? null)}, ${idx + 1}, 'published') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, subtitle = EXCLUDED.subtitle, category = EXCLUDED.category, published_date = EXCLUDED.published_date, read_time = EXCLUDED.read_time, author = EXCLUDED.author, cover_image = EXCLUDED.cover_image, cover_alt = EXCLUDED.cover_alt, summary = EXCLUDED.summary, key_takeaways = EXCLUDED.key_takeaways, sections = EXCLUDED.sections, comparison_table = EXCLUDED.comparison_table, related_category_slug = EXCLUDED.related_category_slug, related_product_name = EXCLUDED.related_product_name, sort_order = EXCLUDED.sort_order, updated_at = timezone('utc', now());`
    );
  });

  contentLines.push("", "COMMIT;", "");
  const reviewsAndBlogsSeedSql = contentLines.join("\n");
  fs.writeFileSync(
    path.join(supabaseDir, "seed_reviews_and_blogs.sql"),
    reviewsAndBlogsSeedSql,
    "utf8"
  );

  // 3. One-step upgrade SQL for existing projects (fixes 001 GRANTs + creates 003 + seeds reviews & blogs)
  const migration001 = fs.readFileSync(
    path.join(migrationsDir, "001_initial_schema.sql"),
    "utf8"
  );
  const migration002 = fs.readFileSync(
    path.join(migrationsDir, "002_storage_and_rls.sql"),
    "utf8"
  );
  const migration003 = fs.readFileSync(
    path.join(migrationsDir, "003_reviews_and_blogs.sql"),
    "utf8"
  );
  const migration004 = fs.readFileSync(
    path.join(migrationsDir, "004_seo_fields.sql"),
    "utf8"
  );

  const grantsFixSql = [
    "-- ============================================================================",
    "-- Ayurco Pharma — One-Step Upgrade: Grants Fix + Reviews & Blogs + Seed",
    "-- Safe to run on your existing Supabase project that already ran setup_all.sql.",
    "-- ============================================================================",
    "",
    "-- Ensure least-privilege grants are applied on existing catalog & admin tables",
    "grant usage on schema public to anon, authenticated, service_role;",
    "revoke all on public.admin_users from anon;",
    "grant select on public.categories to anon;",
    "grant select on public.subcategories to anon;",
    "grant select on public.products to anon;",
    "grant select on public.admin_users to authenticated;",
    "grant select, insert, update, delete on public.categories to authenticated;",
    "grant select, insert, update, delete on public.subcategories to authenticated;",
    "grant select, insert, update, delete on public.products to authenticated;",
    "grant all on public.admin_users to service_role;",
    "grant all on public.categories to service_role;",
    "grant all on public.subcategories to service_role;",
    "grant all on public.products to service_role;",
    "",
    migration003.trim(),
    "",
    migration004.trim(),
    "",
    reviewsAndBlogsSeedSql.trim(),
    "",
  ].join("\n");

  fs.writeFileSync(
    path.join(supabaseDir, "setup_reviews_and_blogs.sql"),
    grantsFixSql,
    "utf8"
  );

  // 4. Fresh-install combined setup_all.sql
  const adminInsertSql = [
    "-- Register single authorized admin account",
    "insert into public.admin_users (email, user_id, role)",
    "select email, id, 'admin'",
    "from auth.users",
    `where lower(email) = lower(${sqlStr(ADMIN_EMAIL)})`,
    "on conflict (email) do update set user_id = excluded.user_id;",
  ].join("\n");

  const setupAllSql = [
    "-- ============================================================================",
    "-- Ayurco Pharma — Complete Fresh Supabase Setup (001 + 002 + 003 + 004 + Admin + Seeds)",
    "-- ============================================================================",
    "",
    migration001.trim(),
    "",
    migration002.trim(),
    "",
    migration003.trim(),
    "",
    migration004.trim(),
    "",
    adminInsertSql,
    "",
    seedSql.trim(),
    "",
    reviewsAndBlogsSeedSql.trim(),
    "",
  ].join("\n");

  fs.writeFileSync(
    path.join(supabaseDir, "setup_all.sql"),
    setupAllSql,
    "utf8"
  );

  console.log(
    `Generated seed SQL: ${CATEGORIES.length} categories, ${OTHERS_SUBCATEGORIES.length} subcategories, ${PRODUCTS.length} products, ${TESTIMONIALS.length} reviews, ${BLOG_ARTICLES.length} blog articles.`
  );
  console.log(
    "Updated supabase/seed.sql, supabase/seed_reviews_and_blogs.sql, supabase/setup_reviews_and_blogs.sql, and supabase/setup_all.sql."
  );
}

main();
