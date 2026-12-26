import { z } from "zod";
import {
  ALLOWED_IMAGE_MIME_TYPES,
  MAX_IMAGE_UPLOAD_BYTES,
  isSafeImageUrl,
  isSafeStoragePath,
} from "@/lib/supabase/config";

export const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const safeImageUrlSchema = z
  .string()
  .trim()
  .refine((val) => val === "" || isSafeImageUrl(val), {
    message: "Image URL must be a relative path (/...) or http(s) URL.",
  })
  .nullable()
  .optional();

export const safeStoragePathSchema = z
  .string()
  .trim()
  .refine((val) => val === "" || isSafeStoragePath(val), {
    message: "Invalid storage path.",
  })
  .nullable()
  .optional();

export const safeCanonicalUrlSchema = z
  .string()
  .trim()
  .max(400)
  .refine(
    (val) => {
      if (val === "") return true;
      if (val.startsWith("/") && !val.startsWith("//")) return true;
      try {
        const parsed = new URL(val);
        return parsed.protocol === "https:" || parsed.protocol === "http:";
      } catch {
        return false;
      }
    },
    {
      message: "Canonical URL must be a relative path (/...) or http(s) URL.",
    }
  )
  .nullable()
  .optional();

export const moqOptionSchema = z.object({
  id: z.string().trim().min(1).max(64),
  label: z.string().trim().min(1).max(120),
  unit: z.enum(["kg", "gm", "tablets", "bottles"]),
  unitLabel: z.string().trim().min(1).max(40),
  minQty: z.number().int().positive().max(1_000_000),
  hasUpperLimit: z.boolean().default(false),
  presets: z
    .array(z.number().int().positive().max(10_000_000))
    .min(1)
    .max(8),
  description: z.string().trim().max(300).optional(),
});

export const packagingOptionSchema = z.object({
  id: z.enum(["bottle-30", "bottle-40", "bottle-60", "bottle-80"]),
  label: z.string().trim().min(1).max(120),
  tabletsPerBottle: z.union([
    z.literal(30),
    z.literal(40),
    z.literal(60),
    z.literal(80),
  ]),
  minBottles: z.number().int().positive().max(1_000_000),
  presets: z
    .array(z.number().int().positive().max(10_000_000))
    .min(1)
    .max(8),
});

export const productInputSchema = z.object({
  id: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(slugPattern, "ID must be lowercase letters, numbers, and hyphens."),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(slugPattern, "Slug must be lowercase letters, numbers, and hyphens."),
  name: z.string().trim().min(2).max(160),
  category: z.string().trim().min(2).max(80).regex(slugPattern),
  categoryName: z.string().trim().min(1).max(120),
  subcategory: z.string().trim().max(80).nullable().optional(),
  subcategoryName: z.string().trim().max(120).nullable().optional(),
  description: z.string().trim().max(4000).optional().default(""),
  image: safeImageUrlSchema,
  secondaryImage: safeImageUrlSchema,
  imageStoragePath: safeStoragePathSchema,
  secondaryImageStoragePath: safeStoragePathSchema,
  packSize: z.string().trim().max(120).nullable().optional(),
  verifiedNote: z.string().trim().min(1).max(1000),
  featured: z.boolean().default(false),
  hasGold: z.boolean().default(false),
  aliases: z.array(z.string().trim().min(1).max(120)).max(20).default([]),
  moqOptions: z.array(moqOptionSchema).min(1).max(6),
  moqLabel: z.string().trim().min(1).max(180),
  bottlePackaging: z.array(packagingOptionSchema).max(4).nullable().optional(),
  status: z.enum(["published", "draft"]).default("published"),
  seoTitle: z.string().trim().max(120).nullable().optional(),
  seoDescription: z.string().trim().max(320).nullable().optional(),
  imageAlt: z.string().trim().max(240).nullable().optional(),
  ogImage: safeImageUrlSchema,
  canonicalUrlOverride: safeCanonicalUrlSchema,
  indexable: z.boolean().default(true),
});

export const productUpdateSchema = productInputSchema.partial().omit({ id: true });

export const categoryInputSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(slugPattern, "Slug must be lowercase letters, numbers, and hyphens."),
  name: z.string().trim().min(2).max(120),
  hindiName: z.string().trim().max(120).optional().default(""),
  description: z.string().trim().max(1000).optional().default(""),
  image: safeImageUrlSchema,
  imageStoragePath: safeStoragePathSchema,
  moqSummary: z.string().trim().min(1).max(120).default("MOQ: 1 kg+ Bulk"),
  sortOrder: z.number().int().min(0).max(9999).default(0),
  seoTitle: z.string().trim().max(120).nullable().optional(),
  seoDescription: z.string().trim().max(320).nullable().optional(),
  imageAlt: z.string().trim().max(240).nullable().optional(),
  ogImage: safeImageUrlSchema,
  canonicalUrlOverride: safeCanonicalUrlSchema,
  indexable: z.boolean().default(true),
});

