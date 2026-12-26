import { redirect } from "next/navigation";
import BlogForm from "@/components/admin/BlogForm";
import { getVerifiedAdmin } from "@/lib/supabase/auth";

export const dynamic = "force-dynamic";

export default async function AdminNewBlogPage() {
  const ctx = await getVerifiedAdmin();
  if (!ctx) redirect("/admin/login");

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9b7b2f]">
          Editorial
        </p>
        <h1 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-[#112f22] sm:text-3xl">
          Create Blog Article
        </h1>
      </div>

      <BlogForm mode="create" />
    </div>
  );
}
