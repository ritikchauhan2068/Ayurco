import { createClient } from "@supabase/supabase-js";
import {
  CATEGORIES,
  OTHERS_SUBCATEGORIES,
  PRODUCTS,
} from "../src/data/products";

/**
 * Idempotent CLI migration script to sync src/data/products.ts into Supabase PostgreSQL.
 * Requires server-only env vars:
 *   NEXT_PUBLIC_SUPABASE_URL
 *   SUPABASE_SERVICE_ROLE_KEY
 *
 * Run via:
 *   npm run migrate:supabase
 */
async function main() {
  const url = (
    process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL
  )?.trim();
  const serviceRoleKey = (
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY
  )?.trim();

  if (!url || !serviceRoleKey) {
    console.error(
      "Missing SUPABASE_URL/NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SECRET_KEY/SUPABASE_SERVICE_ROLE_KEY in environment."
    );
    process.exit(1);
  }

  const supabase = createClient(url, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  console.log(
    `Starting idempotent migration to Supabase: ${CATEGORIES.length} categories, ${OTHERS_SUBCATEGORIES.length} subcategories, ${PRODUCTS.length} products...`
  );

  // 1. Upsert categories
  const categoryRows = CATEGORIES.map((cat, idx) => ({
    id: cat.slug,
    slug: cat.slug,
    name: cat.name,
    hindi_name: cat.hindiName,
    description: cat.description,
    image_url: cat.image,
    image_storage_path: null,
    moq_summary: cat.moqSummary,
    sort_order: idx + 1,
  }));

  const { error: catErr } = await supabase
    .from("categories")
    .upsert(categoryRows, { onConflict: "slug" });

  if (catErr) {
    console.error("Failed to upsert categories:", catErr.message);
    process.exit(1);
  }

  // 2. Upsert subcategories
  const subcategoryRows = OTHERS_SUBCATEGORIES.map((sub, idx) => ({
    slug: sub.slug,
    category_slug: "others",
    name: sub.name,
    hindi_name: sub.hindiName,
    description: sub.description,
    image_url: sub.image ?? null,
    sort_order: idx + 1,
  }));

  const { error: subErr } = await supabase
    .from("subcategories")
    .upsert(subcategoryRows, { onConflict: "slug" });

  if (subErr) {
    console.error("Failed to upsert subcategories:", subErr.message);
    process.exit(1);
  }

  // 3. Upsert products in batches of 50
  const productRows = PRODUCTS.map((p) => ({
    id: p.id,
    slug: p.slug ?? p.id,
    name: p.name,
    category_slug: p.category,
    category_name: p.categoryName,
    subcategory: p.subcategory ?? null,
    subcategory_name: p.subcategoryName ?? null,
    description: p.description ?? "",
    image_url: p.image ?? null,
    secondary_image_url: p.secondaryImage ?? null,
    image_storage_path: null,
    secondary_image_storage_path: null,
    pack_size: p.packSize ?? null,
    verified_note: p.verifiedNote,
    featured: Boolean(p.featured),
    has_gold: Boolean(p.hasGold),
    aliases: p.aliases ?? [],
    moq_options: p.moqOptions,
    moq_label: p.moqLabel,
    bottle_packaging:
      p.bottlePackaging && p.bottlePackaging.length > 0
        ? p.bottlePackaging
        : null,
    status: "published" as const,
  }));

  for (let i = 0; i < productRows.length; i += 50) {
    const chunk = productRows.slice(i, i + 50);
    const { error: prodErr } = await supabase
      .from("products")
      .upsert(chunk, { onConflict: "id" });
    if (prodErr) {
      console.error(
        `Failed to upsert products batch ${i}-${i + chunk.length}:`,
        prodErr.message
      );
      process.exit(1);
    }
  }

  // 4. Verify counts
  const [catCount, subCount, prodCount] = await Promise.all([
    supabase.from("categories").select("slug", { count: "exact", head: true }),
    supabase
      .from("subcategories")
      .select("slug", { count: "exact", head: true }),
    supabase.from("products").select("id", { count: "exact", head: true }),
  ]);

  console.log("Migration complete!");
  console.log(
    `Verified in Supabase -> Categories: ${catCount.count}, Subcategories: ${subCount.count}, Products: ${prodCount.count}`
  );
}

main().catch((err) => {
  console.error("Unexpected migration error:", err);
  process.exit(1);
});