export const categoryUpdateSchema = categoryInputSchema.partial().omit({ slug: true });

export const reviewInputSchema = z.object({
  author: z.string().trim().min(2).max(120),
  label: z.string().trim().min(2).max(160),
  quote: z.string().trim().min(5).max(1200),
  productMentioned: z.string().trim().max(160).nullable().optional(),
  rating: z.number().int().min(1).max(5).default(5),
  sortOrder: z.number().int().min(0).max(9999).default(0),
  status: z.enum(["published", "draft"]).default("published"),
});

export const reviewUpdateSchema = reviewInputSchema.partial();

export const blogSectionSchema = z.object({
  heading: z.string().trim().min(1).max(240),
  paragraphs: z.array(z.string().trim().min(1).max(4000)).min(1).max(30),
  highlightNote: z.string().trim().max(1000).optional(),
});

export const blogComparisonRowSchema = z.object({
  parameter: z.string().trim().min(1).max(200),
  optionA: z.string().trim().min(1).max(600),
  optionB: z.string().trim().min(1).max(600),
  optionC: z.string().trim().max(600).optional(),
});

export const blogComparisonTableSchema = z.object({
  title: z.string().trim().min(1).max(240),
  colALabel: z.string().trim().min(1).max(120),
  colBLabel: z.string().trim().min(1).max(120),
  colCLabel: z.string().trim().max(120).optional(),
  rows: z.array(blogComparisonRowSchema).min(1).max(30),
});

export const blogInputSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(3)
    .max(160)
    .regex(slugPattern, "Slug must be lowercase letters, numbers, and hyphens."),
  title: z.string().trim().min(3).max(240),
  subtitle: z.string().trim().max(500).default(""),
  category: z.enum([
    "Rasa Shastra & Formulations",
    "Formulation Comparisons",
    "Raw Material & Shodhana",
    "Quality & Bulk Buying",
  ]),
  publishedDate: z.string().trim().min(2).max(60),
  readTime: z.string().trim().min(2).max(40).default("5 min read"),
  author: z.string().trim().min(2).max(120).default("Ayurco Editorial Desk"),
  coverImage: safeImageUrlSchema,
  coverImageStoragePath: safeStoragePathSchema,
  coverAlt: z.string().trim().max(240).default(""),
  summary: z.string().trim().min(5).max(1200),
  keyTakeaways: z.array(z.string().trim().min(1).max(600)).max(20).default([]),
  sections: z.array(blogSectionSchema).min(1).max(30),
  comparisonTable: blogComparisonTableSchema.nullable().optional(),
  relatedCategorySlug: z.string().trim().max(80).nullable().optional(),
  relatedProductName: z.string().trim().max(160).nullable().optional(),
  sortOrder: z.number().int().min(0).max(9999).default(0),
  status: z.enum(["published", "draft"]).default("published"),
});

export const blogUpdateSchema = blogInputSchema.partial().omit({ slug: true });

export type ProductInput = z.infer<typeof productInputSchema>;
export type CategoryInput = z.infer<typeof categoryInputSchema>;
export type ReviewInput = z.infer<typeof reviewInputSchema>;
export type BlogInput = z.infer<typeof blogInputSchema>;

/**
 * Validates uploaded image MIME type, size, and file magic bytes (prevents disguised payloads).
 */
export function validateImageUpload(
  mimeType: string,
  size: number,
  bytes: Uint8Array
): { ok: true; ext: "webp" | "jpg" | "png" | "avif" } | { ok: false; error: string } {
  if (
    !ALLOWED_IMAGE_MIME_TYPES.includes(
      mimeType as (typeof ALLOWED_IMAGE_MIME_TYPES)[number]
    )
  ) {
    return {
      ok: false,
      error: "Only WebP, JPEG, PNG, and AVIF images are allowed.",
    };
  }
  if (size <= 0 || size > MAX_IMAGE_UPLOAD_BYTES) {
    return {
      ok: false,
      error: "Image file must be between 1 byte and 5 MB.",
    };
  }

  const isPng =
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47;
  const isJpeg =
    bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  const isWebp =
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50;
  const isAvif =
    bytes.length >= 12 &&
    bytes[4] === 0x66 &&
    bytes[5] === 0x74 &&
    bytes[6] === 0x79 &&
    bytes[7] === 0x70;

  if (mimeType === "image/png" && isPng) return { ok: true, ext: "png" };
  if (mimeType === "image/jpeg" && isJpeg) return { ok: true, ext: "jpg" };
  if (mimeType === "image/webp" && isWebp) return { ok: true, ext: "webp" };
  if (mimeType === "image/avif" && isAvif) return { ok: true, ext: "avif" };

  return {
    ok: false,
    error: "Uploaded file content does not match its declared image format.",
  };
}
