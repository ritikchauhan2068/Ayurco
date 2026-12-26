import { redirect } from "next/navigation";
import CategoriesManager from "@/components/admin/CategoriesManager";
import {
  mapDbCategoryToCategory,
  mapDbSubcategoryToSubcategory,
  type DbCategoryRow,
  type DbSubcategoryRow,
} from "@/lib/catalog-mappers";
import { getVerifiedAdmin } from "@/lib/supabase/auth";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Categories",
};

export default async function AdminCategoriesPage() {
  const ctx = await getVerifiedAdmin();
  if (!ctx) redirect("/admin/login");

  const [catRes, subRes, prodCountRes] = await Promise.all([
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
    ctx.supabase.from("products").select("category_slug"),
  ]);

  const counts = new Map<string, number>();
  for (const row of prodCountRes.data ?? []) {
    const slug = (row as { category_slug: string }).category_slug;
    counts.set(slug, (counts.get(slug) ?? 0) + 1);
  }

  const categories = ((catRes.data ?? []) as DbCategoryRow[]).map((c) =>
    mapDbCategoryToCategory(c, counts)
  );
  const subcategories = ((subRes.data ?? []) as DbSubcategoryRow[]).map(
    mapDbSubcategoryToSubcategory
  );

  return (
    <CategoriesManager
      initialCategories={categories}
      subcategories={subcategories}
    />
  );
}
