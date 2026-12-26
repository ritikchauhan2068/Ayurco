import { NextResponse } from "next/server";
import { revalidateCatalogCache } from "@/lib/catalog";
import { mapDbReviewToReview, type DbReviewRow } from "@/lib/catalog-mappers";
import { requireAdminApi } from "@/lib/supabase/auth";
import { reviewUpdateSchema } from "@/lib/validation/catalog";

interface RouteParams {
  params: Promise<{ id: string }>;
}

const SELECT_COLUMNS =
  "id, author, label, quote, product_mentioned, rating, sort_order, status, created_at, updated_at";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function GET(request: Request, { params }: RouteParams) {
  const auth = await requireAdminApi(request);
  if (!auth.ok) return auth.response;

  const { id } = await params;
  if (!UUID_PATTERN.test(id)) {
    return NextResponse.json({ error: "Invalid review ID." }, { status: 400 });
  }

  const { data, error } = await auth.ctx.supabase
    .from("reviews")
    .select(SELECT_COLUMNS)
    .eq("id", id)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  if (!data) {
    return NextResponse.json({ error: "Review not found." }, { status: 404 });
  }

  return NextResponse.json({
    review: mapDbReviewToReview(data as DbReviewRow),
  });
}

export async function PATCH(request: Request, { params }: RouteParams) {
  const auth = await requireAdminApi(request);
  if (!auth.ok) return auth.response;

  const { id } = await params;
  if (!UUID_PATTERN.test(id)) {
    return NextResponse.json({ error: "Invalid review ID." }, { status: 400 });
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = reviewUpdateSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Validation failed." },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const updates: Record<string, unknown> = {};
  if (input.author !== undefined) updates.author = input.author;
  if (input.label !== undefined) updates.label = input.label;
  if (input.quote !== undefined) updates.quote = input.quote;
  if (input.productMentioned !== undefined) {
    updates.product_mentioned = input.productMentioned || null;
  }
  if (input.rating !== undefined) updates.rating = input.rating;
  if (input.sortOrder !== undefined) updates.sort_order = input.sortOrder;
  if (input.status !== undefined) updates.status = input.status;

  if (Object.keys(updates).length === 0) {
    return NextResponse.json(
      { error: "No valid fields provided to update." },
      { status: 400 }
    );
  }

  const { data, error } = await auth.ctx.supabase
    .from("reviews")
    .update(updates)
    .eq("id", id)
    .select(SELECT_COLUMNS)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  if (!data) {
    return NextResponse.json({ error: "Review not found." }, { status: 404 });
  }

  revalidateCatalogCache();
  return NextResponse.json({
    review: mapDbReviewToReview(data as DbReviewRow),
  });
}

export async function DELETE(request: Request, { params }: RouteParams) {
  const auth = await requireAdminApi(request);
  if (!auth.ok) return auth.response;

  const { id } = await params;
  if (!UUID_PATTERN.test(id)) {
    return NextResponse.json({ error: "Invalid review ID." }, { status: 400 });
  }

  const { data: existing, error: fetchErr } = await auth.ctx.supabase
    .from("reviews")
    .select("id")
    .eq("id", id)
    .maybeSingle();

  if (fetchErr) {
    return NextResponse.json({ error: fetchErr.message }, { status: 500 });
  }
  if (!existing) {
    return NextResponse.json({ error: "Review not found." }, { status: 404 });
  }

  const { error } = await auth.ctx.supabase
    .from("reviews")
    .delete()
    .eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  revalidateCatalogCache();
  return NextResponse.json({ ok: true, id });
}
