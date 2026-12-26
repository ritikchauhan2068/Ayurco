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

export default async function AdminEditProductPage({
  params,
}: EditProductPageProps) {
  const ctx = await getVerifiedAdmin();
  if (!ctx) redirect("/admin/login");

  const { id } = await params;

  const [prodRes, catRes, subRes] = await Promise.all([
    ctx.supabase
      .from("products")
      .select(
        "id, slug, name, category_slug, category_name, subcategory, subcategory_name, description, image_url, secondary_image_url, image_storage_path, secondary_image_storage_path, pack_size, verified_note, featured, has_gold, aliases, moq_options, moq_label, bottle_packaging, status, created_at, updated_at"
      )
      .eq("id", decodeURIComponent(id))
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

  if (!prodRes.data) {
    notFound();
  }

  const product = mapDbProductToProduct(prodRes.data as DbProductRow);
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
