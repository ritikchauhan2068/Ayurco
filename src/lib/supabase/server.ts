import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { getPublicSupabaseConfig } from "@/lib/supabase/config";

/**
 * Stateless public read-only client for cached SSR/SSG queries (no cookies required).
 * Reads only publicly allowed rows via Supabase RLS (published products & categories).
 */
export function createSupabasePublicClient() {
  const config = getPublicSupabaseConfig();
  if (!config) return null;
  return createClient(config.url, config.anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

/**
 * Request-scoped SSR client bound to Next.js cookies for authenticated admin operations.
 * All queries run under the authenticated user's JWT so PostgreSQL RLS policies remain active.
 */
export async function createSupabaseServerClient() {
  const config = getPublicSupabaseConfig();
  if (!config) return null;

  const cookieStore = await cookies();

  return createServerClient(config.url, config.anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Called from a Server Component where cookie mutation is ignored;
          // middleware handles refreshing session cookies on /admin routes.
        }
      },
    },
  });
}
