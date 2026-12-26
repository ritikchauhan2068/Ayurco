import { NextResponse } from "next/server";
import { revalidateCatalogCache } from "@/lib/catalog";
import {
  mapDbCategoryToCategory,
  type DbCategoryRow,
} from "@/lib/catalog-mappers";
import { requireAdminApi } from "@/lib/supabase/auth";
import {
  PRODUCT_IMAGES_BUCKET,
  isSafeStoragePath,
} from "@/lib/supabase/config";
import { categoryUpdateSchema } from "@/lib/validation/catalog";

interface RouteParams {
  params: Promise<{ slug: string }>;
}

export async function PATCH(request: Request, { params }: RouteParams) {
  const auth = await requireAdminApi(request);
  if (!auth.ok) return auth.response;

  const { slug } = await params;

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = categoryUpdateSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Validation failed." },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const updates: Record<string, unknown> = {};
  if (input.name !== undefined) updates.name = input.name;
  if (input.hindiName !== undefined) updates.hindi_name = input.hindiName;
  if (input.description !== undefined) updates.description = input.description;
  if (input.image !== undefined) {
    updates.image_url = input.image || "/images/brand/background-scene.webp";
  }
  if (input.imageStoragePath !== undefined) {
    updates.image_storage_path = input.imageStoragePath || null;
  }
  if (input.moqSummary !== undefined) updates.moq_summary = input.moqSummary;
  if (input.sortOrder !== undefined) updates.sort_order = input.sortOrder;
  if (input.seoTitle !== undefined) updates.seo_title = input.seoTitle || null;
  if (input.seoDescription !== undefined) {
    updates.seo_description = input.seoDescription || null;
  }
  if (input.imageAlt !== undefined) updates.image_alt = input.imageAlt || null;
  if (input.ogImage !== undefined) updates.og_image_url = input.ogImage || null;
  if (input.canonicalUrlOverride !== undefined) {
    updates.canonical_url_override = input.canonicalUrlOverride || null;
  }
  if (input.indexable !== undefined) updates.indexable = input.indexable;

  if (Object.keys(updates).length === 0) {
    return NextResponse.json(
      { error: "No valid fields provided to update." },
      { status: 400 }
    );
  }

  const { data, error } = await auth.ctx.supabase
    .from("categories")
    .update(updates)
    .eq("slug", slug)
    .select(
      "id, slug, name, hindi_name, description, image_url, image_storage_path, moq_summary, sort_order, seo_title, seo_description, image_alt, og_image_url, canonical_url_override, indexable, created_at, updated_at"
    )
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  if (!data) {
    return NextResponse.json({ error: "Category not found." }, { status: 404 });
  }

  // Keep denormalized category_name synced on products when category is renamed.
  if (input.name !== undefined) {
    await auth.ctx.supabase
      .from("products")
      .update({ category_name: input.name })
      .eq("category_slug", slug);
  }

  const { count } = await auth.ctx.supabase
    .from("products")
    .select("id", { count: "exact", head: true })
    .eq("category_slug", slug);

  const counts = new Map<string, number>([[slug, count ?? 0]]);

  revalidateCatalogCache();
  return NextResponse.json({
    category: mapDbCategoryToCategory(data as DbCategoryRow, counts),
  });
}

export async function DELETE(request: Request, { params }: RouteParams) {
  const auth = await requireAdminApi(request);
  if (!auth.ok) return auth.response;

  const { slug } = await params;

  const { count } = await auth.ctx.supabase
    .from("products")
    .select("id", { count: "exact", head: true })
    .eq("category_slug", slug);

  if ((count ?? 0) > 0) {
    return NextResponse.json(
      {
        error: `Cannot delete this category while ${count} product(s) are assigned to it. Move or delete those products first.`,
      },
      { status: 409 }
    );
  }

  const { data: existing } = await auth.ctx.supabase
    .from("categories")
    .select("slug, image_storage_path")
    .eq("slug", slug)
    .maybeSingle();

  if (!existing) {
    return NextResponse.json({ error: "Category not found." }, { status: 404 });
  }

  const { error } = await auth.ctx.supabase
    .from("categories")
    .delete()
    .eq("slug", slug);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  if (isSafeStoragePath(existing.image_storage_path)) {
    await auth.ctx.supabase.storage
      .from(PRODUCT_IMAGES_BUCKET)
      .remove([existing.image_storage_path]);
  }

  revalidateCatalogCache();
  return NextResponse.json({ ok: true, slug });
}
