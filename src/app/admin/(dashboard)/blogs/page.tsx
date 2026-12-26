import Link from "next/link";
import { redirect } from "next/navigation";
import { Plus } from "lucide-react";
import BlogsTable from "@/components/admin/BlogsTable";
import { mapDbBlogToBlog, type DbBlogRow } from "@/lib/catalog-mappers";
import { getVerifiedAdmin } from "@/lib/supabase/auth";

export const dynamic = "force-dynamic";

export default async function AdminBlogsPage() {
  const ctx = await getVerifiedAdmin();
  if (!ctx) redirect("/admin/login");

  const { data, error } = await ctx.supabase
    .from("blogs")
    .select(
      "slug, title, subtitle, category, published_date, read_time, author, cover_image, cover_image_storage_path, cover_alt, summary, key_takeaways, sections, comparison_table, related_category_slug, related_product_name, sort_order, status, created_at, updated_at"
    )
    .order("sort_order", { ascending: true })
    .order("updated_at", { ascending: false });

  const tableMissing = Boolean(
    error && (error.code === "42P01" || error.code === "PGRST205")
  );
  const blogs = error ? [] : ((data ?? []) as DbBlogRow[]).map(mapDbBlogToBlog);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9b7b2f]">
            Editorial
          </p>
          <h1 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-[#112f22] sm:text-3xl">
            Blog Articles
          </h1>
          <p className="mt-1 text-sm text-[#112f22]/65">
            Create, edit, publish, or remove technical guides displayed in the
            Ayurco Pharma Blog.
          </p>
        </div>

        <Link
          href="/admin/blogs/new"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#112f22] px-4 py-2.5 text-sm font-medium text-[#fbf9f3] transition hover:bg-[#1a4332]"
        >
          <Plus className="h-4 w-4 text-[#c9a24b]" />
          <span>New Article</span>
        </Link>
      </div>

      <BlogsTable initialBlogs={blogs} tableMissing={tableMissing} />
    </div>
  );
}
