import { NextResponse } from "next/server";
import { revalidateCatalogCache } from "@/lib/catalog";
import { mapDbBlogToBlog, type DbBlogRow } from "@/lib/catalog-mappers";
import { requireAdminApi } from "@/lib/supabase/auth";
import {
  PRODUCT_IMAGES_BUCKET,
  isSafeStoragePath,
} from "@/lib/supabase/config";
import { blogUpdateSchema, slugPattern } from "@/lib/validation/catalog";

interface RouteParams {
  params: Promise<{ slug: string }>;
}

const SELECT_COLUMNS =
  "slug, title, subtitle, category, published_date, read_time, author, cover_image, cover_image_storage_path, cover_alt, summary, key_takeaways, sections, comparison_table, related_category_slug, related_product_name, sort_order, status, created_at, updated_at";

export async function GET(request: Request, { params }: RouteParams) {
  const auth = await requireAdminApi(request);
  if (!auth.ok) return auth.response;

  const { slug } = await params;
  if (!slugPattern.test(slug)) {
    return NextResponse.json({ error: "Invalid blog slug." }, { status: 400 });
  }

  const { data, error } = await auth.ctx.supabase
    .from("blogs")
    .select(SELECT_COLUMNS)
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  if (!data) {
    return NextResponse.json({ error: "Blog article not found." }, { status: 404 });
  }

  return NextResponse.json({
    blog: mapDbBlogToBlog(data as DbBlogRow),
  });
}

export async function PATCH(request: Request, { params }: RouteParams) {
  const auth = await requireAdminApi(request);
  if (!auth.ok) return auth.response;

  const { slug } = await params;
  if (!slugPattern.test(slug)) {
    return NextResponse.json({ error: "Invalid blog slug." }, { status: 400 });
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = blogUpdateSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Validation failed." },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const updates: Record<string, unknown> = {};
  if (input.title !== undefined) updates.title = input.title;
  if (input.subtitle !== undefined) updates.subtitle = input.subtitle;
  if (input.category !== undefined) updates.category = input.category;
  if (input.publishedDate !== undefined) updates.published_date = input.publishedDate;
  if (input.readTime !== undefined) updates.read_time = input.readTime;
  if (input.author !== undefined) updates.author = input.author;
  if (input.coverImage !== undefined) {
    updates.cover_image = input.coverImage || "/images/brand/background-scene.webp";
  }
  if (input.coverImageStoragePath !== undefined) {
    updates.cover_image_storage_path = input.coverImageStoragePath || null;
  }
  if (input.coverAlt !== undefined) updates.cover_alt = input.coverAlt;
  if (input.summary !== undefined) updates.summary = input.summary;
  if (input.keyTakeaways !== undefined) updates.key_takeaways = input.keyTakeaways;
  if (input.sections !== undefined) updates.sections = input.sections;
  if (input.comparisonTable !== undefined) {
    updates.comparison_table = input.comparisonTable ?? null;
  }
  if (input.relatedCategorySlug !== undefined) {
    updates.related_category_slug = input.relatedCategorySlug || null;
  }
  if (input.relatedProductName !== undefined) {
    updates.related_product_name = input.relatedProductName || null;
  }
  if (input.sortOrder !== undefined) updates.sort_order = input.sortOrder;
  if (input.status !== undefined) updates.status = input.status;

  if (Object.keys(updates).length === 0) {
    return NextResponse.json(
      { error: "No valid fields provided to update." },
      { status: 400 }
    );
  }

  const { data, error } = await auth.ctx.supabase
    .from("blogs")
    .update(updates)
    .eq("slug", slug)
    .select(SELECT_COLUMNS)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  if (!data) {
    return NextResponse.json({ error: "Blog article not found." }, { status: 404 });
  }

  revalidateCatalogCache();
  return NextResponse.json({
    blog: mapDbBlogToBlog(data as DbBlogRow),
  });
}

export async function DELETE(request: Request, { params }: RouteParams) {
  const auth = await requireAdminApi(request);
  if (!auth.ok) return auth.response;

  const { slug } = await params;
  if (!slugPattern.test(slug)) {
    return NextResponse.json({ error: "Invalid blog slug." }, { status: 400 });
  }

  const { data: existing, error: fetchErr } = await auth.ctx.supabase
    .from("blogs")
    .select("slug, cover_image_storage_path")
    .eq("slug", slug)
    .maybeSingle();

  if (fetchErr) {
    return NextResponse.json({ error: fetchErr.message }, { status: 500 });
  }
  if (!existing) {
    return NextResponse.json({ error: "Blog article not found." }, { status: 404 });
  }

  const { error } = await auth.ctx.supabase
    .from("blogs")
    .delete()
    .eq("slug", slug);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  if (isSafeStoragePath(existing.cover_image_storage_path)) {
    await auth.ctx.supabase.storage
      .from(PRODUCT_IMAGES_BUCKET)
      .remove([existing.cover_image_storage_path]);
  }

  revalidateCatalogCache();
  return NextResponse.json({ ok: true, slug });
}
