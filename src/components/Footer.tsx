"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { COMPANY_INFO, buildWhatsAppUrl } from "@/data/company";
import { useCatalog } from "@/components/CatalogProvider";

export function Footer() {
  const { categories: CATEGORIES } = useCatalog();
  const phoneHref = `tel:${COMPANY_INFO.primaryPhoneRaw}`;

  return (
    <footer className="bg-forest-950 text-ivory-100 border-t border-gold-500/25">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-24 sm:px-6 lg:px-8 lg:pb-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3.5">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-gold-400/60 bg-ivory-50 p-0.5">
                <Image
                  src="/images/brand/logo.webp"
                  alt={`${COMPANY_INFO.name} Logo`}
                  fill
                  sizes="48px"
                  className="rounded-full object-cover"
                />
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-ivory-50">
                  {COMPANY_INFO.name}
                </p>
                <p className="text-xs uppercase tracking-[0.18em] text-gold-300">
                  Since 1995 · B2B Bulk Ayurveda
                </p>
              </div>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-ivory-200/80">
              Preserving ancient Ayurvedic wisdom while upholding disciplined
              modern quality assurance. Direct-factory B2B wholesale and
              contract manufacturing from 1 kg minimum to unlimited scale since
              1995.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl({ topic: "general" })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-forest-950 transition-colors hover:bg-gold-400"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
              <a
                href={COMPANY_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Ayurco Pharma on Instagram"
                className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/30 px-3.5 py-2 text-xs font-medium text-ivory-100 transition-colors hover:border-gold-400 hover:text-gold-300"
              >
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{COMPANY_INFO.social.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h2 className="font-serif text-base font-semibold tracking-wide text-gold-300">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory-200/80">
              <li>
                <Link href="/" className="hover:text-gold-300 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-gold-300 transition-colors"
                >
                  About Us &amp; Heritage
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="hover:text-gold-300 transition-colors"
                >
                  Product Catalogue
                </Link>
              </li>
              <li>
                <Link
                  href="/contract-manufacturing"
                  className="hover:text-gold-300 transition-colors"
                >
                  Manufacturing
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-gold-300 transition-colors"
                >
                  Ayurvedic Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-gold-300 transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Category Links */}
          <div className="lg:col-span-3">
            <h2 className="font-serif text-base font-semibold tracking-wide text-gold-300">
              Formulations
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-ivory-200/80">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/products?category=${cat.slug}`}
                    className="hover:text-gold-300 transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/products"
                  className="font-medium text-gold-300 hover:text-gold-400 transition-colors"
                >
                  All 350+ Products →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-3 text-sm text-ivory-200/85">
            <h2 className="font-serif text-base font-semibold tracking-wide text-gold-300">
              Connect With Us
            </h2>
            <div className="flex items-start gap-2.5 pt-1">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-gold-400"
                aria-hidden="true"
              />
              <p className="leading-relaxed">{COMPANY_INFO.address}</p>
            </div>
            <div className="flex items-start gap-2.5">
              <Phone
                className="mt-0.5 h-4 w-4 shrink-0 text-gold-400"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <a
                  href={phoneHref}
                  className="block font-medium text-ivory-50 hover:text-gold-300"
                >
                  {COMPANY_INFO.primaryPhone} (WhatsApp)
                </a>
                <p className="text-xs text-ivory-200/70">
                  {COMPANY_INFO.phones.slice(0, 3).join(" · ")}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Mail
                className="mt-0.5 h-4 w-4 shrink-0 text-gold-400"
                aria-hidden="true"
              />
              <div className="space-y-1">
                {COMPANY_INFO.emails.map((addr) => (
                  <a
                    key={addr}
                    href={`mailto:${addr}`}
                    className="block hover:text-gold-300 transition-colors break-all"
                  >
                    {addr}
                  </a>
                ))}
              </div>
            </div>
            <div className="pt-1">
              <a
                href={COMPANY_INFO.social.whatsappChannel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-gold-300 underline decoration-gold-400/40 underline-offset-4 hover:text-gold-200"
              >
                Follow Official WhatsApp Channel →
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-ivory-100/10 pt-6 text-xs text-ivory-200/65 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.</p>
          <p>
            <a
              href="https://wa.me/916397509639"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-gold-300 underline decoration-gold-400/40 underline-offset-4 transition-colors hover:text-gold-200"
            >
              Created By - Ritik Chauhan
            </a>
          </p>
          <p>Rooted in Tradition. Committed to Purity.</p>
        </div>
      </div>
    </footer>
  );
}
