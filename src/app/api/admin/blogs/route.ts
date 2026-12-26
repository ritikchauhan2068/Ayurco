import { NextResponse } from "next/server";
import { revalidateCatalogCache } from "@/lib/catalog";
import { mapDbBlogToBlog, type DbBlogRow } from "@/lib/catalog-mappers";
import { requireAdminApi } from "@/lib/supabase/auth";
import { blogInputSchema } from "@/lib/validation/catalog";

const SELECT_COLUMNS =
  "slug, title, subtitle, category, published_date, read_time, author, cover_image, cover_image_storage_path, cover_alt, summary, key_takeaways, sections, comparison_table, related_category_slug, related_product_name, sort_order, status, created_at, updated_at";

export async function GET(request: Request) {
  const auth = await requireAdminApi(request);
  if (!auth.ok) return auth.response;

  const { data, error } = await auth.ctx.supabase
    .from("blogs")
    .select(SELECT_COLUMNS)
    .order("sort_order", { ascending: true })
    .order("updated_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    blogs: ((data ?? []) as DbBlogRow[]).map(mapDbBlogToBlog),
  });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi(request);
  if (!auth.ok) return auth.response;

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = blogInputSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Validation failed." },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const { data, error } = await auth.ctx.supabase
    .from("blogs")
    .insert({
      slug: input.slug,
      title: input.title,
      subtitle: input.subtitle,
      category: input.category,
      published_date: input.publishedDate,
      read_time: input.readTime,
      author: input.author,
      cover_image: input.coverImage || "/images/brand/background-scene.webp",
      cover_image_storage_path: input.coverImageStoragePath || null,
      cover_alt: input.coverAlt || input.title,
      summary: input.summary,
      key_takeaways: input.keyTakeaways,
      sections: input.sections,
      comparison_table: input.comparisonTable ?? null,
      related_category_slug: input.relatedCategorySlug || null,
      related_product_name: input.relatedProductName || null,
      sort_order: input.sortOrder,
      status: input.status,
    })
    .select(SELECT_COLUMNS)
    .single();

  if (error) {
    const statusCode = error.code === "23505" ? 409 : 400;
    return NextResponse.json(
      {
        error:
          error.code === "23505"
            ? "A blog article with this slug already exists."
            : error.message,
      },
      { status: statusCode }
    );
  }

  revalidateCatalogCache();
  return NextResponse.json(
    { blog: mapDbBlogToBlog(data as DbBlogRow) },
    { status: 201 }
  );
}
