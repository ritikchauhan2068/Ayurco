import { notFound, redirect } from "next/navigation";
import ProductForm from "@/components/admin/ProductForm";
import {
  mapDbCategoryToCategory,
  mapDbProductToProduct,
  mapDbSubcategoryToSubcategory,
  type DbCategoryRow,
  type DbProductRow,
  type DbSubcategoryRow,
} from "@/lib/catalog-mappers";
import { getVerifiedAdmin } from "@/lib/supabase/auth";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Edit Product",
};

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

const PRODUCT_BASE_COLS =
  "id, slug, name, category_slug, category_name, subcategory, subcategory_name, description, image_url, secondary_image_url, image_storage_path, secondary_image_storage_path, pack_size, verified_note, featured, has_gold, aliases, moq_options, moq_label, bottle_packaging, status, created_at, updated_at";
const PRODUCT_SEO_COLS = `${PRODUCT_BASE_COLS}, seo_title, seo_description, image_alt, og_image_url, canonical_url_override, indexable`;

export default async function AdminEditProductPage({
  params,
}: EditProductPageProps) {
  const ctx = await getVerifiedAdmin();
  if (!ctx) redirect("/admin/login");

  const { id } = await params;
  const decodedId = decodeURIComponent(id);

  const [prodRes, catRes, subRes] = await Promise.all([
    ctx.supabase
      .from("products")
      .select(PRODUCT_SEO_COLS)
      .eq("id", decodedId)
      .maybeSingle(),
    ctx.supabase
      .from("categories")
      .select(
        "id, slug, name, hindi_name, description, image_url, image_storage_path, moq_summary, sort_order, created_at, updated_at"
      )
      .order("sort_order", { ascending: true })
      .order("name", { ascending: true }),
    ctx.supabase
      .from("subcategories")
      .select(
        "slug, category_slug, name, hindi_name, description, image_url, sort_order"
      )
      .order("sort_order", { ascending: true }),
  ]);

  let finalProdData: unknown = prodRes.data;
  if (
    prodRes.error &&
    (prodRes.error.code === "42703" ||
      /column .* does not exist/i.test(prodRes.error.message ?? ""))
  ) {
    const retryProd = await ctx.supabase
      .from("products")
      .select(PRODUCT_BASE_COLS)
      .eq("id", decodedId)
      .maybeSingle();
    finalProdData = retryProd.data;
  }

  if (!finalProdData) {
    notFound();
  }

  const product = mapDbProductToProduct(finalProdData as DbProductRow);
  const categories = ((catRes.data ?? []) as DbCategoryRow[]).map((c) =>
    mapDbCategoryToCategory(c, new Map())
  );
  const subcategories = ((subRes.data ?? []) as DbSubcategoryRow[]).map(
    mapDbSubcategoryToSubcategory
  );

  return (
    <ProductForm
      mode="edit"
      initialProduct={product}
      categories={categories}
      subcategories={subcategories}
    />
  );
}
