import { NextResponse } from "next/server";
import { revalidateCatalogCache } from "@/lib/catalog";
import {
  mapDbCategoryToCategory,
  mapDbSubcategoryToSubcategory,
  type DbCategoryRow,
  type DbSubcategoryRow,
} from "@/lib/catalog-mappers";
import { requireAdminApi } from "@/lib/supabase/auth";
import { categoryInputSchema } from "@/lib/validation/catalog";

export async function GET(request: Request) {
  const auth = await requireAdminApi(request);
  if (!auth.ok) return auth.response;

  const [catRes, subRes, prodCountRes] = await Promise.all([
    auth.ctx.supabase
      .from("categories")
      .select(
        "id, slug, name, hindi_name, description, image_url, image_storage_path, moq_summary, sort_order, seo_title, seo_description, image_alt, og_image_url, canonical_url_override, indexable, created_at, updated_at"
      )
      .order("sort_order", { ascending: true })
      .order("name", { ascending: true }),
    auth.ctx.supabase
      .from("subcategories")
      .select(
        "slug, category_slug, name, hindi_name, description, image_url, sort_order"
      )
      .order("sort_order", { ascending: true }),
    auth.ctx.supabase.from("products").select("category_slug"),
  ]);

  if (catRes.error || subRes.error || prodCountRes.error) {
    const err = catRes.error || subRes.error || prodCountRes.error;
    return NextResponse.json(
      { error: err?.message ?? "Failed to load categories." },
      { status: 500 }
    );
  }

  const counts = new Map<string, number>();
  for (const row of prodCountRes.data ?? []) {
    const slug = (row as { category_slug: string }).category_slug;
    counts.set(slug, (counts.get(slug) ?? 0) + 1);
  }

  return NextResponse.json({
    categories: ((catRes.data ?? []) as DbCategoryRow[]).map((c) =>
      mapDbCategoryToCategory(c, counts)
    ),
    subcategories: ((subRes.data ?? []) as DbSubcategoryRow[]).map(
      mapDbSubcategoryToSubcategory
    ),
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

  const parsed = categoryInputSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Validation failed." },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const { data, error } = await auth.ctx.supabase
    .from("categories")
    .insert({
      id: input.slug,
      slug: input.slug,
      name: input.name,
      hindi_name: input.hindiName ?? "",
      description: input.description ?? "",
      image_url: input.image || "/images/brand/background-scene.webp",
      image_storage_path: input.imageStoragePath || null,
      moq_summary: input.moqSummary,
      sort_order: input.sortOrder,
      seo_title: input.seoTitle || null,
      seo_description: input.seoDescription || null,
      image_alt: input.imageAlt || null,
      og_image_url: input.ogImage || null,
      canonical_url_override: input.canonicalUrlOverride || null,
      indexable: input.indexable,
    })
    .select(
      "id, slug, name, hindi_name, description, image_url, image_storage_path, moq_summary, sort_order, seo_title, seo_description, image_alt, og_image_url, canonical_url_override, indexable, created_at, updated_at"
    )
    .single();

  if (error) {
    const statusCode = error.code === "23505" ? 409 : 400;
    return NextResponse.json(
      {
        error:
          error.code === "23505"
            ? "A category with this slug already exists."
            : error.message,
      },
      { status: statusCode }
    );
  }

  revalidateCatalogCache();
  return NextResponse.json(
    { category: mapDbCategoryToCategory(data as DbCategoryRow, new Map()) },
    { status: 201 }
  );
}
