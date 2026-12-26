export const PRODUCT_IMAGES_BUCKET = "product-images";
export const MAX_IMAGE_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB
export const ALLOWED_IMAGE_MIME_TYPES = [
  "image/webp",
  "image/jpeg",
  "image/png",
  "image/avif",
] as const;

export function getPublicSupabaseConfig(): {
  url: string;
  anonKey: string;
} | null {
  const url = (
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.SUPABASE_URL
  )?.trim();
  const anonKey = (
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY
  )?.trim();
  if (!url || !anonKey) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
  } catch {
    return null;
  }
  return { url, anonKey };
}

export function isSupabaseConfigured(): boolean {
  return getPublicSupabaseConfig() !== null;
}

export function getAdminEmailAllowlist(): string[] {
  const raw = process.env.ADMIN_EMAIL?.trim() ?? "";
  if (!raw) return [];
  return raw
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export function isEmailInAllowlist(email?: string | null): boolean {
  if (!email) return false;
  const allowlist = getAdminEmailAllowlist();
  if (allowlist.length === 0) return false;
  return allowlist.includes(email.trim().toLowerCase());
}

/**
 * Validates that an image URL is either a relative app path (/images/...)
 * or an http(s) URL, blocking javascript:, data:, vbscript:, and protocol-relative URLs.
 */
export function isSafeImageUrl(url?: string | null): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return !trimmed.includes("..");
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function isSafeStoragePath(storagePath?: string | null): boolean {
  if (!storagePath) return false;
  const trimmed = storagePath.trim();
  if (!trimmed.startsWith("products/")) return false;
  if (trimmed.includes("..") || trimmed.includes("\\") || trimmed.startsWith("/")) {
    return false;
  }
  return /^[a-zA-Z0-9/_.-]+$/.test(trimmed);
}
