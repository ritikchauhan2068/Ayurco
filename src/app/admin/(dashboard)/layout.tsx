import { redirect } from "next/navigation";
import AdminShell from "@/components/admin/AdminShell";
import { getVerifiedAdmin } from "@/lib/supabase/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const dynamic = "force-dynamic";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!isSupabaseConfigured()) {
    redirect("/admin/login?setup=required");
  }

  const ctx = await getVerifiedAdmin();
  if (!ctx || !ctx.user.email) {
    redirect("/admin/login");
  }

  return <AdminShell adminEmail={ctx.user.email}>{children}</AdminShell>;
}
