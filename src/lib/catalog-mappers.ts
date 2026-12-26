import { BLOG_ARTICLES, type BlogArticle, type BlogComparisonTable, type BlogSection } from "@/data/blog";
import { TESTIMONIALS, type TestimonialItem } from "@/data/company";
import {
  CATEGORIES,
  OTHERS_SUBCATEGORIES,
  PRODUCTS,
  type MoqOption,
  type PackagingOption,
  type Product,
  type ProductCategory,
  type ProductStatus,
  type ProductSubcategory,
} from "@/data/products";
import { isSafeImageUrl } from "@/lib/supabase/config";

export interface DbCategoryRow {
  id: string;
  slug: string;
  name: string;
  hindi_name: string | null;
  description: string | null;
  image_url: string | null;
  image_storage_path: string | null;
  moq_summary: string | null;
  sort_order: number | null;
  seo_title?: string | null;
  seo_description?: string | null;
  image_alt?: string | null;
  og_image_url?: string | null;
  canonical_url_override?: string | null;
  indexable?: boolean | null;
  created_at?: string;
  updated_at?: string;
}

export interface DbSubcategoryRow {
  slug: string;
  category_slug: string;
  name: string;
  hindi_name: string | null;
  description: string | null;
  image_url: string | null;
  sort_order: number | null;
}

export interface DbProductRow {
  id: string;
  slug: string;
  name: string;
  category_slug: string;
  category_name: string;
  subcategory: string | null;
  subcategory_name: string | null;
  description: string | null;
  image_url: string | null;
  secondary_image_url: string | null;
  image_storage_path: string | null;
  secondary_image_storage_path: string | null;
  pack_size: string | null;
  verified_note: string | null;
  featured: boolean | null;
  has_gold: boolean | null;
  aliases: string[] | null;
  moq_options: MoqOption[] | null;
  moq_label: string | null;
  bottle_packaging: PackagingOption[] | null;
  status: ProductStatus | null;
  seo_title?: string | null;
  seo_description?: string | null;
  image_alt?: string | null;
  og_image_url?: string | null;
  canonical_url_override?: string | null;
  indexable?: boolean | null;
  created_at?: string;
  updated_at?: string;
}

export interface DbReviewRow {
  id: string;
  author: string;
  label: string | null;
  quote: string;
  product_mentioned: string | null;
  rating: number | null;
  sort_order: number | null;
  status: ProductStatus | null;
  created_at?: string;
  updated_at?: string;
}

export interface DbBlogRow {
  slug: string;
  title: string;
  subtitle: string | null;
  category: string | null;
  published_date: string | null;
  read_time: string | null;
  author: string | null;
  cover_image: string | null;
  cover_image_storage_path: string | null;
  cover_alt: string | null;
  summary: string | null;
  key_takeaways: string[] | null;
  sections: BlogSection[] | null;
  comparison_table: BlogComparisonTable | null;
  related_category_slug: string | null;
  related_product_name: string | null;
  sort_order: number | null;
  status: ProductStatus | null;
  created_at?: string;
  updated_at?: string;
}

export interface PublicCatalogData {
  products: Product[];
  categories: ProductCategory[];
  subcategories: ProductSubcategory[];
  reviews: TestimonialItem[];
  blogs: BlogArticle[];
  source: "supabase" | "static";
}

