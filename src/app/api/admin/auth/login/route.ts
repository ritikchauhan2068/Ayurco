import { NextResponse } from "next/server";
import { z } from "zod";
import { isValidSameOrigin } from "@/lib/supabase/auth";
import {
  getAdminEmailAllowlist,
  isEmailInAllowlist,
  isSupabaseConfigured,
} from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(6, "Password is required."),
});

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        error:
          "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, and ADMIN_EMAIL.",
      },
      { status: 503 }
    );
  }

  if (!isValidSameOrigin(request)) {
    return NextResponse.json(
      { error: "Cross-origin request rejected." },
      { status: 403 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid credentials format." },
      { status: 400 }
    );
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase client unavailable." },
      { status: 503 }
    );
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error || !data.user?.email) {
    return NextResponse.json(
      { error: "Invalid email or password." },
      { status: 401 }
    );
  }

  // Enforce single-admin email allowlist when configured.
  const allowlist = getAdminEmailAllowlist();
  if (allowlist.length > 0 && !isEmailInAllowlist(data.user.email)) {
    await supabase.auth.signOut();
    return NextResponse.json(
      { error: "This account is not authorized to access the Ayurco admin panel." },
      { status: 403 }
    );
  }

  // Verify membership in public.admin_users table (agrees with PostgreSQL RLS).
  const { data: adminRow, error: adminErr } = await supabase
    .from("admin_users")
    .select("email, role")
    .ilike("email", data.user.email)
    .maybeSingle();

  if (adminErr || !adminRow || adminRow.role !== "admin") {
    await supabase.auth.signOut();
    return NextResponse.json(
      {
        error:
          "Account signed in, but is not registered in public.admin_users. Add this email to public.admin_users in Supabase SQL Editor.",
      },
      { status: 403 }
    );
  }

  return NextResponse.json({
    ok: true,
    user: {
      id: data.user.id,
      email: data.user.email,
    },
  });
}
