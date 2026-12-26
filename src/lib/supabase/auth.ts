import type { User } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import {
  getAdminEmailAllowlist,
  isEmailInAllowlist,
  isSupabaseConfigured,
} from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export interface VerifiedAdminContext {
  user: User;
  supabase: NonNullable<Awaited<ReturnType<typeof createSupabaseServerClient>>>;
}

/**
 * Verifies the current request has a valid Supabase Auth session AND belongs to
 * the single authorized administrator (ADMIN_EMAIL allowlist and/or public.admin_users).
 * Uses auth.getUser() so the token is verified server-side against Supabase Auth.
 */
export async function getVerifiedAdmin(): Promise<VerifiedAdminContext | null> {
  if (!isSupabaseConfigured()) return null;

  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user || !user.email) return null;

  const allowlist = getAdminEmailAllowlist();
  if (allowlist.length > 0 && !isEmailInAllowlist(user.email)) {
    return null;
  }

  // Always verify presence in public.admin_users so database RLS and app auth agree.
  const { data: adminRow, error: adminErr } = await supabase
    .from("admin_users")
    .select("email, role")
    .ilike("email", user.email)
    .maybeSingle();

  if (adminErr) {
    // Only fail closed if table check errors (never fall open on errors).
    return null;
  }

  if (!adminRow || adminRow.role !== "admin") {
    return null;
  }

  return { user, supabase };
}

/**
 * Same-origin check for cookie-authenticated state-changing requests.
 */
export function isValidSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // Direct non-browser server requests / same-origin fetches without Origin
  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!host) return false;
  try {
    const originHost = new URL(origin).host;
    return originHost === host;
  } catch {
    return false;
  }
}

export async function requireAdminApi(
  request: Request
): Promise<
  | { ok: true; ctx: VerifiedAdminContext }
  | { ok: false; response: NextResponse }
> {
  if (!isSupabaseConfigured()) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          error:
            "Supabase is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, and ADMIN_EMAIL.",
        },
        { status: 503 }
      ),
    };
  }

  if (request.method !== "GET" && request.method !== "HEAD") {
    if (!isValidSameOrigin(request)) {
      return {
        ok: false,
        response: NextResponse.json(
          { error: "Cross-origin request rejected." },
          { status: 403 }
        ),
      };
    }
  }

  const ctx = await getVerifiedAdmin();
  if (!ctx) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Unauthorized. Authorized administrator sign-in required." },
        { status: 401 }
      ),
    };
  }

  return { ok: true, ctx };
}
