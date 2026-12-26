import { NextResponse } from "next/server";
import { revalidateCatalogCache } from "@/lib/catalog";
import {
  mapDbProductToProduct,
  type DbProductRow,
} from "@/lib/catalog-mappers";
import { requireAdminApi } from "@/lib/supabase/auth";
import {
  PRODUCT_IMAGES_BUCKET,
  isSafeStoragePath,
} from "@/lib/supabase/config";
import { productUpdateSchema } from "@/lib/validation/catalog";

interface RouteParams {
  params: Promise<{ id: string }>;
}

const SELECT_COLUMNS =
  "id, slug, name, category_slug, category_name, subcategory, subcategory_name, description, image_url, secondary_image_url, image_storage_path, secondary_image_storage_path, pack_size, verified_note, featured, has_gold, aliases, moq_options, moq_label, bottle_packaging, status, seo_title, seo_description, image_alt, og_image_url, canonical_url_override, indexable, created_at, updated_at";

export async function GET(request: Request, { params }: RouteParams) {
  const auth = await requireAdminApi(request);
  if (!auth.ok) return auth.response;

  const { id } = await params;
  const { data, error } = await auth.ctx.supabase
    .from("products")
    .select(SELECT_COLUMNS)
    .eq("id", id)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  if (!data) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }

  return NextResponse.json({
    product: mapDbProductToProduct(data as DbProductRow),
  });
}

export async function PATCH(request: Request, { params }: RouteParams) {
  const auth = await requireAdminApi(request);
  if (!auth.ok) return auth.response;

  const { id } = await params;

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = productUpdateSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? "Validation failed.",
        issues: parsed.error.issues,
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const updates: Record<string, unknown> = {};
  if (input.slug !== undefined) updates.slug = input.slug;
  if (input.name !== undefined) updates.name = input.name;
  if (input.category !== undefined) updates.category_slug = input.category;
  if (input.categoryName !== undefined) updates.category_name = input.categoryName;
  if (input.subcategory !== undefined) updates.subcategory = input.subcategory || null;
  if (input.subcategoryName !== undefined) {
    updates.subcategory_name = input.subcategoryName || null;
  }
  if (input.description !== undefined) updates.description = input.description;
  if (input.image !== undefined) updates.image_url = input.image || null;
  if (input.secondaryImage !== undefined) {
    updates.secondary_image_url = input.secondaryImage || null;
  }
  if (input.imageStoragePath !== undefined) {
    updates.image_storage_path = input.imageStoragePath || null;
  }
  if (input.secondaryImageStoragePath !== undefined) {
    updates.secondary_image_storage_path = input.secondaryImageStoragePath || null;
  }
  if (input.packSize !== undefined) updates.pack_size = input.packSize || null;
  if (input.verifiedNote !== undefined) updates.verified_note = input.verifiedNote;
  if (input.featured !== undefined) updates.featured = input.featured;
  if (input.hasGold !== undefined) updates.has_gold = input.hasGold;
  if (input.aliases !== undefined) updates.aliases = input.aliases;
  if (input.moqOptions !== undefined) updates.moq_options = input.moqOptions;
  if (input.moqLabel !== undefined) updates.moq_label = input.moqLabel;
  if (input.bottlePackaging !== undefined) {
    updates.bottle_packaging =
      input.bottlePackaging && input.bottlePackaging.length > 0
        ? input.bottlePackaging
        : null;
  }
  if (input.status !== undefined) updates.status = input.status;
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
    .from("products")
    .update(updates)
    .eq("id", id)
    .select(SELECT_COLUMNS)
    .maybeSingle();

  if (error) {
    const statusCode = error.code === "23505" ? 409 : 400;
    return NextResponse.json(
      {
        error:
          error.code === "23505"
            ? "Another product already uses this slug."
            : error.message,
      },
      { status: statusCode }
    );
  }

  if (!data) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }

  revalidateCatalogCache();
  return NextResponse.json({
    product: mapDbProductToProduct(data as DbProductRow),
  });
}

export async function DELETE(request: Request, { params }: RouteParams) {
  const auth = await requireAdminApi(request);
  if (!auth.ok) return auth.response;

  const { id } = await params;

  const { data: existing, error: fetchErr } = await auth.ctx.supabase
    .from("products")
    .select("id, image_storage_path, secondary_image_storage_path")
    .eq("id", id)
    .maybeSingle();

  if (fetchErr) {
    return NextResponse.json({ error: fetchErr.message }, { status: 500 });
  }
  if (!existing) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }

  const { error: deleteErr } = await auth.ctx.supabase
    .from("products")
    .delete()
    .eq("id", id);

  if (deleteErr) {
    return NextResponse.json({ error: deleteErr.message }, { status: 400 });
  }

  // Safely clean up any Supabase Storage images belonging to this deleted product.
  const pathsToRemove = [
    existing.image_storage_path,
    existing.secondary_image_storage_path,
  ].filter((p): p is string => isSafeStoragePath(p));

  if (pathsToRemove.length > 0) {
    await auth.ctx.supabase.storage
      .from(PRODUCT_IMAGES_BUCKET)
      .remove(pathsToRemove);
  }

  revalidateCatalogCache();
  return NextResponse.json({ ok: true, id });
}
