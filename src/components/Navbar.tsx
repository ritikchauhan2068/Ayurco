"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { COMPANY_INFO, buildWhatsAppUrl } from "@/data/company";
import { useCatalog } from "@/components/CatalogProvider";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/contract-manufacturing", label: "Manufacturing" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact Us" },
];

export function Navbar() {
  const { categories: CATEGORIES } = useCatalog();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopProductsOpen, setDesktopProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const phoneHref = `tel:${COMPANY_INFO.primaryPhoneRaw}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDesktopProductsOpen(false);
    setMobileProductsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setDesktopProductsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "bg-ivory-50 text-ink-900 border-b border-forest-800/12 shadow-sm"
          : "bg-ivory-50/95 text-ink-900 border-b border-forest-800/10"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          aria-label={`${COMPANY_INFO.name} Home`}
        >
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-gold-500/60 bg-ivory-50 p-0.5 shadow-sm">
            <Image
              src="/images/brand/logo.webp"
              alt={`${COMPANY_INFO.name} Logo`}
              fill
              sizes="88px"
              className="rounded-full object-cover"
              priority
            />
          </div>
          <div className="leading-tight">
            <span className="block font-serif text-lg font-semibold tracking-wide text-forest-950 sm:text-xl">
              {COMPANY_INFO.name}
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-gold-600">
              Since 1995 · Shastrokt Ayurveda
            </span>
          </div>
        </Link>

        {/* Desktop navigation — always stays visible across all scroll positions */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-3.5 md:flex lg:gap-6 xl:gap-7"
        >
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            if (item.href === "/products") {
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setDesktopProductsOpen(true)}
                  onMouseLeave={() => setDesktopProductsOpen(false)}
                >
                  <div className="flex items-center gap-1">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative shrink-0 whitespace-nowrap py-2 text-xs font-medium tracking-wide transition-colors lg:text-sm ${
                        active
                          ? "font-semibold text-forest-900"
                          : "text-ink-700 hover:text-forest-800"
                      }`}
                    >
                      {item.label}
                      {active && (
                        <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-forest-800" />
                      )}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={desktopProductsOpen}
                      aria-label="Toggle product categories menu"
                      onClick={() => setDesktopProductsOpen((prev) => !prev)}
                      className="rounded p-0.5 text-ink-600 transition-colors hover:text-forest-900"
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${
                          desktopProductsOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {desktopProductsOpen && (
                    <div className="absolute left-1/2 top-full z-50 w-[440px] -translate-x-1/2 pt-2">
                      <div className="rounded-2xl border border-forest-800/12 bg-ivory-50 p-4 shadow-xl">
                        <div className="mb-2.5 flex items-center justify-between border-b border-forest-800/10 pb-2">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-600">
                            {CATEGORIES.length} Product Categories
                          </span>
                          <Link
                            href="/products"
                            onClick={() => setDesktopProductsOpen(false)}
                            className="text-xs font-semibold text-forest-800 hover:text-gold-600"
                          >
                            View All →
                          </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-1.5">
                          {CATEGORIES.map((cat) => (
                            <Link
                              key={cat.slug}
                              href={`/products?category=${cat.slug}`}
                              onClick={() => setDesktopProductsOpen(false)}
                              className="rounded-xl px-3 py-2 transition-colors hover:bg-white hover:shadow-sm"
                            >
                              <span className="block text-xs font-semibold text-forest-950">
                                {cat.name}
                              </span>
                              <span className="block text-[10px] text-ink-500">
                                {cat.count} items · {cat.moqSummary}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative shrink-0 whitespace-nowrap py-2 text-xs font-medium tracking-wide transition-colors lg:text-sm ${
                  active
                    ? "text-forest-900 font-semibold"
                    : "text-ink-700 hover:text-forest-800"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-forest-800" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex lg:gap-3">
          <a
            href={phoneHref}
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-xs font-semibold tracking-wide text-forest-900 transition-colors hover:text-forest-700 lg:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{COMPANY_INFO.primaryPhone}</span>
          </a>
          <a
            href={buildWhatsAppUrl({ topic: "general" })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-forest-800 px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory-50 shadow-sm transition-all hover:bg-forest-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 lg:px-4"
          >
            <MessageCircle
              className="h-3.5 w-3.5 text-gold-300"
              aria-hidden="true"
            />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest-800/15 text-forest-900 transition-colors hover:bg-ivory-200/70 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-forest-800/10 bg-ivory-50 px-4 pb-6 pt-4 text-ink-900 shadow-xl md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (item.href === "/products") {
                return (
                  <div key={item.href} className="space-y-1">
                    <div className="flex items-center gap-1">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex min-h-[44px] flex-1 items-center justify-between rounded-xl px-4 py-2.5 text-base font-medium transition-colors ${
                          active
                            ? "bg-forest-800 text-ivory-50"
                            : "text-ink-900 hover:bg-ivory-200"
                        }`}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <span className="h-2 w-2 rounded-full bg-gold-400" />
                        )}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileProductsOpen((prev) => !prev)}
                        aria-expanded={mobileProductsOpen}
                        aria-label="Show product categories"
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-forest-800/15 bg-white text-forest-900"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            mobileProductsOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                    {mobileProductsOpen && (
                      <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-forest-800/10 bg-white p-2.5">
                        {CATEGORIES.map((cat) => (
                          <Link
                            key={cat.slug}
                            href={`/products?category=${cat.slug}`}
                            onClick={() => setMobileOpen(false)}
                            className="rounded-lg px-2.5 py-2 text-xs font-semibold text-forest-950 hover:bg-ivory-100"
                          >
                            {cat.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-base font-medium transition-colors ${
                    active
                      ? "bg-forest-800 text-ivory-50"
                      : "text-ink-900 hover:bg-ivory-200"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="h-2 w-2 rounded-full bg-gold-400" />
                  )}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-forest-800/10 pt-4">
            <a
              href={phoneHref}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-forest-800/20 bg-ivory-100 px-3 py-2.5 text-sm font-semibold text-forest-900"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call Us</span>
            </a>
            <a
              href={buildWhatsAppUrl({ topic: "general" })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-forest-800 px-3 py-2.5 text-sm font-semibold text-ivory-50"
            >
              <MessageCircle
                className="h-4 w-4 text-gold-300"
                aria-hidden="true"
              />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
