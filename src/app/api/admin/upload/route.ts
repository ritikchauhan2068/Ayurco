import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/auth";
import {
  PRODUCT_IMAGES_BUCKET,
  isSafeStoragePath,
} from "@/lib/supabase/config";
import { slugPattern, validateImageUpload } from "@/lib/validation/catalog";

function sanitizeEntitySegment(raw: string): string {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return cleaned && slugPattern.test(cleaned) ? cleaned.slice(0, 80) : "item";
}

export async function POST(request: Request) {
  const auth = await requireAdminApi(request);
  if (!auth.ok) return auth.response;

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Expected multipart/form-data upload." },
      { status: 400 }
    );
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: "No image file provided." },
      { status: 400 }
    );
  }

  const rawEntityId = String(formData.get("productId") ?? "new-product");
  const rawSlot = String(formData.get("slot") ?? "primary");
  const slot =
    rawSlot === "secondary" || rawSlot === "category" || rawSlot === "blog"
      ? rawSlot
      : "primary";
  const folder = sanitizeEntitySegment(rawEntityId);
  const oldStoragePathRaw = String(formData.get("replacePath") ?? "").trim();

  const arrayBuffer = await file.arrayBuffer();
  const bytes = new Uint8Array(arrayBuffer);
  const validation = validateImageUpload(file.type, file.size, bytes);

  if (!validation.ok) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  // Unique versioned filename avoids accidental overwriting and busts CDN caches cleanly on replace.
  const suffix = `${Date.now()}-${crypto.randomBytes(4).toString("hex")}`;
  const storagePath = `products/${folder}/${slot}-${suffix}.${validation.ext}`;

  const { error: uploadErr } = await auth.ctx.supabase.storage
    .from(PRODUCT_IMAGES_BUCKET)
    .upload(storagePath, bytes, {
      contentType: file.type,
      cacheControl: "31536000",
      upsert: false,
    });

  if (uploadErr) {
    return NextResponse.json(
      { error: `Image upload failed: ${uploadErr.message}` },
      { status: 500 }
    );
  }

  const { data: urlData } = auth.ctx.supabase.storage
    .from(PRODUCT_IMAGES_BUCKET)
    .getPublicUrl(storagePath);

  // Safely delete the replaced storage object only after the new upload succeeds.
  if (oldStoragePathRaw && isSafeStoragePath(oldStoragePathRaw)) {
    await auth.ctx.supabase.storage
      .from(PRODUCT_IMAGES_BUCKET)
      .remove([oldStoragePathRaw]);
  }

  return NextResponse.json(
    {
      publicUrl: urlData.publicUrl,
      storagePath,
      slot,
    },
    { status: 201 }
  );
}

export async function DELETE(request: Request) {
  const auth = await requireAdminApi(request);
  if (!auth.ok) return auth.response;

  let body: { storagePath?: string };
  try {
    body = (await request.json()) as { storagePath?: string };
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const storagePath = body.storagePath?.trim() ?? "";
  if (!isSafeStoragePath(storagePath)) {
    return NextResponse.json(
      { error: "Invalid storage path." },
      { status: 400 }
    );
  }

  const { error } = await auth.ctx.supabase.storage
    .from(PRODUCT_IMAGES_BUCKET)
    .remove([storagePath]);

  if (error) {
    return NextResponse.json(
      { error: `Failed to remove image: ${error.message}` },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, storagePath });
}
