# Ayurco Pharma — Production Deployment & Technical SEO Launch Guide

## 1. Recommended Hosting Platform: Vercel
This project uses **Next.js 15 App Router** with Server-Side Rendering (SSR), Incremental Static Regeneration (ISR), server API routes (`/api/admin/*`), Middleware auth guards, and dynamic `/sitemap.xml` & `/robots.txt`.

**Vercel** is the recommended hosting platform because it provides:
- Native Next.js 15 App Router SSR/ISR support with automatic edge caching
- Zero-config HTTPS (SSL/TLS) certificates
- Automatic permanent (`308`) redirects between `www` and apex domains
- Automatic deployments from your GitHub repository (`ritikchauhan2068/Ayurco`)

---

## 2. Essential Launch Tasks (Do Today)

### A. Run the Non-Destructive Supabase SQL Migration
Open your **Supabase SQL Editor** and run:
- **`supabase/migrations/004_seo_fields.sql`** (adds optional SEO columns to `products` and `categories` without altering or deleting any existing records).
- If you haven't yet run the Reviews & Blogs + Grants upgrade, run **`supabase/setup_reviews_and_blogs.sql`** once — it now includes `004_seo_fields.sql` as well.

### B. Rotate Your Secret Key (If Previously Shared)
Go to **Supabase → Project Settings → API Keys** and rotate any secret/service-role key pasted in chat earlier. Never put `SUPABASE_SECRET_KEY` or `SUPABASE_SERVICE_ROLE_KEY` in client code or `NEXT_PUBLIC_*` variables.

### C. Deploy to Vercel
1. Push your latest code to GitHub (`https://github.com/ritikchauhan2068/Ayurco`).
2. Sign in to **Vercel** → **Add New → Project** → import `ritikchauhan2068/Ayurco`.
3. Keep the detected **Next.js** framework preset (`npm run build`).
4. Add these **Environment Variables** in Vercel (**Settings → Environment Variables**):
   - `NEXT_PUBLIC_SITE_URL` = `https://YOUR_PRODUCTION_DOMAIN` (no trailing slash, e.g. `https://ayurcopharma.com`)
   - `NEXT_PUBLIC_SUPABASE_URL` = your Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your Supabase publishable/anon key
   - `ADMIN_EMAIL` = `ritikchauhan2068@gmail.com`
   - `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` = *(optional token from Google Search Console HTML tag method)*
   - `NEXT_PUBLIC_GA_ID` = *(optional GA4 ID, e.g. `G-XXXXXXXXXX` — leave blank to disable analytics)*
5. Click **Deploy**.

### D. Connect Your Custom Domain & Canonical Hostname
1. Choose **non-www** (`https://yourdomain.com`) as your preferred canonical domain (matching `NEXT_PUBLIC_SITE_URL`).
2. In **Vercel → Settings → Domains**, add both:
   - `yourdomain.com` (Primary)
   - `www.yourdomain.com` → set to **Redirect to Primary (`308 Permanent`)**.
3. At your DNS registrar, add the exact records Vercel displays:
   - `A` record: `@` → `76.76.21.21`
   - `CNAME` record: `www` → `cname.vercel-dns.com`
4. Wait for DNS propagation & HTTPS certificate issuance (usually 5–30 minutes).

### E. Verify Google Search Console
1. Visit **Google Search Console** → **Add Property** → choose **Domain** (recommended) and enter `yourdomain.com`.
2. Copy the `TXT` record Google gives you and add it at your DNS registrar (host `@`). Click **Verify**.
   - *(Alternative if not using DNS: copy the `content="..."` value from Google's HTML meta tag into `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in Vercel and redeploy.)*
3. Once verified, open **Sitemaps** in the left menu and submit: `sitemap.xml` (`https://yourdomain.com/sitemap.xml`).
4. Use **URL Inspection** to inspect and click **Request Indexing** for:
   - `/` (Homepage)
   - `/products/`
   - `/contract-manufacturing/`
   - `/about/`
   - `/contact/`
   - 2–3 top `/categories/[slug]/` and `/products/[slug]/` pages.
5. Check **Indexing → Pages** weekly over the next 2–4 weeks for any crawl or redirect issues.

---

## 3. Future SEO Improvements (Post-Launch)
- Fill custom **SEO Title**, **Meta Description**, and **Primary Image Alt Text** in `/admin/products` and `/admin/categories` for your top 20 commercial formulations.
- Publish genuine technical guides through `/admin/blogs` targeting common wholesale and classical Ayurvedic buyer questions.
- Claim and verify your **Google Business Profile** using the exact Hathras address (`Nagla Sardar, Kachaura, Hathras, Uttar Pradesh - 204211`) and phone (`+91 8433494225`).
- Monitor real Search Console queries and update product descriptions with verified details buyers actually search for.
