-- ============================================================================
-- Ayurco Pharma — One-Step Upgrade: Grants Fix + Reviews & Blogs + Seed
-- Safe to run on your existing Supabase project that already ran setup_all.sql.
-- ============================================================================

-- Ensure least-privilege grants are applied on existing catalog & admin tables
grant usage on schema public to anon, authenticated, service_role;
revoke all on public.admin_users from anon;
grant select on public.categories to anon;
grant select on public.subcategories to anon;
grant select on public.products to anon;
grant select on public.admin_users to authenticated;
grant select, insert, update, delete on public.categories to authenticated;
grant select, insert, update, delete on public.subcategories to authenticated;
grant select, insert, update, delete on public.products to authenticated;
grant all on public.admin_users to service_role;
grant all on public.categories to service_role;
grant all on public.subcategories to service_role;
grant all on public.products to service_role;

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

-- ============================================================================
-- Ayurco Pharma — Idempotent Supabase Reviews & Blogs Seed
-- Auto-generated from src/data/company.ts and src/data/blog.ts
-- Reviews: 4 | Blogs: 10
-- Safe to re-run multiple times (deterministic UUIDs + ON CONFLICT DO UPDATE).
-- ============================================================================

BEGIN;

-- 1. Reviews (Testimonials)
INSERT INTO public.reviews (id, author, label, quote, product_mentioned, rating, sort_order, status) VALUES ('b872b8c2-1843-5fd9-a82d-cda89a51321e'::uuid, 'Dr. Suresh Patel', 'Medical Director · Ayurvedic Hospital Chain', 'We started with 1 kg trial lots of Guggul and Churna and scaled smoothly to 250 kg+ monthly reorders. Purity and dispatch consistency remain unmatched.', NULL, 5, 1, 'published') ON CONFLICT (id) DO UPDATE SET author = EXCLUDED.author, label = EXCLUDED.label, quote = EXCLUDED.quote, product_mentioned = EXCLUDED.product_mentioned, rating = EXCLUDED.rating, sort_order = EXCLUDED.sort_order, updated_at = timezone('utc', now());
INSERT INTO public.reviews (id, author, label, quote, product_mentioned, rating, sort_order, status) VALUES ('698f65a6-0c08-5ed6-a6c4-e39c475f5aa4'::uuid, 'Rajesh Sharma', 'Procurement Head · Regional Ayurvedic Wholesale', 'Their bulk Triphala Churna and Arogyavardhini Vati arrive in moisture-sealed packs with consistent texture across every 50 kg commercial drum.', 'Triphala Churna', 5, 2, 'published') ON CONFLICT (id) DO UPDATE SET author = EXCLUDED.author, label = EXCLUDED.label, quote = EXCLUDED.quote, product_mentioned = EXCLUDED.product_mentioned, rating = EXCLUDED.rating, sort_order = EXCLUDED.sort_order, updated_at = timezone('utc', now());
INSERT INTO public.reviews (id, author, label, quote, product_mentioned, rating, sort_order, status) VALUES ('3ad7cbc6-aa04-5c42-a48d-fdf44e6d091b'::uuid, 'Ananya Verma', 'Co-Founder · Wellness Brand Partner', 'As a D2C Ayurveda startup, having a 1 kg MOQ with zero upper limit let us test six formulations quickly before scaling national inventory.', NULL, 5, 3, 'published') ON CONFLICT (id) DO UPDATE SET author = EXCLUDED.author, label = EXCLUDED.label, quote = EXCLUDED.quote, product_mentioned = EXCLUDED.product_mentioned, rating = EXCLUDED.rating, sort_order = EXCLUDED.sort_order, updated_at = timezone('utc', now());
INSERT INTO public.reviews (id, author, label, quote, product_mentioned, rating, sort_order, status) VALUES ('acae084d-58ca-590e-a90d-b5f95be66aef'::uuid, 'Vaidya Mahendra Joshi', 'Chief Vaidya · Classical Dispensary & Pharmacy', 'From Abhrak Bhasma to Swarna-yukta Rasraj Ras, our clinic dispensary relies exclusively on Ayurco Pharma for authentic Vaidya-supervised batches.', NULL, 5, 4, 'published') ON CONFLICT (id) DO UPDATE SET author = EXCLUDED.author, label = EXCLUDED.label, quote = EXCLUDED.quote, product_mentioned = EXCLUDED.product_mentioned, rating = EXCLUDED.rating, sort_order = EXCLUDED.sort_order, updated_at = timezone('utc', now());

