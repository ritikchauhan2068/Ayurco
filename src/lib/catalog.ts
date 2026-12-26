import { revalidatePath, revalidateTag, unstable_cache } from "next/cache";
import {
  getStaticBlogsFallback,
  getStaticCatalogFallback,
  getStaticReviewsFallback,
  mapDbBlogToBlog,
  mapDbCategoryToCategory,
  mapDbProductToProduct,
  mapDbReviewToReview,
  mapDbSubcategoryToSubcategory,
  type DbBlogRow,
  type DbCategoryRow,
  type DbProductRow,
  type DbReviewRow,
  type DbSubcategoryRow,
  type PublicCatalogData,
} from "@/lib/catalog-mappers";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabasePublicClient } from "@/lib/supabase/server";

export const CATALOG_CACHE_TAG = "catalog";

const CATEGORY_BASE_COLS =
  "id, slug, name, hindi_name, description, image_url, image_storage_path, moq_summary, sort_order, created_at, updated_at";
const CATEGORY_SEO_COLS = `${CATEGORY_BASE_COLS}, seo_title, seo_description, image_alt, og_image_url, canonical_url_override, indexable`;

const PRODUCT_BASE_COLS =
  "id, slug, name, category_slug, category_name, subcategory, subcategory_name, description, image_url, secondary_image_url, image_storage_path, secondary_image_storage_path, pack_size, verified_note, featured, has_gold, aliases, moq_options, moq_label, bottle_packaging, status, created_at, updated_at";
const PRODUCT_SEO_COLS = `${PRODUCT_BASE_COLS}, seo_title, seo_description, image_alt, og_image_url, canonical_url_override, indexable`;

function isMissingColumnError(err: { code?: string; message?: string } | null): boolean {
  if (!err) return false;
  return err.code === "42703" || /column .* does not exist/i.test(err.message ?? "");
}

async function fetchPublicCatalogFromSupabase(): Promise<PublicCatalogData | null> {
  const supabase = createSupabasePublicClient();
  if (!supabase) return null;

  const [catRes, subRes, prodRes, revRes, blogRes] = await Promise.all([
    supabase
      .from("categories")
      .select(CATEGORY_SEO_COLS)
      .order("sort_order", { ascending: true })
      .order("name", { ascending: true }),
    supabase
      .from("subcategories")
      .select(
        "slug, category_slug, name, hindi_name, description, image_url, sort_order"
      )
      .order("sort_order", { ascending: true }),
    supabase
      .from("products")
      .select(PRODUCT_SEO_COLS)
      .eq("status", "published")
      .order("name", { ascending: true }),
    supabase
      .from("reviews")
      .select(
        "id, author, label, quote, product_mentioned, rating, sort_order, status, created_at, updated_at"
      )
      .eq("status", "published")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false }),
    supabase
      .from("blogs")
      .select(
        "slug, title, subtitle, category, published_date, read_time, author, cover_image, cover_image_storage_path, cover_alt, summary, key_takeaways, sections, comparison_table, related_category_slug, related_product_name, sort_order, status, created_at, updated_at"
      )
      .eq("status", "published")
      .order("sort_order", { ascending: true })
      .order("updated_at", { ascending: false }),
  ]);

  let finalCatData: unknown = catRes.data;
  let finalCatError = catRes.error;
  let finalProdData: unknown = prodRes.data;
  let finalProdError = prodRes.error;

  // Backward-compatible retry if 004_seo_fields.sql has not been applied yet.
  if (isMissingColumnError(catRes.error)) {
    const retryCat = await supabase
      .from("categories")
      .select(CATEGORY_BASE_COLS)
      .order("sort_order", { ascending: true })
      .order("name", { ascending: true });
    finalCatData = retryCat.data;
    finalCatError = retryCat.error;
  }
  if (isMissingColumnError(prodRes.error)) {
    const retryProd = await supabase
      .from("products")
      .select(PRODUCT_BASE_COLS)
      .eq("status", "published")
      .order("name", { ascending: true });
    finalProdData = retryProd.data;
    finalProdError = retryProd.error;
  }

  if (finalCatError || subRes.error || finalProdError) {
    // Gracefully fall back if core migrations haven't been run yet in Supabase.
    return null;
  }

  const productRows = (finalProdData ?? []) as DbProductRow[];
  const categoryRows = (finalCatData ?? []) as DbCategoryRow[];
  const subcategoryRows = (subRes.data ?? []) as DbSubcategoryRow[];

  if (categoryRows.length === 0 && productRows.length === 0) {
    // Database exists but has not been seeded yet — keep static catalog live safely.
    return null;
  }

  const products = productRows.map(mapDbProductToProduct);
  const counts = new Map<string, number>();
  for (const product of products) {
    counts.set(product.category, (counts.get(product.category) ?? 0) + 1);
  }

  // Reviews & blogs fall back independently if 003_reviews_and_blogs.sql has not been applied yet.
  const reviews =
    revRes.error || !revRes.data || revRes.data.length === 0
      ? getStaticReviewsFallback()
      : (revRes.data as DbReviewRow[]).map(mapDbReviewToReview);

  const blogs =
    blogRes.error || !blogRes.data || blogRes.data.length === 0
      ? getStaticBlogsFallback()
      : (blogRes.data as DbBlogRow[]).map(mapDbBlogToBlog);

  return {
    products,
    categories: categoryRows.map((row) => mapDbCategoryToCategory(row, counts)),
    subcategories: subcategoryRows.map(mapDbSubcategoryToSubcategory),
    reviews,
    blogs,
    source: "supabase",
  };
}

const getCachedPublicCatalog = unstable_cache(
  async (): Promise<PublicCatalogData> => {
    const live = await fetchPublicCatalogFromSupabase();
    return live ?? getStaticCatalogFallback();
  },
  ["ayurco-public-catalog-v3"],
  {
    tags: [CATALOG_CACHE_TAG],
    revalidate: 60,
  }
);

export async function getPublicCatalog(): Promise<PublicCatalogData> {
  if (!isSupabaseConfigured()) {
    return getStaticCatalogFallback();
  }
  try {
    return await getCachedPublicCatalog();
  } catch {
    return getStaticCatalogFallback();
  }
}

export function revalidateCatalogCache() {
  revalidateTag(CATALOG_CACHE_TAG);
  revalidatePath("/", "layout");
  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/products/");
  revalidatePath("/products/[slug]", "page");
  revalidatePath("/categories/[slug]", "page");
  revalidatePath("/blog");
  revalidatePath("/blog/");
  revalidatePath("/blog/[slug]", "page");
  revalidatePath("/about");
  revalidatePath("/contract-manufacturing");
  revalidatePath("/contact");
  revalidatePath("/sitemap.xml");
}
