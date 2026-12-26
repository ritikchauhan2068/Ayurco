import { NextResponse } from "next/server";
import { revalidateCatalogCache } from "@/lib/catalog";
import {
  mapDbProductToProduct,
  type DbProductRow,
} from "@/lib/catalog-mappers";
import { requireAdminApi } from "@/lib/supabase/auth";
import { productInputSchema } from "@/lib/validation/catalog";

export async function GET(request: Request) {
  const auth = await requireAdminApi(request);
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim().toLowerCase() ?? "";
  const category = searchParams.get("category")?.trim() ?? "";
  const status = searchParams.get("status")?.trim() ?? "";

  let query = auth.ctx.supabase
    .from("products")
    .select(
      "id, slug, name, category_slug, category_name, subcategory, subcategory_name, description, image_url, secondary_image_url, image_storage_path, secondary_image_storage_path, pack_size, verified_note, featured, has_gold, aliases, moq_options, moq_label, bottle_packaging, status, seo_title, seo_description, image_alt, og_image_url, canonical_url_override, indexable, created_at, updated_at"
    )
    .order("updated_at", { ascending: false });

  if (category && category !== "all") {
    query = query.eq("category_slug", category);
  }
  if (status === "published" || status === "draft") {
    query = query.eq("status", status);
  }

  const { data, error } = await query;
  if (error) {
    return NextResponse.json(
      { error: `Failed to fetch products: ${error.message}` },
      { status: 500 }
    );
  }

  let products = ((data ?? []) as DbProductRow[]).map(mapDbProductToProduct);
  if (q) {
    products = products.filter((p) => {
      const hay = `${p.name} ${p.id} ${p.categoryName} ${p.subcategoryName ?? ""} ${(p.aliases ?? []).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }

  return NextResponse.json({ products });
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

  const parsed = productInputSchema.safeParse(rawBody);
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
  const payload = {
    id: input.id,
    slug: input.slug,
    name: input.name,
    category_slug: input.category,
    category_name: input.categoryName,
    subcategory: input.subcategory || null,
    subcategory_name: input.subcategoryName || null,
    description: input.description ?? "",
    image_url: input.image || null,
    secondary_image_url: input.secondaryImage || null,
    image_storage_path: input.imageStoragePath || null,
    secondary_image_storage_path: input.secondaryImageStoragePath || null,
    pack_size: input.packSize || null,
    verified_note: input.verifiedNote,
    featured: input.featured,
    has_gold: input.hasGold,
    aliases: input.aliases,
    moq_options: input.moqOptions,
    moq_label: input.moqLabel,
    bottle_packaging:
      input.bottlePackaging && input.bottlePackaging.length > 0
        ? input.bottlePackaging
        : null,
    status: input.status,
    seo_title: input.seoTitle || null,
    seo_description: input.seoDescription || null,
    image_alt: input.imageAlt || null,
    og_image_url: input.ogImage || null,
    canonical_url_override: input.canonicalUrlOverride || null,
    indexable: input.indexable,
  };

  const { data, error } = await auth.ctx.supabase
    .from("products")
    .insert(payload)
    .select(
      "id, slug, name, category_slug, category_name, subcategory, subcategory_name, description, image_url, secondary_image_url, image_storage_path, secondary_image_storage_path, pack_size, verified_note, featured, has_gold, aliases, moq_options, moq_label, bottle_packaging, status, seo_title, seo_description, image_alt, og_image_url, canonical_url_override, indexable, created_at, updated_at"
    )
    .single();

  if (error) {
    const statusCode = error.code === "23505" ? 409 : 400;
    return NextResponse.json(
      {
        error:
          error.code === "23505"
            ? "A product with this ID or slug already exists."
            : error.message,
      },
      { status: statusCode }
    );
  }

  revalidateCatalogCache();
  return NextResponse.json(
    { product: mapDbProductToProduct(data as DbProductRow) },
    { status: 201 }
  );
}
