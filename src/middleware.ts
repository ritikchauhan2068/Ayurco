import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import {
  getAdminEmailAllowlist,
  getPublicSupabaseConfig,
  isEmailInAllowlist,
} from "@/lib/supabase/config";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLoginPage = pathname === "/admin/login" || pathname === "/admin/login/";
  const isAdminPage = pathname.startsWith("/admin");

  const config = getPublicSupabaseConfig();
  if (!config) {
    // Allow /admin/login to render setup instructions when env vars are not yet set.
    if (isAdminPage && !isLoginPage) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = "/admin/login";
      loginUrl.searchParams.set("setup", "required");
      const redirectRes = NextResponse.redirect(loginUrl);
      redirectRes.headers.set("X-Robots-Tag", "noindex, nofollow");
      return redirectRes;
    }
    const nextRes = NextResponse.next();
    nextRes.headers.set("X-Robots-Tag", "noindex, nofollow");
    return nextRes;
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(config.url, config.anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        for (const { name, value } of cookiesToSet) {
          request.cookies.set(name, value);
        }
        response = NextResponse.next({ request });
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options);
        }
      },
    },
  });

  // Always verify user JWT server-side.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (isAdminPage && !isLoginPage) {
    const allowlist = getAdminEmailAllowlist();
    const emailAllowed =
      !user?.email || allowlist.length === 0 || isEmailInAllowlist(user.email);

    if (!user || !emailAllowed) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = "/admin/login";
      if (user && !emailAllowed) {
        loginUrl.searchParams.set("error", "unauthorized");
      }
      const redirectRes = NextResponse.redirect(loginUrl);
      redirectRes.headers.set("X-Robots-Tag", "noindex, nofollow");
      return redirectRes;
    }
  }

  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