export function mapDbProductToProduct(row: DbProductRow): Product {
  const safeImage = isSafeImageUrl(row.image_url) ? row.image_url!.trim() : undefined;
  const safeSecondary = isSafeImageUrl(row.secondary_image_url)
    ? row.secondary_image_url!.trim()
    : undefined;

  return {
    id: row.id,
    slug: row.slug || row.id,
    name: row.name,
    category: row.category_slug,
    categoryName: row.category_name,
    subcategory: row.subcategory ?? undefined,
    subcategoryName: row.subcategory_name ?? undefined,
    description: row.description ?? undefined,
    image: safeImage,
    secondaryImage: safeSecondary,
    imageStoragePath: row.image_storage_path ?? null,
    secondaryImageStoragePath: row.secondary_image_storage_path ?? null,
    packSize: row.pack_size ?? undefined,
    verifiedNote: row.verified_note ?? "",
    featured: Boolean(row.featured),
    hasGold: Boolean(row.has_gold),
    aliases: Array.isArray(row.aliases) ? row.aliases : [],
    moqOptions: Array.isArray(row.moq_options) ? row.moq_options : [],
    moqLabel: row.moq_label ?? "MOQ: 1 kg+ · No Limit",
    bottlePackaging:
      Array.isArray(row.bottle_packaging) && row.bottle_packaging.length > 0
        ? row.bottle_packaging
        : undefined,
    status: row.status === "draft" ? "draft" : "published",
    seoTitle: row.seo_title ?? undefined,
    seoDescription: row.seo_description ?? undefined,
    imageAlt: row.image_alt ?? undefined,
    ogImage: isSafeImageUrl(row.og_image_url) ? row.og_image_url!.trim() : undefined,
    canonicalUrlOverride: row.canonical_url_override ?? undefined,
    indexable: row.indexable !== false,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function mapDbCategoryToCategory(
  row: DbCategoryRow,
  productCounts: Map<string, number>
): ProductCategory {
  const safeImage = isSafeImageUrl(row.image_url)
    ? row.image_url!.trim()
    : "/images/brand/background-scene.webp";

  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    hindiName: row.hindi_name ?? "",
    description: row.description ?? "",
    image: safeImage,
    imageStoragePath: row.image_storage_path ?? null,
    count: productCounts.get(row.slug) ?? 0,
    moqSummary: row.moq_summary ?? "MOQ: 1 kg+ Bulk",
    sortOrder: row.sort_order ?? 0,
    seoTitle: row.seo_title ?? undefined,
    seoDescription: row.seo_description ?? undefined,
    imageAlt: row.image_alt ?? undefined,
    ogImage: isSafeImageUrl(row.og_image_url) ? row.og_image_url!.trim() : undefined,
    canonicalUrlOverride: row.canonical_url_override ?? undefined,
    indexable: row.indexable !== false,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function mapDbSubcategoryToSubcategory(
  row: DbSubcategoryRow
): ProductSubcategory {
  return {
    slug: row.slug,
    categorySlug: row.category_slug,
    name: row.name,
    hindiName: row.hindi_name ?? "",
    description: row.description ?? "",
    image: isSafeImageUrl(row.image_url) ? row.image_url!.trim() : undefined,
    sortOrder: row.sort_order ?? 0,
  };
}

export function mapDbReviewToReview(row: DbReviewRow): TestimonialItem {
  return {
    id: row.id,
    author: row.author,
    label: row.label ?? "",
    quote: row.quote,
    productMentioned: row.product_mentioned ?? undefined,
    rating: Math.min(5, Math.max(1, Number(row.rating) || 5)),
    sortOrder: row.sort_order ?? 0,
    status: row.status === "draft" ? "draft" : "published",
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

const VALID_BLOG_CATEGORIES: BlogArticle["category"][] = [
  "Rasa Shastra & Formulations",
  "Formulation Comparisons",
  "Raw Material & Shodhana",
  "Quality & Bulk Buying",
];

export function mapDbBlogToBlog(row: DbBlogRow): BlogArticle {
  const category = VALID_BLOG_CATEGORIES.includes(
    row.category as BlogArticle["category"]
  )
    ? (row.category as BlogArticle["category"])
    : "Rasa Shastra & Formulations";
  const safeCover = isSafeImageUrl(row.cover_image)
    ? row.cover_image!.trim()
    : "/images/brand/background-scene.webp";

  return {
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle ?? "",
    category,
    publishedDate: row.published_date ?? "",
    readTime: row.read_time ?? "5 min read",
    author: row.author ?? "Ayurco Editorial Desk",
    coverImage: safeCover,
    coverImageStoragePath: row.cover_image_storage_path ?? null,
    coverAlt: row.cover_alt || row.title,
    summary: row.summary ?? "",
    keyTakeaways: Array.isArray(row.key_takeaways) ? row.key_takeaways : [],
    sections: Array.isArray(row.sections) ? row.sections : [],
    comparisonTable: row.comparison_table ?? undefined,
    relatedCategorySlug: row.related_category_slug ?? undefined,
    relatedProductName: row.related_product_name ?? undefined,
    sortOrder: row.sort_order ?? 0,
    status: row.status === "draft" ? "draft" : "published",
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function getStaticReviewsFallback(): TestimonialItem[] {
  return TESTIMONIALS.map((t, idx) => ({
    ...t,
    id: `static-review-${idx + 1}`,
    rating: 5,
    sortOrder: idx + 1,
    status: "published" as const,
  }));
}

export function getStaticBlogsFallback(): BlogArticle[] {
  return BLOG_ARTICLES.map((b, idx) => ({
    ...b,
    sortOrder: idx + 1,
    status: "published" as const,
  }));
}

export function getStaticCatalogFallback(): PublicCatalogData {
  return {
    products: PRODUCTS.map((p) => ({
      ...p,
      slug: p.slug ?? p.id,
      status: "published" as const,
      indexable: true,
    })),
    categories: CATEGORIES.map((c, idx) => ({
      ...c,
      id: c.slug,
      sortOrder: idx + 1,
      indexable: true,
    })),
    subcategories: OTHERS_SUBCATEGORIES.map((s, idx) => ({
      ...s,
      categorySlug: "others",
      sortOrder: idx + 1,
    })),
    reviews: getStaticReviewsFallback(),
    blogs: getStaticBlogsFallback(),
    source: "static",
  };
}
