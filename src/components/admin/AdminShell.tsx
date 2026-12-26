"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  PlusCircle,
  FolderTree,
  MessageSquareQuote,
  BookOpen,
  ExternalLink,
  LogOut,
  Menu,
  X,
  ShieldCheck,
} from "lucide-react";

interface AdminShellProps {
  adminEmail: string;
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/products", label: "Products", icon: Package, exact: true },
  {
    href: "/admin/products/new",
    label: "Add Product",
    icon: PlusCircle,
    exact: true,
  },
  {
    href: "/admin/categories",
    label: "Categories",
    icon: FolderTree,
    exact: true,
  },
  {
    href: "/admin/reviews",
    label: "Reviews",
    icon: MessageSquareQuote,
    exact: true,
  },
  {
    href: "/admin/blogs",
    label: "Blogs",
    icon: BookOpen,
    exact: true,
  },
];

export default function AdminShell({ adminEmail, children }: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const isActive = (href: string, exact: boolean) => {
    const cleanPath = (pathname ?? "").replace(/\/$/, "") || "/";
    const cleanHref = href.replace(/\/$/, "") || "/";
    if (exact) {
      if (cleanHref === "/admin/products") {
        return (
          cleanPath === "/admin/products" ||
          /^\/admin\/products\/[^/]+\/edit$/.test(cleanPath)
        );
      }
      if (cleanHref === "/admin/blogs") {
        return (
          cleanPath === "/admin/blogs" ||
          cleanPath === "/admin/blogs/new" ||
          /^\/admin\/blogs\/[^/]+\/edit$/.test(cleanPath)
        );
      }
      return cleanPath === cleanHref;
    }
    return cleanPath.startsWith(cleanHref);
  };

  async function handleSignOut() {
    setSigningOut(true);
    try {
      await fetch("/api/admin/auth/logout/", { method: "POST" });
    } finally {
      router.push("/admin/login");
      router.refresh();
    }
  }

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#112f22] text-[#fbf9f3]">
      <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
        <Link
          href="/admin"
          className="flex flex-col gap-0.5 focus:outline-none"
          onClick={() => setMobileOpen(false)}
        >
          <span className="font-serif text-xl font-semibold tracking-tight text-[#fbf9f3]">
            Ayurco Pharma
          </span>
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#c9a24b]">
            Catalog Console
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="rounded-md p-1.5 text-[#fbf9f3]/75 transition hover:bg-white/10 hover:text-white lg:hidden"
          aria-label="Close navigation menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-5" aria-label="Admin Navigation">
        {NAV_ITEMS.map(({ href, label, icon: Icon, exact }) => {
          const active = isActive(href, exact);
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition ${
                active
                  ? "bg-[#1a4332] text-[#fbf9f3] shadow-sm ring-1 ring-[#c9a24b]/40"
                  : "text-[#fbf9f3]/75 hover:bg-white/5 hover:text-[#fbf9f3]"
              }`}
            >
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  active ? "text-[#c9a24b]" : "text-[#fbf9f3]/60"
                }`}
              />
              <span>{label}</span>
            </Link>
          );
        })}

        <div className="my-4 border-t border-white/10" />

        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium text-[#fbf9f3]/75 transition hover:bg-white/5 hover:text-[#fbf9f3]"
        >
          <ExternalLink className="h-4 w-4 shrink-0 text-[#fbf9f3]/60" />
          <span>View Storefront</span>
        </Link>
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="mb-3 flex items-start gap-2.5 rounded-lg bg-white/5 px-3 py-2.5">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a24b]" />
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-wider text-[#fbf9f3]/55">
              Authorized Admin
            </p>
            <p className="truncate text-xs font-medium text-[#fbf9f3]">
              {adminEmail}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          disabled={signingOut}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-xs font-medium text-[#fbf9f3]/85 transition hover:bg-white/10 hover:text-white disabled:opacity-50"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>{signingOut ? "Signing out..." : "Sign Out"}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#fbf9f3] text-[#112f22]">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#112f22]/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 h-full w-72 max-w-[82vw] shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-h-screen flex-col lg:pl-64">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-[#112f22]/10 bg-[#fbf9f3]/95 px-4 py-3 backdrop-blur-sm sm:px-6 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-[#112f22]/15 bg-white px-3 py-1.5 text-sm font-medium text-[#112f22]"
            aria-label="Open navigation menu"
          >
            <Menu className="h-4 w-4" />
            <span>Menu</span>
          </button>
          <span className="font-serif text-base font-semibold text-[#112f22]">
            Ayurco Admin
          </span>
          <Link
            href="/admin/products/new"
            className="rounded-lg bg-[#112f22] px-3 py-1.5 text-xs font-medium text-[#fbf9f3]"
          >
            + Add
          </Link>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
