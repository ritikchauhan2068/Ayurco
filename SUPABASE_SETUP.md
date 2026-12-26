# Ayurco Pharma — Supabase Admin Dashboard Setup Guide

The Ayurco Pharma website now includes a complete single-admin product management dashboard (`/admin`) backed by **Supabase PostgreSQL**, **Supabase Auth**, and **Supabase Storage**.

> **Safe fallback:** Until your Supabase credentials and seed data are configured, the public storefront automatically serves the existing static catalog from `src/data/products.ts` with zero downtime.

---

## 1. Create a Supabase Project

1. Sign in at [supabase.com](https://supabase.com) and create a new project.
2. Under **Project Settings → API**, copy:
   - **Project URL** (`NEXT_PUBLIC_SUPABASE_URL`)
   - **anon / public key** (`NEXT_PUBLIC_SUPABASE_ANON_KEY`)
   - **service_role key** (`SUPABASE_SERVICE_ROLE_KEY`) — keep this **strictly server-side / CLI only**; never expose it in client code or Git commits.

---

## 2. Run Database & Storage Setup (One-Step Option)

Open **SQL Editor** in your Supabase Dashboard and paste & run **`supabase/setup_all.sql`** — it combines `001_initial_schema.sql`, `002_storage_and_rls.sql`, authorization for `ritikchauhan2068@gmail.com`, and `supabase/seed.sql` (11 categories, 2 subcategories, 91 products) in one idempotent run.

*(Or run the individual files in order: `001_initial_schema.sql`, `002_storage_and_rls.sql`, and `seed.sql`.)*

---

## 3. Configure Single-Administrator Auth

1. In Supabase Dashboard → **Authentication → Providers → Email**, make sure **Email** is enabled.
2. In **Authentication → Sign In / Providers** (or **User Management settings**), **disable public sign-ups** ("Allow new users to sign up" → OFF).
3. In **Authentication → Users**, click **Add user → Create new user** with email `ritikchauhan2068@gmail.com` and a strong password. Check **Auto Confirm User**.
4. *(If you didn't use `supabase/setup_all.sql`)* In **SQL Editor**, authorize that email in `public.admin_users`:

```sql
INSERT INTO public.admin_users (email, user_id, role)
VALUES (
  'ritikchauhan2068@gmail.com',
  (SELECT id FROM auth.users WHERE lower(email) = lower('ritikchauhan2068@gmail.com') LIMIT 1),
  'admin'
)
ON CONFLICT (email) DO UPDATE SET role = 'admin', user_id = coalesce(EXCLUDED.user_id, public.admin_users.user_id);
```

---

## 4. Re-Seeding Products (Optional)

`supabase/setup_all.sql` already seeds all 11 categories, 2 subcategories, and 91 products. If you ever edit `src/data/products.ts` later:

- Run `npm run seed:sql` to regenerate `supabase/seed.sql`, OR
- Run `npm run migrate:supabase` with `SUPABASE_URL`/`NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SECRET_KEY`/`SUPABASE_SERVICE_ROLE_KEY` set locally.

---

## 5. Set Environment Variables (Local & Vercel)

Add these variables to `.env.local` (for local testing) and **Vercel → Project Settings → Environment Variables**:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_SUPABASE_URL=https://pztovudxopdeppjsxvzn.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-publishable-or-anon-key
ADMIN_EMAIL=ritikchauhan2068@gmail.com
```

*(Never add `SUPABASE_SECRET_KEY` or `SUPABASE_SERVICE_ROLE_KEY` to browser code or Vercel client env vars — the running Next.js app does not need it.)*

After adding environment variables on Vercel, trigger a redeploy.

---

## 6. Using the Admin Dashboard

- Sign in at `/admin/login`
- Dashboard overview: `/admin`
- Product table, publish/draft toggle, featured toggle, search & delete: `/admin/products`
- Create a new product with live image upload: `/admin/products/new`
- Edit existing products, MOQ rules, bottle packaging & replace images: `/admin/products/[id]/edit`
- Manage categories & category cover images: `/admin/categories`

Changes immediately call `revalidateTag("catalog")` and revalidate public pages (`/`, `/products`, `/sitemap.xml`) with no redeployment required.

---

## 7. Security Summary

- Every `/admin/*` route and `/api/admin/*` endpoint verifies the Supabase Auth session server-side using `auth.getUser()`, checks the `ADMIN_EMAIL` allowlist, and confirms membership in `public.admin_users`.
- Authenticated admin API routes execute queries using the administrator's SSR session JWT (not a service-role bypass), so PostgreSQL RLS policies remain active on every operation.
- Uploaded images are validated for MIME type, 5 MB max size, and file magic bytes before upload to `product-images`, using unique versioned filenames.
- Non-GET admin API requests enforce same-origin checks to mitigate CSRF.
- Admin pages send `robots: { index: false, follow: false }` metadata.

---

## 8. Rollback

If you ever need to revert to the built-in static catalog immediately, remove `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` from your deployment environment. The storefront will seamlessly serve `src/data/products.ts` again without code changes.
