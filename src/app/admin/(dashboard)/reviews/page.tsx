import { redirect } from "next/navigation";
import ReviewsManager from "@/components/admin/ReviewsManager";
import { mapDbReviewToReview, type DbReviewRow } from "@/lib/catalog-mappers";
import { getVerifiedAdmin } from "@/lib/supabase/auth";

export const dynamic = "force-dynamic";

export default async function AdminReviewsPage() {
  const ctx = await getVerifiedAdmin();
  if (!ctx) redirect("/admin/login");

  const { data, error } = await ctx.supabase
    .from("reviews")
    .select(
      "id, author, label, quote, product_mentioned, rating, sort_order, status, created_at, updated_at"
    )
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  const tableMissing = Boolean(
    error && (error.code === "42P01" || error.code === "PGRST205")
  );
  const reviews = error
    ? []
    : ((data ?? []) as DbReviewRow[]).map(mapDbReviewToReview);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9b7b2f]">
          Testimonials
        </p>
        <h1 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-[#112f22] sm:text-3xl">
          Client Reviews
        </h1>
        <p className="mt-1 text-sm text-[#112f22]/65">
          Create, edit, rate, or unpublish buyer and Vaidya testimonials shown
          on the Ayurco Pharma homepage.
        </p>
      </div>

      <ReviewsManager initialReviews={reviews} tableMissing={tableMissing} />
    </div>
  );
}
