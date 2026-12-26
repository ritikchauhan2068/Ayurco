import { redirect } from "next/navigation";
import ProductForm from "@/components/admin/ProductForm";
import {
  mapDbCategoryToCategory,
  mapDbSubcategoryToSubcategory,
  type DbCategoryRow,
  type DbSubcategoryRow,
} from "@/lib/catalog-mappers";
import { getVerifiedAdmin } from "@/lib/supabase/auth";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Add Product",
};

export default async function AdminNewProductPage() {
  const ctx = await getVerifiedAdmin();
  if (!ctx) redirect("/admin/login");

  const [catRes, subRes] = await Promise.all([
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

  const categories = ((catRes.data ?? []) as DbCategoryRow[]).map((c) =>
    mapDbCategoryToCategory(c, new Map())
  );
  const subcategories = ((subRes.data ?? []) as DbSubcategoryRow[]).map(
    mapDbSubcategoryToSubcategory
  );

  return (
    <ProductForm
      mode="create"
      categories={categories}
      subcategories={subcategories}
    />
  );
}
