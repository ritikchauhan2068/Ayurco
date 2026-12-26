import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  FolderTree,
  MessageSquareQuote,
  Package,
  Plus,
  Star,
} from "lucide-react";
import {
  mapDbProductToProduct,
  type DbProductRow,
} from "@/lib/catalog-mappers";
import { getVerifiedAdmin } from "@/lib/supabase/auth";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const ctx = await getVerifiedAdmin();
  if (!ctx) redirect("/admin/login");

  const [productsRes, categoriesRes, reviewsRes, blogsRes] = await Promise.all([
    ctx.supabase
      .from("products")
      .select(
        "id, slug, name, category_slug, category_name, subcategory, subcategory_name, description, image_url, secondary_image_url, image_storage_path, secondary_image_storage_path, pack_size, verified_note, featured, has_gold, aliases, moq_options, moq_label, bottle_packaging, status, created_at, updated_at"
      )
      .order("updated_at", { ascending: false }),
    ctx.supabase.from("categories").select("slug", { count: "exact" }),
    ctx.supabase.from("reviews").select("id", { count: "exact", head: true }),
    ctx.supabase.from("blogs").select("slug", { count: "exact", head: true }),
  ]);

  const allProducts = ((productsRes.data ?? []) as DbProductRow[]).map(
    mapDbProductToProduct
  );
  const totalProducts = allProducts.length;
  const publishedCount = allProducts.filter(
    (p) => (p.status ?? "published") === "published"
  ).length;
  const draftCount = totalProducts - publishedCount;
  const featuredCount = allProducts.filter((p) => p.featured).length;
  const totalCategories = categoriesRes.count ?? 0;
  const totalReviews = reviewsRes.error ? 0 : (reviewsRes.count ?? 0);
  const totalBlogs = blogsRes.error ? 0 : (blogsRes.count ?? 0);
  const recentProducts = allProducts.slice(0, 8);

  const stats = [
    { label: "Total Products", value: totalProducts },
    { label: "Published", value: publishedCount },
    { label: "Drafts", value: draftCount },
    { label: "Featured", value: featuredCount },
    { label: "Categories", value: totalCategories },
    { label: "Reviews", value: totalReviews },
    { label: "Blogs", value: totalBlogs },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9b7b2f]">
            Overview
          </p>
          <h1 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-[#112f22] sm:text-3xl">
            Ayurco Pharma Catalog
          </h1>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#112f22] px-4 py-2.5 text-sm font-medium text-[#fbf9f3] transition hover:bg-[#1a4332]"
        >
          <Plus className="h-4 w-4 text-[#c9a24b]" />
          <span>Add New Product</span>
        </Link>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-[#112f22]/10 bg-white p-4 sm:p-5"
          >
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#112f22]/55">
              {stat.label}
            </p>
            <p className="mt-2 font-serif text-3xl font-semibold tabular-nums text-[#112f22]">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Link
          href="/admin/products"
          className="group flex items-start gap-3.5 rounded-2xl border border-[#112f22]/10 bg-white p-5 transition hover:border-[#112f22]/30"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#112f22]/5 text-[#112f22]">
            <Package className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h2 className="font-serif text-base font-semibold text-[#112f22]">
              Manage Products
            </h2>
            <p className="mt-0.5 text-xs text-[#112f22]/65">
              Edit descriptions, MOQ rules, images, and publication status.
            </p>
          </div>
        </Link>

        <Link
          href="/admin/categories"
          className="group flex items-start gap-3.5 rounded-2xl border border-[#112f22]/10 bg-white p-5 transition hover:border-[#112f22]/30"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#112f22]/5 text-[#112f22]">
            <FolderTree className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h2 className="font-serif text-base font-semibold text-[#112f22]">
              Organize Categories
            </h2>
            <p className="mt-0.5 text-xs text-[#112f22]/65">
              Update category ordering, MOQ summaries, and cover imagery.
            </p>
          </div>
        </Link>

        <Link
          href="/admin/reviews"
          className="group flex items-start gap-3.5 rounded-2xl border border-[#112f22]/10 bg-white p-5 transition hover:border-[#112f22]/30"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#112f22]/5 text-[#112f22]">
            <MessageSquareQuote className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h2 className="font-serif text-base font-semibold text-[#112f22]">
              Manage Reviews
            </h2>
            <p className="mt-0.5 text-xs text-[#112f22]/65">
              Add, edit, rate, or publish client testimonials on the homepage.
            </p>
          </div>
        </Link>

        <Link
          href="/admin/blogs"
          className="group flex items-start gap-3.5 rounded-2xl border border-[#112f22]/10 bg-white p-5 transition hover:border-[#112f22]/30"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#112f22]/5 text-[#112f22]">
            <BookOpen className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h2 className="font-serif text-base font-semibold text-[#112f22]">
              Manage Blogs
            </h2>
            <p className="mt-0.5 text-xs text-[#112f22]/65">
              Publish Ayurvedic articles, guides, and cover images.
            </p>
          </div>
        </Link>

        <Link
          href="/products"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-start gap-3.5 rounded-2xl border border-[#112f22]/10 bg-white p-5 transition hover:border-[#112f22]/30"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fbf6e9] text-[#9b7b2f]">
            <Star className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h2 className="font-serif text-base font-semibold text-[#112f22]">
              Live Catalogue
            </h2>
            <p className="mt-0.5 text-xs text-[#112f22]/65">
              Preview published products on the customer-facing website.
            </p>
          </div>
        </Link>
      </div>

      {/* Recently Updated */}
      <section className="rounded-2xl border border-[#112f22]/10 bg-white">
        <div className="flex items-center justify-between border-b border-[#112f22]/10 px-5 py-4">
          <h2 className="font-serif text-lg font-semibold text-[#112f22]">
            Recently Updated Products
          </h2>
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#112f22]/75 hover:text-[#112f22]"
          >
            <span>View All</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {recentProducts.length === 0 ? (
          <div className="px-5 py-10 text-center text-sm text-[#112f22]/60">
            No products found in Supabase yet. Run the seed script (
            <span className="font-mono text-xs">supabase/seed.sql</span>) or add
            your first product above.
          </div>
        ) : (
          <ul className="divide-y divide-[#112f22]/10">
            {recentProducts.map((product) => (
              <li key={product.id}>
                <Link
                  href={`/admin/products/${encodeURIComponent(product.id)}/edit`}
                  className="flex items-center justify-between gap-4 px-5 py-3.5 transition hover:bg-[#fbf9f3]/70"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#112f22]/10 bg-[#fbf9f3]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={product.image ?? "/images/brand/background-scene.webp"}
                        alt={product.name}
                        className="h-full w-full object-contain p-0.5"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#112f22]">
                        {product.name}
                      </p>
                      <p className="truncate text-xs text-[#112f22]/55">
                        {product.categoryName} · {product.moqLabel}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 text-right text-xs">
                    <p
                      className={
                        (product.status ?? "published") === "published"
                          ? "font-medium text-emerald-800"
                          : "font-medium text-amber-800"
                      }
                    >
                      {(product.status ?? "published") === "published"
                        ? "Published"
                        : "Draft"}
                    </p>
                    {product.updatedAt && (
                      <p className="tabular-nums text-[#112f22]/45">
                        {new Date(product.updatedAt).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    )}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
