import { redirect } from "next/navigation";
import AdminLoginForm from "@/components/admin/AdminLoginForm";
import { getVerifiedAdmin } from "@/lib/supabase/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const dynamic = "force-dynamic";

interface AdminLoginPageProps {
  searchParams: Promise<{ reason?: string; setup?: string }>;
}

export default async function AdminLoginPage({
  searchParams,
}: AdminLoginPageProps) {
  const configured = isSupabaseConfigured();
  if (configured) {
    const ctx = await getVerifiedAdmin();
    if (ctx) {
      redirect("/admin");
    }
  }

  const params = await searchParams;
  return (
    <AdminLoginForm isConfigured={configured} reason={params.reason} />
  );
}
