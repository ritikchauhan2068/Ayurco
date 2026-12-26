import { notFound, redirect } from "next/navigation";
import BlogForm from "@/components/admin/BlogForm";
import { mapDbBlogToBlog, type DbBlogRow } from "@/lib/catalog-mappers";
import { getVerifiedAdmin } from "@/lib/supabase/auth";

export const dynamic = "force-dynamic";

interface EditBlogPageProps {
  params: Promise<{ slug: string }>;
}

export default async function AdminEditBlogPage({ params }: EditBlogPageProps) {
  const ctx = await getVerifiedAdmin();
  if (!ctx) redirect("/admin/login");

  const { slug } = await params;
  const { data, error } = await ctx.supabase
    .from("blogs")
    .select(
      "slug, title, subtitle, category, published_date, read_time, author, cover_image, cover_image_storage_path, cover_alt, summary, key_takeaways, sections, comparison_table, related_category_slug, related_product_name, sort_order, status, created_at, updated_at"
    )
    .eq("slug", slug)
    .maybeSingle();

  if (error || !data) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9b7b2f]">
          Editorial
        </p>
        <h1 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-[#112f22] sm:text-3xl">
          Edit Blog Article
        </h1>
      </div>

      <BlogForm mode="edit" initialBlog={mapDbBlogToBlog(data as DbBlogRow)} />
    </div>
  );
}
