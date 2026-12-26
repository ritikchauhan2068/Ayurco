import { redirect } from "next/navigation";
import ProductsTable from "@/components/admin/ProductsTable";
import {
  mapDbCategoryToCategory,
  mapDbProductToProduct,
  type DbCategoryRow,
  type DbProductRow,
} from "@/lib/catalog-mappers";
import { getVerifiedAdmin } from "@/lib/supabase/auth";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Products",
};

export default async function AdminProductsPage() {
  const ctx = await getVerifiedAdmin();
  if (!ctx) redirect("/admin/login");

  const [productsRes, categoriesRes] = await Promise.all([
    ctx.supabase
      .from("products")
      .select(
        "id, slug, name, category_slug, category_name, subcategory, subcategory_name, description, image_url, secondary_image_url, image_storage_path, secondary_image_storage_path, pack_size, verified_note, featured, has_gold, aliases, moq_options, moq_label, bottle_packaging, status, created_at, updated_at"
      )
      .order("updated_at", { ascending: false }),
    ctx.supabase
      .from("categories")
      .select(
        "id, slug, name, hindi_name, description, image_url, image_storage_path, moq_summary, sort_order, created_at, updated_at"
      )
      .order("sort_order", { ascending: true })
      .order("name", { ascending: true }),
  ]);

  const products = ((productsRes.data ?? []) as DbProductRow[]).map(
    mapDbProductToProduct
  );
  const counts = new Map<string, number>();
  for (const p of products) {
    counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
  }
  const categories = ((categoriesRes.data ?? []) as DbCategoryRow[]).map((c) =>
    mapDbCategoryToCategory(c, counts)
  );

  return <ProductsTable initialProducts={products} categories={categories} />;
}
