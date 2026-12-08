"use client";

import Image from "next/image";
import Link from "next/link";
import { m } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Quote,
  Sparkles,
  Star,
} from "lucide-react";
import { useState } from "react";
import { BotanicalDivider } from "@/components/BotanicalDivider";
import { ProductDetailModal } from "@/components/ProductDetailModal";
import { ProductFlashcards } from "@/components/ProductFlashcards";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import {
  COMPANY_INFO,
  DOSHAS,
  FOUNDER,
  TESTIMONIALS,
  WHY_CHOOSE_ITEMS,
  buildWhatsAppUrl,
} from "@/data/company";
import { CATEGORIES, type Product } from "@/data/products";

const MARQUEE_LABELS = [
  "Bhasma",
  "Vati-Gutika",
  "Guggul",
  "Parpati",
  "Churna",
  "Kupipakva Rasayan",
  "Ras Rasayan",
  "Loh-Mandur",
  "Pishti",
  "Pak-Avaleha",
  "Swarna Yukta Yog",
  "Bahumulya Bhasma",
];

const revealUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function HomeShowcase() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <>
      {/* Botanical Marquee Strip */}
      <div
        className="overflow-hidden border-y border-gold-400/25 bg-forest-900 py-3.5 text-gold-300"
        aria-label="Classical Ayurvedic Formulation Categories"
      >
        <div className="animate-ayur-marquee flex w-max items-center gap-8 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.25em]">
          {[...MARQUEE_LABELS, ...MARQUEE_LABELS].map((label, idx) => (
            <span key={`${label}-${idx}`} className="inline-flex items-center gap-8">
              <span>{label}</span>
              <span className="text-gold-400/70" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Ayurvedic Heritage Section — Lord Dhanvantari (Right After Hero) */}
      <section
        aria-labelledby="heritage-heading"
        className="bg-ivory-linen py-20 sm:py-28"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={revealUp}
            className="lg:col-span-5"
          >
            <Tilt3DCard maxTilt={6} className="mx-auto max-w-md rounded-3xl">
              <div className="overflow-hidden rounded-3xl border border-gold-500/35 bg-forest-950 p-3 shadow-2xl">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl">
                  <Image
                    src="/images/brand/dhanvantari.webp"
                    alt="Lord Dhanvantari — Divine Patron of Ayurveda"
                    fill
                    sizes="(max-width: 1024px) 90vw, 420px"
                    className="object-cover object-top"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-forest-950/75 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-4 bottom-4 rounded-xl border border-gold-400/35 bg-forest-950/85 p-3.5 text-center backdrop-blur-sm">
                    <p className="font-serif text-base font-medium text-gold-300">
                      ॐ नमो भगवते धन्वन्तरये
                    </p>
                    <p className="mt-0.5 text-[11px] uppercase tracking-[0.18em] text-ivory-200/80">
                      Sacred Lineage of Ayurveda
                    </p>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </m.div>

          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={revealUp}
            className="lg:col-span-7 space-y-6"
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">
              Ayurvedic Heritage · 5,000+ Years
            </span>
            <h2
              id="heritage-heading"
              className="font-serif text-3xl font-semibold leading-tight text-forest-950 sm:text-4xl lg:text-5xl"
            >
              The Ancient Science of Life, Guided by Classical Discipline
            </h2>
            <p className="text-base leading-relaxed text-ink-700 sm:text-lg">
              Originating in India over 5,000 years ago under the sacred tradition
              of Lord Dhanvantari, Ayurveda recognizes three fundamental
              energies — <strong>Vata</strong>, <strong>Pitta</strong>, and{" "}
              <strong>Kapha</strong> — that govern harmony between body, mind,
              and nature.
            </p>
            <p className="text-base leading-relaxed text-ink-700">
              At Ayurco Pharma, traditional Gurukul-trained wisdom meets
              modern pharmaceutical manufacturing discipline. Every raw herb,
              resin, and mineral undergoes meticulous multi-stage verification
              so classical formulations reach practitioners and families with
              uncompromised purity.
            </p>

            <blockquote className="rounded-2xl border-l-4 border-gold-500 bg-ivory-100/90 px-6 py-4">
              <p className="font-serif text-lg italic text-forest-900">
                &ldquo;{FOUNDER.quote}&rdquo;
              </p>
              <footer className="mt-2 text-xs font-semibold uppercase tracking-wider text-gold-600">
                — {FOUNDER.name}, {FOUNDER.role}
              </footer>
            </blockquote>

            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
              {DOSHAS.map((dosha) => (
                <Tilt3DCard key={dosha.name} maxTilt={7} className="rounded-2xl">
                  <div className="h-full rounded-2xl border border-forest-800/12 bg-white p-4 shadow-sm">
                    <p className="font-serif text-lg font-semibold text-forest-900">
                      {dosha.name}
                    </p>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-600">
                      {dosha.elements}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-500">
                      {dosha.summary}
                    </p>
                  </div>
                </Tilt3DCard>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-forest-800/25 bg-white px-6 py-3 text-sm font-semibold text-forest-900 transition-colors hover:bg-forest-800 hover:text-ivory-50"
              >
                <span>Explore Our Story &amp; Process</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </m.div>
        </div>
      </section>

      {/* Moving 3D Product Flashcards */}
      <section
        aria-labelledby="featured-products-heading"
        className="border-t border-forest-800/10 bg-ivory-100/75 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">
                Interactive 3D Flashcards
              </span>
              <h2
                id="featured-products-heading"
                className="mt-2 font-serif text-3xl font-semibold text-forest-950 sm:text-4xl"
              >
                Signature Ayurco Formulations
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-700 sm:text-base">
                Explore our flagship Swarna-enriched Rasayanas, Gugguls, and Vati
                bottles on moving 3D flashcards — tap any card to flip or
                enquire directly on WhatsApp.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-forest-800/20 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-forest-900 shadow-sm hover:bg-forest-800 hover:text-ivory-50 transition-colors"
            >
              <span>View All 91 Products</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8">
            <ProductFlashcards onViewDetails={setSelectedProduct} />
          </div>

          {/* 7 Classical Categories Explorer with 3D Tilt */}
          <div className="mt-16 rounded-3xl border border-forest-800/12 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-forest-800/10 pb-6 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                  Complete Range · 91 Formulations
                </span>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-forest-950">
                  Browse by Classical Category
                </h3>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-sm font-semibold text-forest-800 hover:text-gold-600"
              >
                <span>Open Simple Catalogue</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-7">
              {CATEGORIES.map((cat) => (
                <Tilt3DCard key={cat.slug} maxTilt={10} className="rounded-2xl">
                  <Link
                    href={`/products?category=${cat.slug}`}
                    className="group block h-full rounded-2xl border border-forest-800/10 bg-ivory-50 p-3.5 text-center transition-all hover:border-gold-500/50 hover:bg-ivory-100 hover:shadow-md"
                  >
                    <div className="relative mx-auto mb-2.5 h-16 w-16 overflow-hidden rounded-full border border-gold-400/40 shadow-sm">
                      <Image
                        src={cat.image}
                        alt={cat.name}
                        fill
                        sizes="64px"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <p className="font-serif text-sm font-semibold text-forest-950">
                      {cat.name}
                    </p>
                    <p className="text-[11px] text-ink-500">
                      {cat.count} Products
                    </p>
                  </Link>
                </Tilt3DCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Ayurco */}
      <section
        aria-labelledby="why-choose-heading"
        className="bg-forest-velvet py-20 text-ivory-50 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">
              Why Choose Ayurco Pharma
            </span>
            <h2
              id="why-choose-heading"
              className="mt-2 font-serif text-3xl font-semibold text-ivory-50 sm:text-4xl"
            >
              Rooted in Tradition, Trusted Since 1995
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ivory-200/80 sm:text-base">
              Every milestone in our partnership firm reflects unhurried
              Ayurvedic craftsmanship, disciplined quality inspection, and
              long-standing trust across India.
            </p>
            <BotanicalDivider dark className="mt-6" />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <Tilt3DCard key={item.number} maxTilt={7} className="rounded-2xl">
                <m.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={revealUp}
                  className="h-full rounded-2xl border border-gold-400/20 bg-forest-950/60 p-6 transition-colors hover:border-gold-400/45"
                >
                  <span className="font-serif text-3xl font-semibold text-gold-400">
                    {item.number}
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-ivory-50">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ivory-200/80">
                    {item.description}
                  </p>
                </m.div>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section
        aria-labelledby="testimonials-heading"
        className="bg-ivory-linen py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">
              Voices of Wellness
            </span>
            <h2
              id="testimonials-heading"
              className="mt-2 font-serif text-3xl font-semibold text-forest-950 sm:text-4xl"
            >
              Trusted by Customers &amp; Practitioners
            </h2>
            <p className="mt-2 text-xs text-ink-500">
              Reviews preserved from the existing Ayurco Pharma website.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {TESTIMONIALS.map((review) => (
              <Tilt3DCard key={review.author} maxTilt={5} className="rounded-2xl">
                <figure className="flex h-full flex-col justify-between rounded-2xl border border-forest-800/12 bg-white p-6 shadow-sm sm:p-7">
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className="flex items-center gap-1 text-gold-500"
                        aria-label="5 out of 5 stars"
                      >
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-4 w-4 fill-current"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <Quote
                        className="h-6 w-6 text-gold-400/50"
                        aria-hidden="true"
                      />
                    </div>
                    <blockquote className="mt-4 font-serif text-lg leading-relaxed text-forest-950">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>
                  </div>
                  <figcaption className="mt-6 flex items-center justify-between border-t border-forest-800/10 pt-4">
                    <div>
                      <p className="text-sm font-semibold text-forest-900">
                        {review.author}
                      </p>
                      <p className="text-xs text-ink-500">{review.label}</p>
                    </div>
                    <CheckCircle2
                      className="h-4 w-4 text-botanical-600"
                      aria-hidden="true"
                    />
                  </figcaption>
                </figure>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      {/* Final Conversion Section */}
      <section
        aria-labelledby="final-cta-heading"
        className="border-t border-gold-400/25 bg-ivory-100 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-gold-500/35 bg-forest-900 px-6 py-12 text-center text-ivory-50 shadow-2xl sm:px-12 sm:py-16">
            <div className="relative z-10 mx-auto max-w-2xl space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-forest-950/60 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Retail · Wholesale · Distributorship</span>
              </div>
              <h2
                id="final-cta-heading"
                className="font-serif text-3xl font-semibold text-ivory-50 sm:text-4xl"
              >
                Begin Your Ayurvedic Wellness &amp; Business Enquiry Today
              </h2>
              <p className="text-sm leading-relaxed text-ivory-200/85 sm:text-base">
                Connect directly with our Hathras team on WhatsApp (
                {COMPANY_INFO.primaryPhone}) for product availability, pricing,
                bulk institutional orders, or distributorship enquiries.
              </p>
              <div className="flex flex-col justify-center gap-3.5 pt-2 sm:flex-row">
                <a
                  href={buildWhatsAppUrl({ topic: "bulk" })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gold-500 px-7 py-3 text-sm font-semibold uppercase tracking-wider text-forest-950 transition-colors hover:bg-gold-400"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <Link
                  href="/products"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-gold-400/50 bg-forest-950/60 px-7 py-3 text-sm font-semibold uppercase tracking-wider text-ivory-50 transition-colors hover:bg-forest-800"
                >
                  <span>Browse All 91 Products</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}
