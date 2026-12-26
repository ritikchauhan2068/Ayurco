import { NextResponse } from "next/server";
import { revalidateCatalogCache } from "@/lib/catalog";
import { mapDbReviewToReview, type DbReviewRow } from "@/lib/catalog-mappers";
import { requireAdminApi } from "@/lib/supabase/auth";
import { reviewInputSchema } from "@/lib/validation/catalog";

const SELECT_COLUMNS =
  "id, author, label, quote, product_mentioned, rating, sort_order, status, created_at, updated_at";

export async function GET(request: Request) {
  const auth = await requireAdminApi(request);
  if (!auth.ok) return auth.response;

  const { data, error } = await auth.ctx.supabase
    .from("reviews")
    .select(SELECT_COLUMNS)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    reviews: ((data ?? []) as DbReviewRow[]).map(mapDbReviewToReview),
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

  const parsed = reviewInputSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Validation failed." },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const { data, error } = await auth.ctx.supabase
    .from("reviews")
    .insert({
      author: input.author,
      label: input.label,
      quote: input.quote,
      product_mentioned: input.productMentioned || null,
      rating: input.rating,
      sort_order: input.sortOrder,
      status: input.status,
    })
    .select(SELECT_COLUMNS)
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  revalidateCatalogCache();
  return NextResponse.json(
    { review: mapDbReviewToReview(data as DbReviewRow) },
    { status: 201 }
  );
}
