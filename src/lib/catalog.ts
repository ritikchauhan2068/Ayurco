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

async function fetchPublicCatalogFromSupabase(): Promise<PublicCatalogData | null> {
  const supabase = createSupabasePublicClient();
  if (!supabase) return null;

  const [catRes, subRes, prodRes, revRes, blogRes] = await Promise.all([
    supabase
      .from("categories")
      .select(
        "id, slug, name, hindi_name, description, image_url, image_storage_path, moq_summary, sort_order, created_at, updated_at"
      )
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
      .select(
        "id, slug, name, category_slug, category_name, subcategory, subcategory_name, description, image_url, secondary_image_url, image_storage_path, secondary_image_storage_path, pack_size, verified_note, featured, has_gold, aliases, moq_options, moq_label, bottle_packaging, status, created_at, updated_at"
      )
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

  if (catRes.error || subRes.error || prodRes.error) {
    // Gracefully fall back if core migrations haven't been run yet in Supabase.
    return null;
  }

  const productRows = (prodRes.data ?? []) as DbProductRow[];
  const categoryRows = (catRes.data ?? []) as DbCategoryRow[];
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
  ["ayurco-public-catalog-v2"],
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
  revalidatePath("/blog");
  revalidatePath("/blog/");
  revalidatePath("/about");
  revalidatePath("/contract-manufacturing");
  revalidatePath("/contact");
  revalidatePath("/sitemap.xml");
}