-- 2. Blog Articles
INSERT INTO public.blogs (slug, title, subtitle, category, published_date, read_time, author, cover_image, cover_image_storage_path, cover_alt, summary, key_takeaways, sections, comparison_table, related_category_slug, related_product_name, sort_order, status) VALUES ('what-is-ras-rasayan-kajjali-processing-classical-ayurveda', 'What Is Ras Rasayan? Mercury-Sulphur Kajjali Processing in Classical Ayurveda', 'Understanding purified Parada-Gandhak Kajjali, classical Shodhana discipline, and quality expectations for Ras Rasayan formulations.', 'Rasa Shastra & Formulations', 'December 2026', '6 min read', 'Ayurco Editorial · Rasa Shastra Desk', '/images/products/swarnyukt-rasraj-ras.webp', NULL, 'Ayurco Pharma Swarna Yukta Rasraj Ras classical formulation', 'Ras Rasayan occupies the pinnacle of classical Shastrokt Ayurveda. Built upon thoroughly purified Kajjali, these herbo-mineral formulations require strict Shodhana protocols, controlled trituration, and disciplined Vaidya oversight.', ARRAY['Ras Rasayan preparations rely on Kajjali — an ultra-fine jet-black compound formed by grinding purified Parada and purified Gandhak without metallic shine.', 'Every raw mineral and metal must pass classical Shodhana before entering Bhavana herbal-juice trituration.', 'Bulk buyers and clinics should source Ras Rasayan lines exclusively from traditional manufacturers with verifiable batch discipline.']::text[], '[{"heading":"Why Kajjali Is the Foundation of Classical Ras Rasayan","paragraphs":["In classical Ayurvedic pharmacology (Rasa Shastra), Ras Rasayan formulations differ sharply from pure herbal tablets or Churna powders. Rather than delivering bulky herbal fiber alone, Ras Rasayan medicines combine botanical decoctions with purified mineral-herb complexes.","The central binding matrix is Kajjali — prepared by prolonged trituration (Mardana) of Shuddha Parada and Shuddha Gandhak inside a stone Kharal until the mixture turns uniformly lusterless matte black, with zero visible metallic particles remaining under sunlight (Nishchandratva)."]},{"heading":"Key Verification Markers When Sourcing Ras Rasayan Formulations","paragraphs":["Formulations such as Anand Bhairav Ras, Ekangveer Ras, Lakshmivilas Ras, Sutshekhar Ras, and Swarna-enriched Rasraj Ras or Vasant Kusumakar Ras require exact ingredient ratios and unhurried herbal Bhavana drying.","Institutional pharmacies and brand partners evaluate physical tablet uniformity, absence of sulfur grit, authentic herbal-juice aroma, and clear batch logging back to raw Shodhana stages."],"highlightNote":"Ayurco Pharma prepares classical Ras Rasayan and Swarna Yukta Yog formulations in Hathras under experienced Vaidya supervision since 1995."}]'::jsonb, NULL, 'others', 'Ras Rasayan & Swarna Yog', 1, 'published') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, subtitle = EXCLUDED.subtitle, category = EXCLUDED.category, published_date = EXCLUDED.published_date, read_time = EXCLUDED.read_time, author = EXCLUDED.author, cover_image = EXCLUDED.cover_image, cover_alt = EXCLUDED.cover_alt, summary = EXCLUDED.summary, key_takeaways = EXCLUDED.key_takeaways, sections = EXCLUDED.sections, comparison_table = EXCLUDED.comparison_table, related_category_slug = EXCLUDED.related_category_slug, related_product_name = EXCLUDED.related_product_name, sort_order = EXCLUDED.sort_order, updated_at = timezone('utc', now());
INSERT INTO public.blogs (slug, title, subtitle, category, published_date, read_time, author, cover_image, cover_image_storage_path, cover_alt, summary, key_takeaways, sections, comparison_table, related_category_slug, related_product_name, sort_order, status) VALUES ('what-is-parpati-classical-thin-flake-rasashastra-process', 'What Is Parpati? Classical Thin-Flake Rasashastra Craft vs Bhasma & Pishti', 'How melted Kajjali-mineral mixtures are pressed into brittle sheet-like Parpati Kalpas, and how they differ from Bhasma and Pishti preparations.', 'Rasa Shastra & Formulations', 'November 2026', '6 min read', 'Ayurco Editorial · Rasa Shastra Desk', '/images/categories/parpati.webp', NULL, 'Classical Ayurvedic Parpati flake preparation', 'Parpati Kalpas — including Panchamrit Parpati, Bol Parpati, Swet Parpati, Tamra Parpati, and Ras Parpati — are delicate thin-flake Rasashastra formulations formed through controlled melting and rapid leaf-press cooling.', ARRAY['Parpati gets its name from its crisp, thin, papad-like flaky sheets produced during cooling.', 'Controlled flame timing prevents burning sulfur while achieving cohesive molten fusion.', 'Unlike slow-calcined Bhasmas or heat-free Pishtis, Parpati requires split-second pouring and pressing mastery.']::text[], '[{"heading":"Inside the Classical Parpati Preparation Sequence","paragraphs":["To prepare authentic Ras Parpati or Panchamrit Parpati, purified Kajjali (and companion mineral Bhasmas where prescribed) is heated steadily in a ghee-smeared iron vessel over mild heat until it reaches a smooth molten consistency.","The molten mass is immediately poured onto a clean banana leaf spread over a fresh cooling bed and pressed evenly with another wrapped pad, snapping upon cooling into crisp, dark metallic-free flakes ready for fine powdering."]},{"heading":"Packaging & Moisture Protection for Parpati Stock","paragraphs":["Because Parpati formulations absorb ambient humidity easily once milled, light-resistant glass containers or airtight barrier jars are essential to keep clinic and bulk inventory crisp and free-flowing."],"highlightNote":"Explore Ayurco Pharma''s complete 5-product Parpati portfolio including Panchamrit Parpati, Swet Parpati, and Tamra Parpati."}]'::jsonb, '{"title":"Parpati vs Bhasma vs Pishti: Manufacturing Comparison","colALabel":"Parpati Kalpa","colBLabel":"Bhasma","colCLabel":"Pishti","rows":[{"parameter":"Primary Method","optionA":"Gentle melting & rapid cooling/pressing into thin flakes","optionB":"Repeated Bhavana wet-grinding & high-heat Puta calcination","optionC":"Heat-free wet trituration in rose water or herbal Swarasa"},{"parameter":"Thermal Profile","optionA":"Low-heat controlled Mridu Agni fusion","optionB":"Intense sealed furnace cycles (Sharava Samputa Puta)","optionC":"Ambient temperature · zero fire applied"},{"parameter":"Physical Form","optionA":"Crisp dark flakes milled cleanly before bottling","optionB":"Micro-fine floating calcined ash (Varitara)","optionC":"Ultra-soft cooling paste dried into fine powder"},{"parameter":"Classical Examples","optionA":"Panchamrit Parpati, Bol Parpati, Ras Parpati","optionB":"Abhrak Bhasma, Loh Bhasma, Swarna Makshik Bhasma","optionC":"Praval Pishti, Mukta Pishti, Jaharmohra Pishti"}]}'::jsonb, 'parpati', 'All 5 Parpati Formulations', 2, 'published') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, subtitle = EXCLUDED.subtitle, category = EXCLUDED.category, published_date = EXCLUDED.published_date, read_time = EXCLUDED.read_time, author = EXCLUDED.author, cover_image = EXCLUDED.cover_image, cover_alt = EXCLUDED.cover_alt, summary = EXCLUDED.summary, key_takeaways = EXCLUDED.key_takeaways, sections = EXCLUDED.sections, comparison_table = EXCLUDED.comparison_table, related_category_slug = EXCLUDED.related_category_slug, related_product_name = EXCLUDED.related_product_name, sort_order = EXCLUDED.sort_order, updated_at = timezone('utc', now());
INSERT INTO public.blogs (slug, title, subtitle, category, published_date, read_time, author, cover_image, cover_image_storage_path, cover_alt, summary, key_takeaways, sections, comparison_table, related_category_slug, related_product_name, sort_order, status) VALUES ('panchaskar-vs-avipattikar-churna-classical-comparison', 'Panchaskar vs Avipattikar Churna: Choosing the Right Classical Formula for Your Brand', 'Head-to-head B2B formulation guide comparing botanical composition, taste profile, sieve mesh fineness, hygroscopic packing, and wholesale demand.', 'Formulation Comparisons', 'December 2026', '5 min read', 'Ayurco Editorial · Classical Formulations Desk', '/images/categories/churna.webp', NULL, 'Classical Ayurvedic Churna herbal powder preparation', 'Both Panchaskar Churna and Avipattikar Churna are flagship digestive Churnas across Ayurvedic dispensaries and wellness labels — yet each serves distinct classical digestive roles and packaging needs.', ARRAY['Panchaskar Churna focuses on Swarnapatri (Senna), Haritaki, Saunf, Shunti, and Saindhav Lavana.', 'Avipattikar Churna combines Trikatu, Triphala, Lavanga, Trivrit, Vida Lavana, and cooling Sharkara.', 'Both demand uniform 80-mesh dry sieving and moisture-locked closures to preserve potency.']::text[], '[{"heading":"Why Brands Carry Both SKUs Side by Side","paragraphs":["Rather than cannibalizing sales, Panchaskar Churna and Avipattikar Churna solve distinct everyday buyer queries. Retail digestive lines frequently anchor evening motility with Panchaskar Churna while positioning Avipattikar Churna for soothing post-meal comfort."]},{"heading":"Controlling Clumping During Commercial Packing","paragraphs":["Because Avipattikar Churna blends crystalline Sharkara with salts and aromatic clove buds, low-humidity packing rooms and induction-sealed caps prevent moisture caking during summer and monsoon shipping."],"highlightNote":"Available for wholesale trade supply and private-label jars from Ayurco Pharma''s Hathras facility."}]'::jsonb, '{"title":"Panchaskar Churna vs Avipattikar Churna Breakdown","colALabel":"Panchaskar Churna","colBLabel":"Avipattikar Churna","rows":[{"parameter":"Primary Classical Focus","optionA":"Evening bowel motility & Vata downward alignment","optionB":"Post-meal comfort, Pitta acidity balance & digestion"},{"parameter":"Core Botanical Matrix","optionA":"Swarnapatri, Haritaki, Mishreya (Saunf), Shunti, Saindhav","optionB":"Trikatu, Triphala, Musta, Lavanga, Trivrit, Vida Lavana, Sharkara"},{"parameter":"Sensory & Color Profile","optionA":"Warm olive-brown powder; saline-herbal aroma","optionB":"Light tan spice blend with clove & cardamom notes"},{"parameter":"Packaging Priority","optionA":"Tamper-sealed HDPE jars (60g / 100g / 500g)","optionB":"High moisture-barrier jars with induction seal for Sharkara stability"}]}'::jsonb, 'churna', 'Classical Churnas (11 Formulas)', 3, 'published') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, subtitle = EXCLUDED.subtitle, category = EXCLUDED.category, published_date = EXCLUDED.published_date, read_time = EXCLUDED.read_time, author = EXCLUDED.author, cover_image = EXCLUDED.cover_image, cover_alt = EXCLUDED.cover_alt, summary = EXCLUDED.summary, key_takeaways = EXCLUDED.key_takeaways, sections = EXCLUDED.sections, comparison_table = EXCLUDED.comparison_table, related_category_slug = EXCLUDED.related_category_slug, related_product_name = EXCLUDED.related_product_name, sort_order = EXCLUDED.sort_order, updated_at = timezone('utc', now());
INSERT INTO public.blogs (slug, title, subtitle, category, published_date, read_time, author, cover_image, cover_image_storage_path, cover_alt, summary, key_takeaways, sections, comparison_table, related_category_slug, related_product_name, sort_order, status) VALUES ('yograj-vs-mahayograj-guggul-formulation-guide', 'Yograj Guggul vs Mahayograj Guggul: Choosing the Right Classical Formula', 'Compare herbal vs Bhasma-enriched composition, Vaidya positioning, manufacturing stages, and private-label demand.', 'Formulation Comparisons', 'November 2026', '4 min read', 'Ayurco Editorial · Classical Formulations Desk', '/images/products/yograj-guggul.webp', NULL, 'Ayurco Pharma Yograj Guggul classical bottle', 'Yograj Guggul and Mahayograj Guggul share an iconic poly-herbal Guggulu base — yet adding classical Bhasmas and Ras Sindur transforms Mahayograj Guggul into a specialized practitioner-grade formulation.', ARRAY['Yograj Guggul is primarily poly-herbal + purified Guggulu resin + Mandur/spices.', 'Mahayograj Guggul layers Vanga, Raupya, Naga, Loh, Abhrak, and Mandur Bhasma alongside Ras Sindur.', 'Retail wellness labels often launch with Yograj Guggul, while clinic brands stock both.']::text[], '[{"heading":"Positioning Joint & Musculoskeletal SKUs Clearly","paragraphs":["Across our 7 classical Guggul offerings — including Yograj Guggul, Mahayograj Guggul, Trayodashang Guggul, Triphala Guggul, Kaishor Guggul, Kanchanar Guggul, and Gokshuradi Guggul — clear positioning helps practitioners select precise potency matching patient constitution."]}]'::jsonb, '{"title":"Yograj vs Mahayograj Guggul Comparison","colALabel":"Yograj Guggul","colBLabel":"Mahayograj Guggul","rows":[{"parameter":"Formulation Profile","optionA":"Shuddha Guggulu, Triphala, Trikatu, Chitrak & warming carminatives","optionB":"Yograj botanical core + 6 calcined Bhasmas & Ras Sindur"},{"parameter":"Primary Buyer Segment","optionA":"Everyday joint wellness consumers & broad retail distribution","optionB":"Ayurvedic physicians, hospitals & specialized Rasa dispensaries"},{"parameter":"Batch Lead Considerations","optionA":"Fast resin Shodhana, herb blending & Kuttana compression","optionB":"Requires multi-month pre-finished Bhasma & Kupipakva stocks"}]}'::jsonb, 'guggul', 'All 7 Guggul Formulations', 4, 'published') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, subtitle = EXCLUDED.subtitle, category = EXCLUDED.category, published_date = EXCLUDED.published_date, read_time = EXCLUDED.read_time, author = EXCLUDED.author, cover_image = EXCLUDED.cover_image, cover_alt = EXCLUDED.cover_alt, summary = EXCLUDED.summary, key_takeaways = EXCLUDED.key_takeaways, sections = EXCLUDED.sections, comparison_table = EXCLUDED.comparison_table, related_category_slug = EXCLUDED.related_category_slug, related_product_name = EXCLUDED.related_product_name, sort_order = EXCLUDED.sort_order, updated_at = timezone('utc', now());
INSERT INTO public.blogs (slug, title, subtitle, category, published_date, read_time, author, cover_image, cover_image_storage_path, cover_alt, summary, key_takeaways, sections, comparison_table, related_category_slug, related_product_name, sort_order, status) VALUES ('buying-shodhit-dravya-in-bulk-classical-purification', 'Buying Shodhit Dravya in Bulk: Shuddha vs Crude Material Procurement Guide', 'Why authentic Ayurvedic Shodhana using milk, Triphala Kwath, and Dola Yantra separates clinical-grade material from raw powders.', 'Raw Material & Shodhana', 'October 2026', '6 min read', 'Ayurco Editorial · Vaidya Lineage Desk', '/images/brand/background-scene.webp', NULL, 'Traditional Ayurvedic stone mortar and raw botanicals for Shodhana', 'In Shastrokt Ayurveda, raw minerals, gums, and potent botanicals must undergo Shodhana detoxification before entering medicines. Learn what wholesale buyers and private-label brands should verify before purchasing bulk stock.', ARRAY['Shodhana modulates sharp or dense raw traits while infusing gentle herbal properties.', 'Different Dravyas require specific classical media such as cow''s milk, Gomutra, or Triphala decoction.', 'Request documented Shodhana batch logs rather than assuming crude grinding equals purified material.']::text[], '[{"heading":"Why Crude Grinding Never Replaces Shodhana Vidhi","paragraphs":["Many low-cost suppliers skip time-consuming Shodhana boiling and quenching cycles, relying solely on mechanical sieving to remove visible dirt. Under classical texts, however, unpurified resins, sulfur, and mineral ores retain unwanted irritants.","Genuine Shodhana takes patience: heating mica sheets and quenching in herbal decoctions repeatedly, purifying Gandhak in warm milk and ghee, or simmering Guggulu resin suspended in cloth inside Triphala Kwath."]},{"heading":"What B2B Buyers Should Ask Manufacturers","paragraphs":["Confirm whether raw herbs and resins are screened and purified in-house, inspect batch consistency across repeat shipments, and verify gentle aroma and texture rather than harsh synthetic odor."],"highlightNote":"All Shodhana protocols at Ayurco Pharma follow classical textual media under trained Vaidya oversight."}]'::jsonb, NULL, 'bhasma', 'Classical Bhasma & Shodhit Line', 5, 'published') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, subtitle = EXCLUDED.subtitle, category = EXCLUDED.category, published_date = EXCLUDED.published_date, read_time = EXCLUDED.read_time, author = EXCLUDED.author, cover_image = EXCLUDED.cover_image, cover_alt = EXCLUDED.cover_alt, summary = EXCLUDED.summary, key_takeaways = EXCLUDED.key_takeaways, sections = EXCLUDED.sections, comparison_table = EXCLUDED.comparison_table, related_category_slug = EXCLUDED.related_category_slug, related_product_name = EXCLUDED.related_product_name, sort_order = EXCLUDED.sort_order, updated_at = timezone('utc', now());
INSERT INTO public.blogs (slug, title, subtitle, category, published_date, read_time, author, cover_image, cover_image_storage_path, cover_alt, summary, key_takeaways, sections, comparison_table, related_category_slug, related_product_name, sort_order, status) VALUES ('what-is-guggulu-raw-resin-to-purified-vati', 'What Is Guggulu? From Raw Commiphora Mukul Resin to Purified Tablet', 'Tracing oleo-gum resin grading, Triphala Kwath purification, warm ghee Kuttana pounding, and moisture-barrier bottling.', 'Raw Material & Shodhana', 'September 2026', '5 min read', 'Ayurco Editorial · Botanical Studies', '/images/categories/guggul.webp', NULL, 'Classical Guggul resin formulation jars and raw herbs', 'Commiphora mukul resin drives Ayurveda''s revered Guggulu Kalpas. Discover how sorting, hot herbal decoction purification, and Kuttana blending deliver smooth, potent Vatis.', ARRAY['Wild-harvested Guggulu requires manual debarking and filtration via Dola Yantra decoctions.', 'Traditional Kuttana pounding with small ghee quantities keeps Guggulu tablets smooth and cohesive.', 'Airtight induction sealing protects resinous Vatis from hardening or clumping across climates.']::text[], '[{"heading":"Grading Raw Exudate Before Processing","paragraphs":["Authentic Guggulu exudate feels slightly pliable and yields a rich balsamic scent when warmed. Sorting out foreign bark and mineral dust prior to Triphala Kwath boiling prevents gritty residue in finished tablets."]},{"heading":"Balancing Hardness and Disintegration Time","paragraphs":["Resin tablets compressed poorly either crumble in transit or turn stone-hard inside the jar. Proper moisture conditioning during granulation ensures reliable tablet integrity and digestive breakdown."]}]'::jsonb, NULL, 'guggul', 'Guggul Formulations', 6, 'published') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, subtitle = EXCLUDED.subtitle, category = EXCLUDED.category, published_date = EXCLUDED.published_date, read_time = EXCLUDED.read_time, author = EXCLUDED.author, cover_image = EXCLUDED.cover_image, cover_alt = EXCLUDED.cover_alt, summary = EXCLUDED.summary, key_takeaways = EXCLUDED.key_takeaways, sections = EXCLUDED.sections, comparison_table = EXCLUDED.comparison_table, related_category_slug = EXCLUDED.related_category_slug, related_product_name = EXCLUDED.related_product_name, sort_order = EXCLUDED.sort_order, updated_at = timezone('utc', now());
INSERT INTO public.blogs (slug, title, subtitle, category, published_date, read_time, author, cover_image, cover_image_storage_path, cover_alt, summary, key_takeaways, sections, comparison_table, related_category_slug, related_product_name, sort_order, status) VALUES ('buying-bulk-loh-bhasma-and-mineral-formulations', 'Buying Bulk Loh Bhasma & Mineral Tablets: Puta, Pariksha & Batch Specs', 'Essential buyer checklist covering Rekhapurnatva, Varitara water flotation, Nishchandratva luster checks, and amber glass protection.', 'Quality & Bulk Buying', 'August 2026', '6 min read', 'Ayurco Editorial · Quality Desk', '/images/categories/bhasma.webp', NULL, 'Classical Ayurvedic Bhasma preparation in brass vessel', 'Calcined preparations like Loh Bhasma, Abhrak Bhasma, Swarna Makshik Bhasma, and Vanga Bhasma demand multiple Puta furnace cycles. Verify authentic classical Pariksha markers before placing institutional bulk orders.', ARRAY['Rekhapurnatva confirms particles settle deep inside fingertip skin lines without grit.', 'Varitara proves authentic lightness by floating gently across still water tension.', 'Nishchandratva confirms complete transformation with zero sparkling raw metal specks.']::text[], '[{"heading":"How Classical Pariksha Protects Clinical Outcomes","paragraphs":["Incomplete calcination leaves dense, reactive particles that fail both Varitara flotation and sunlight Nishchandratva inspection. Across our 9 Bhasmas — including Abhrak, Loh, Swarna Makshik, Vanga, Tamra, Yashada, Kapardika, Praval, and Vaikrant Bhasma — every Puta lot is verified against classical physical checks before dispatch."]},{"heading":"Bulk Container Sizing & Transit Handling","paragraphs":["Bhasmas are shipped in airtight moisture-locked jars or amber vials cushioned inside master cartons so ultra-fine powder bulk weights arrive intact."]}]'::jsonb, NULL, 'bhasma', 'Bhasma Portfolio (9 Formulas)', 7, 'published') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, subtitle = EXCLUDED.subtitle, category = EXCLUDED.category, published_date = EXCLUDED.published_date, read_time = EXCLUDED.read_time, author = EXCLUDED.author, cover_image = EXCLUDED.cover_image, cover_alt = EXCLUDED.cover_alt, summary = EXCLUDED.summary, key_takeaways = EXCLUDED.key_takeaways, sections = EXCLUDED.sections, comparison_table = EXCLUDED.comparison_table, related_category_slug = EXCLUDED.related_category_slug, related_product_name = EXCLUDED.related_product_name, sort_order = EXCLUDED.sort_order, updated_at = timezone('utc', now());
INSERT INTO public.blogs (slug, title, subtitle, category, published_date, read_time, author, cover_image, cover_image_storage_path, cover_alt, summary, key_takeaways, sections, comparison_table, related_category_slug, related_product_name, sort_order, status) VALUES ('ashwagandha-churna-sattvic-rasayana-grade-guide', 'Ashwagandha Churna & Sattvic Rasayanas: Root Selection, Mesh & Carrier Guide', 'Evaluating mature root harvest color, woody fiber removal, 80-mesh powdering, and pairing with traditional Anupana carriers.', 'Rasa Shastra & Formulations', 'July 2026', '4 min read', 'Ayurco Editorial · Botanical Studies', '/images/brand/hero-herbs.webp', NULL, 'Fresh Ayurvedic herbs, roots, and aromatic spices', 'Ashwagandha Churna (Withania somnifera) stands among Ayurveda''s foremost Balya and Rasayana botanicals. Learn what separates pale starch-rich root powder from stem-heavy bulk grades.', ARRAY['True cultivated Ashwagandha roots appear creamy off-white inside rather than dark fibrous brown.', 'Removing upper root crowns and woody stems improves palatability and classical consistency.', 'Low-heat grinding retains mild earthy aroma for single-herb retail and clinic packs.']::text[], '[{"heading":"Visual & Sensory Indicators of Mature Ashwagandha Root","paragraphs":["High-grade Ashwagandha Churna mills to a soft creamy beige powder that disperses smoothly in warm milk or water (Anupana) without bitter bark grit. Excess outer skin or woody stalks darken color and coarsen mouthfeel."]}]'::jsonb, NULL, 'churna', 'Ashwagandha & Classical Churnas', 8, 'published') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, subtitle = EXCLUDED.subtitle, category = EXCLUDED.category, published_date = EXCLUDED.published_date, read_time = EXCLUDED.read_time, author = EXCLUDED.author, cover_image = EXCLUDED.cover_image, cover_alt = EXCLUDED.cover_alt, summary = EXCLUDED.summary, key_takeaways = EXCLUDED.key_takeaways, sections = EXCLUDED.sections, comparison_table = EXCLUDED.comparison_table, related_category_slug = EXCLUDED.related_category_slug, related_product_name = EXCLUDED.related_product_name, sort_order = EXCLUDED.sort_order, updated_at = timezone('utc', now());
INSERT INTO public.blogs (slug, title, subtitle, category, published_date, read_time, author, cover_image, cover_image_storage_path, cover_alt, summary, key_takeaways, sections, comparison_table, related_category_slug, related_product_name, sort_order, status) VALUES ('verify-genuine-herbal-churnas-mesh-moisture-adulterants', 'Verify Genuine Herbal Churnas: 80-Mesh Sieving, Moisture & Adulterants', 'Simple visual, aroma, and batch-log checks to evaluate Sitopaladi, Triphala, Hingvashtak, and Mahasudarshan Churna lots.', 'Quality & Bulk Buying', 'June 2026', '5 min read', 'Ayurco Editorial · Quality Desk', '/images/brand/dhanvantari.webp', NULL, 'Classical Ayurvedic botanical craft heritage', 'Because poly-herbal Churnas blend multiple roots, seeds, and spices, cutting corners with exhausted husks or burnt high-RPM grinding immediately weakens clinical fidelity. Use this B2B inspection checklist.', ARRAY['Verify natural bright spice aroma in Hingvashtak and Sitopaladi Churnas rather than stale flat dust.', 'Check 80–100 mesh smooth particle dispersion free of coarse fibrous splinters.', 'Confirm batch packing dates and airtight moisture seals for 12–24 month shelf stability.']::text[], '[{"heading":"Spotting Exhausted Material & Overheated Milling","paragraphs":["Botanicals whose essential oils have been extracted or over-heated during fast grinding turn pale-grey and lose unmistakable flavor — whether the cooling ginger-cardamom-pippali profile of Sitopaladi Churna or the sharp asafoetida warmth of Hingvashtak Churna."]}]'::jsonb, NULL, 'churna', 'All 11 Churnas', 9, 'published') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, subtitle = EXCLUDED.subtitle, category = EXCLUDED.category, published_date = EXCLUDED.published_date, read_time = EXCLUDED.read_time, author = EXCLUDED.author, cover_image = EXCLUDED.cover_image, cover_alt = EXCLUDED.cover_alt, summary = EXCLUDED.summary, key_takeaways = EXCLUDED.key_takeaways, sections = EXCLUDED.sections, comparison_table = EXCLUDED.comparison_table, related_category_slug = EXCLUDED.related_category_slug, related_product_name = EXCLUDED.related_product_name, sort_order = EXCLUDED.sort_order, updated_at = timezone('utc', now());
INSERT INTO public.blogs (slug, title, subtitle, category, published_date, read_time, author, cover_image, cover_image_storage_path, cover_alt, summary, key_takeaways, sections, comparison_table, related_category_slug, related_product_name, sort_order, status) VALUES ('partnering-for-authentic-ayurvedic-contract-manufacturing', 'Contract Manufacturing Guide: MOQs, Evaluation Samples & Private Labeling', 'A clear 4-step workflow for clinics, startups, and distributors scaling classical or custom formulations under their own brand label.', 'Quality & Bulk Buying', 'December 2026', '5 min read', 'Ayurco Editorial · Manufacturing Desk', '/images/categories/vati-gutika.webp', NULL, 'Ayurvedic tablets ready for private-label packaging', 'Turnkey private labeling lets you launch authentic Shastrokt Ayurvedic medicines quickly without building manufacturing plants. Review how Ayurco Pharma structures sampling, batch minimums, and pan-India dispatch.', ARRAY['Request physical evaluation samples (standard herbal lines) before locking commercial batch volumes.', 'Swarna-yukta preparations follow transparent billed pilot terms reflecting gold bullion value.', 'In-house filling, induction sealing, batch coding, and label finishing prevent multi-vendor delays.']::text[], '[{"heading":"From Formulation Brief to Branded Dispatch in Four Steps","paragraphs":["1. Share your formulation scope, target dosage forms, and pack sizes. 2. Review formal pricing and evaluate physical samples. 3. Approve artwork for private-label manufacturing under Vaidya oversight. 4. Receive pan-India dispatch from Hathras, UP with archived batch logs for smooth reorders."],"highlightNote":"Visit our Manufacturing page to request a tailored third-party production quotation and sample kit."}]'::jsonb, NULL, 'vati-gutika', 'Vati-Gutika Range (12 Formulas)', 10, 'published') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, subtitle = EXCLUDED.subtitle, category = EXCLUDED.category, published_date = EXCLUDED.published_date, read_time = EXCLUDED.read_time, author = EXCLUDED.author, cover_image = EXCLUDED.cover_image, cover_alt = EXCLUDED.cover_alt, summary = EXCLUDED.summary, key_takeaways = EXCLUDED.key_takeaways, sections = EXCLUDED.sections, comparison_table = EXCLUDED.comparison_table, related_category_slug = EXCLUDED.related_category_slug, related_product_name = EXCLUDED.related_product_name, sort_order = EXCLUDED.sort_order, updated_at = timezone('utc', now());

COMMIT;
