"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, Lock, ShieldAlert } from "lucide-react";

interface AdminLoginFormProps {
  isConfigured: boolean;
  reason?: string;
}

export default function AdminLoginForm({
  isConfigured,
  reason,
}: AdminLoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(
    reason === "unauthorized"
      ? "That account is not authorized to access the Ayurco admin dashboard."
      : null
  );

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!isConfigured) return;

    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/admin/auth/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = (await res.json().catch(() => ({}))) as { error?: string };

      if (!res.ok) {
        setError(data.error ?? "Unable to sign in. Verify your credentials.");
        setSubmitting(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error while signing in. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#fbf9f3] px-4 py-12 text-[#112f22]">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9b7b2f]">
            Ayurco Pharma
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#112f22]">
            Catalog Administration
          </h1>
          <p className="mt-2 text-sm text-[#112f22]/70">
            Single-administrator portal for managing formulations, MOQ rules,
            and product media.
          </p>
        </div>

        <div className="rounded-2xl border border-[#112f22]/10 bg-white p-7 shadow-sm">
          {!isConfigured ? (
            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-[#c9a24b]/40 bg-[#fbf6e9] p-4 text-sm text-[#5c4614]">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#9b7b2f]" />
                <div className="space-y-1.5">
                  <p className="font-semibold text-[#112f22]">
                    Supabase Configuration Required
                  </p>
                  <p className="leading-relaxed text-[#112f22]/80">
                    The public website is currently serving the built-in static
                    catalogue safely. To enable admin sign-in and live catalog
                    editing, configure the required Supabase environment
                    variables and run the SQL migrations.
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-[#112f22]/[0.04] p-4 text-xs leading-relaxed text-[#112f22]/85">
                <p className="mb-2 font-semibold uppercase tracking-wider text-[#112f22]/70">
                  Required Environment Variables
                </p>
                <ul className="space-y-1 font-mono text-[11px]">
                  <li>NEXT_PUBLIC_SUPABASE_URL</li>
                  <li>NEXT_PUBLIC_SUPABASE_ANON_KEY</li>
                  <li>SUPABASE_SERVICE_ROLE_KEY (CLI migration only)</li>
                  <li>ADMIN_EMAIL</li>
                </ul>
              </div>

              <p className="text-xs leading-relaxed text-[#112f22]/65">
                Follow the step-by-step instructions in{" "}
                <span className="font-mono font-medium text-[#112f22]">
                  SUPABASE_SETUP.md
                </span>{" "}
                to apply migrations, create the single admin user, and seed all
                91 products.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
                >
                  Administrator Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@ayurco.com"
                  className="w-full rounded-lg border border-[#112f22]/20 bg-[#fbf9f3]/50 px-3.5 py-2.5 text-sm text-[#112f22] outline-none transition placeholder:text-[#112f22]/35 focus:border-[#112f22] focus:bg-white focus:ring-2 focus:ring-[#112f22]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
                >
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-lg border border-[#112f22]/20 bg-[#fbf9f3]/50 px-3.5 py-2.5 text-sm text-[#112f22] outline-none transition placeholder:text-[#112f22]/35 focus:border-[#112f22] focus:bg-white focus:ring-2 focus:ring-[#112f22]/10"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#112f22] px-4 py-2.5 text-sm font-medium text-[#fbf9f3] transition hover:bg-[#1a4332] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Lock className="h-4 w-4 text-[#c9a24b]" />
                <span>{submitting ? "Verifying..." : "Sign In Securely"}</span>
              </button>

              <p className="text-center text-xs text-[#112f22]/55">
                Public registration is disabled. Access is restricted to the
                configured administrator account only.
              </p>
            </form>
          )}
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#112f22]/70 transition hover:text-[#112f22]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Ayurco Pharma storefront</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
