"use client";

import Image from "next/image";
import Link from "next/link";
import { m } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Factory,
  Infinity as InfinityIcon,
  MessageCircle,
  PackageCheck,
  Quote,
  Scale,
  Star,
} from "lucide-react";
import { useMemo, useState } from "react";
import { BotanicalDivider } from "@/components/BotanicalDivider";
import { ImpactMilestones } from "@/components/ImpactMilestones";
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
import {
  CATEGORIES,
  PRODUCTS,
  type CategorySlug,
  type Product,
} from "@/data/products";

const MARQUEE_LABELS = [
  "MOQ 5 kg Minimum",
  "No Maximum Order Limit",
  "Bulk Bhasma",
  "Bulk Vati-Gutika",
  "Bulk Guggul",
  "Parpati Kalpa",
  "Bulk Churna",
  "Kupipakva Rasayan",
  "Swarna Yukta Yog",
  "Private Label & OEM",
];

const B2B_TRADE_SPECS = [
  {
    code: "01",
    title: "5 kg Minimum Order",
    detail: "Accessible 5 kg MOQ per classical or custom formulation.",
    Icon: Scale,
  },
  {
    code: "02",
    title: "No Maximum Limit",
    detail: "Order 5 kg trial runs, 50 kg drums, or multi-ton commercial lots.",
    Icon: InfinityIcon,
  },
  {
    code: "03",
    title: "Bulk & Private-Label Formats",
    detail: "5 kg foil pouches, 25–50 kg HDPE drums, loose lots & retail packs.",
    Icon: PackageCheck,
  },
  {
    code: "04",
    title: "Direct B2B Buyer Desk",
    detail: "Serving Ayurvedic brands, clinics, hospitals, pharmacies & exporters.",
    Icon: Building2,
  },
];

const PACKAGING_FORMATS = [
  "5 kg Moisture-Sealed Foil Pouch",
  "25 kg / 50 kg Bulk HDPE Drum",
  "Bulk Loose (Unpacked Commercial Lot)",
  "Third-Party Private Label Bottles / Jars",
];

const QUANTITY_PRESETS = [5, 10, 25, 50, 100, 500, 1000];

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

  // Interactive B2B Bulk RFQ Builder state
  const [rfqCategory, setRfqCategory] = useState<"all" | CategorySlug>("all");
  const [rfqProductName, setRfqProductName] = useState<string>(
    PRODUCTS[0]?.name ?? "Triphala Churna"
  );
  const [rfqQuantityKg, setRfqQuantityKg] = useState<string>("25");
  const [rfqPackaging, setRfqPackaging] = useState<string>(
    PACKAGING_FORMATS[0]
  );
  const [rfqCompany, setRfqCompany] = useState<string>("");

  const filteredRfqProducts = useMemo(() => {
    if (rfqCategory === "all") return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === rfqCategory);
  }, [rfqCategory]);

  const numericQty = Number(rfqQuantityKg);
  const isQtyValid = Number.isFinite(numericQty) && numericQty >= 5;
  const effectiveQty = isQtyValid ? String(numericQty) : "5";

  const activeCategoryName = useMemo(() => {
    const matched = PRODUCTS.find((p) => p.name === rfqProductName);
    if (matched) return matched.subcategoryName ?? matched.categoryName;
    if (rfqCategory !== "all") {
      return CATEGORIES.find((c) => c.slug === rfqCategory)?.name;
    }
    return "Bulk Ayurvedic Supply";
  }, [rfqProductName, rfqCategory]);

  const rfqWhatsAppUrl = useMemo(() => {
    const companyLine = rfqCompany.trim()
      ? `\nCompany / Clinic: *${rfqCompany.trim()}*`
      : "";
    return buildWhatsAppUrl({
      customMessage: `Namaste Ayurco Pharma! B2B Bulk Wholesale Enquiry:\nProduct: *${rfqProductName}* (${activeCategoryName})\nQuantity: *${effectiveQty} kg* (MOQ 5 kg+, No Upper Limit)\nPackaging Format: ${rfqPackaging}${companyLine}\nPlease share wholesale per-kg quotation & dispatch timeline.`,
    });
  }, [
    rfqProductName,
    activeCategoryName,
    effectiveQty,
    rfqPackaging,
    rfqCompany,
  ]);

  const handleCategoryChange = (nextCat: "all" | CategorySlug) => {
    setRfqCategory(nextCat);
    const pool =
      nextCat === "all"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === nextCat);
    if (pool.length > 0 && !pool.some((p) => p.name === rfqProductName)) {
      setRfqProductName(pool[0].name);
    }
  };

  return (
    <>
      {/* B2B Marquee Strip */}
      <div
        className="overflow-hidden border-y border-gold-400/25 bg-forest-900 py-3.5 text-gold-300"
        aria-label="B2B Bulk Ayurvedic Supply Highlights"
      >
        <div className="animate-ayur-marquee flex w-max items-center gap-8 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.25em]">
          {[...MARQUEE_LABELS, ...MARQUEE_LABELS].map((label, idx) => (
            <span
              key={`${label}-${idx}`}
              className="inline-flex items-center gap-8"
            >
              <span>{label}</span>
              <span className="text-gold-400/70" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* B2B Trade & MOQ Specifications Strip */}
      <section
        aria-label="B2B Minimum Order and Supply Specifications"
        className="border-b border-forest-800/12 bg-white py-10 sm:py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {B2B_TRADE_SPECS.map((spec) => {
              const Icon = spec.Icon;
              return (
                <div
                  key={spec.code}
                  className="flex items-start gap-4 border-l border-forest-800/12 pl-4 first:border-l-0 first:pl-0 sm:first:border-l sm:first:pl-4 lg:first:border-l-0 lg:first:pl-0"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold-500/35 bg-ivory-50 text-forest-900">
                    <Icon className="h-5 w-5 text-gold-600" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-600 tabular-nums">
                      Spec {spec.code}
                    </p>
                    <h2 className="mt-0.5 font-serif text-lg font-semibold text-forest-950">
                      {spec.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-ink-600">
                      {spec.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ayurvedic Heritage Section — Lord Dhanvantari (Preserved Visual & Image) */}
      <section
        aria-labelledby="heritage-heading"
        className="bg-ivory-linen py-20 sm:py-24"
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
                  <div className="absolute inset-x-4 bottom-4 rounded-xl border border-gold-400/35 bg-forest-950/90 p-3.5 text-center">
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
              Classical Lineage · Commercial B2B Reliability
            </span>
            <h2
              id="heritage-heading"
              className="font-serif text-3xl font-semibold leading-tight text-forest-950 text-balance sm:text-4xl lg:text-5xl"
            >
              Ancient Vedic Discipline Engineered for Bulk Supply
            </h2>
            <p className="text-base leading-relaxed text-ink-700 sm:text-lg">
              Originating in India over 5,000 years ago under the sacred
              tradition of Lord Dhanvantari, authentic Ayurveda relies on
              exacting herb selection, Shodhana purification, and classical
              processing across Vata, Pitta, and Kapha therapeutics.
            </p>
            <p className="text-base leading-relaxed text-ink-700">
              Since 1995, Ayurco Pharma has bridged Gurukul Vaidya discipline
              with scalable B2B production in Hathras — supplying wholesale
              buyers, Ayurvedic startups, hospitals, and pharmacies from a{" "}
              <strong className="text-forest-950">
                5 kg minimum order to unlimited commercial tonnage
              </strong>
              .
            </p>

            <blockquote className="rounded-2xl border border-gold-500/35 bg-ivory-100/90 px-6 py-4">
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

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-forest-800/25 bg-white px-6 py-3 text-sm font-semibold text-forest-900 transition-colors hover:bg-forest-800 hover:text-ivory-50"
              >
                <span>Our Heritage &amp; 6-Stage Process</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contract-manufacturing"
                className="inline-flex items-center gap-2 rounded-full bg-forest-800 px-6 py-3 text-sm font-semibold text-ivory-50 transition-colors hover:bg-forest-700"
              >
                <Factory className="h-4 w-4 text-gold-300" aria-hidden="true" />
                <span>Private Label &amp; Contract Mfg</span>
              </Link>
            </div>
          </m.div>
        </div>
      </section>

      {/* Interactive B2B Bulk Order & Wholesale RFQ Desk */}
      <section
        id="b2b-bulk-quote"
        aria-labelledby="b2b-rfq-heading"
        className="scroll-mt-24 border-y border-forest-800/12 bg-ivory-100/80 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Left B2B Terms Summary */}
            <div className="space-y-6 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">
                  Direct Factory B2B Procurement
                </p>
                <h2
                  id="b2b-rfq-heading"
                  className="mt-2 font-serif text-3xl font-semibold text-forest-950 text-balance sm:text-4xl"
                >
                  Order Bulk Formulations From 5 kg — With Zero Upper Limit
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-700 sm:text-base">
                  Whether your pharmacy needs a 5 kg trial batch of a single
                  Churna or your brand requires 2,000+ kg monthly supply across
                  Bhasma, Guggul, Vati-Gutika, and Kupipakva, build your bulk
                  enquiry instantly below.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-forest-800/12 bg-white p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                    Minimum Order (MOQ)
                  </p>
                  <p className="mt-1 font-serif text-3xl font-bold text-forest-900 tabular-nums">
                    5 kg
                  </p>
                  <p className="mt-1 text-xs text-ink-500">
                    Per formulation SKU
                  </p>
                </div>
                <div className="rounded-2xl border border-gold-500/35 bg-forest-950 p-5 text-ivory-50">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-300">
                    Maximum Order
                  </p>
                  <p className="mt-1 font-serif text-3xl font-bold text-ivory-50">
                    No Limit
                  </p>
                  <p className="mt-1 text-xs text-ivory-200/75">
                    5 kg to multi-ton lots
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 border-t border-forest-800/10 pt-5 text-sm text-ink-700">
                <p className="font-semibold text-forest-950">
                  Included With Every B2B Bulk Consignment:
                </p>
                <p>· Batch number, manufacturing date &amp; Shastrokt reference</p>
                <p>· Bulk HDPE drums, 5 kg foil packs, or private-label jars</p>
                <p>· Pan-India surface/express logistics from Hathras, UP</p>
              </div>
            </div>

            {/* Right Interactive B2B Quote Configurator */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-forest-800/12 bg-white p-6 shadow-sm sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-forest-800/10 pb-4">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-forest-950">
                      Instant B2B Bulk Quote Builder
                    </h3>
                    <p className="text-xs text-ink-500">
                      Select any classical formulation, quantity (min. 5 kg, no
                      limit), and supply format.
                    </p>
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-botanical-600 tabular-nums">
                    MOQ: 5 kg+
                  </span>
                </div>

                <div className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="rfq-category"
                        className="block text-xs font-semibold uppercase tracking-wider text-forest-900"
                      >
                        1. Formulation Category
                      </label>
                      <select
                        id="rfq-category"
                        value={rfqCategory}
                        onChange={(e) =>
                          handleCategoryChange(
                            e.target.value as "all" | CategorySlug
                          )
                        }
                        className="mt-1.5 w-full rounded-xl border border-forest-800/20 bg-ivory-50 px-3.5 py-3 text-sm text-ink-900 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                      >
                        <option value="all">
                          All 7 Classical Categories (200+ Range)
                        </option>
                        {CATEGORIES.map((cat) => (
                          <option key={cat.slug} value={cat.slug}>
                            {cat.name} ({cat.hindiName})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-product"
                        className="block text-xs font-semibold uppercase tracking-wider text-forest-900"
                      >
                        2. Select Product
                      </label>
                      <select
                        id="rfq-product"
                        value={rfqProductName}
                        onChange={(e) => setRfqProductName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-forest-800/20 bg-ivory-50 px-3.5 py-3 text-sm text-ink-900 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                      >
                        {filteredRfqProducts.map((product) => (
                          <option key={product.id} value={product.name}>
                            {product.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label
                        htmlFor="rfq-qty"
                        className="block text-xs font-semibold uppercase tracking-wider text-forest-900"
                      >
                        3. Bulk Quantity in kg (Min. 5 kg · No Max Limit)
                      </label>
                      {!isQtyValid && (
                        <span className="text-xs font-medium text-red-700">
                          Minimum B2B quantity is 5 kg
                        </span>
                      )}
                    </div>

                    <div className="mt-2 flex flex-wrap gap-2">
                      {QUANTITY_PRESETS.map((preset) => {
                        const active = Number(rfqQuantityKg) === preset;
                        return (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setRfqQuantityKg(String(preset))}
                            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold tabular-nums transition-colors whitespace-nowrap ${
                              active
                                ? "border-forest-800 bg-forest-800 text-ivory-50"
                                : "border-forest-800/15 bg-ivory-50 text-forest-900 hover:bg-ivory-200"
                            }`}
                          >
                            {preset === 1000 ? "1,000+ kg" : `${preset} kg`}
                          </button>
                        );
                      })}
                    </div>

                    <input
                      id="rfq-qty"
                      type="number"
                      min={5}
                      step={1}
                      value={rfqQuantityKg}
                      onChange={(e) => setRfqQuantityKg(e.target.value)}
                      placeholder="Enter any quantity from 5 kg upwards..."
                      className="mt-2.5 w-full rounded-xl border border-forest-800/20 bg-ivory-50 px-4 py-3 text-sm font-semibold text-ink-900 tabular-nums focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="rfq-packaging"
                        className="block text-xs font-semibold uppercase tracking-wider text-forest-900"
                      >
                        4. Packaging / Supply Format
                      </label>
                      <select
                        id="rfq-packaging"
                        value={rfqPackaging}
                        onChange={(e) => setRfqPackaging(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-forest-800/20 bg-ivory-50 px-3.5 py-3 text-sm text-ink-900 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                      >
                        {PACKAGING_FORMATS.map((fmt) => (
                          <option key={fmt} value={fmt}>
                            {fmt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-company"
                        className="block text-xs font-semibold uppercase tracking-wider text-forest-900"
                      >
                        5. Company / Clinic Name (Optional)
                      </label>
                      <input
                        id="rfq-company"
                        type="text"
                        value={rfqCompany}
                        onChange={(e) => setRfqCompany(e.target.value)}
                        placeholder="e.g. Dhanvantari Pharmacy / Brand"
                        className="mt-1.5 w-full rounded-xl border border-forest-800/20 bg-ivory-50 px-4 py-3 text-sm text-ink-900 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                    <a
                      href={rfqWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-forest-800 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-ivory-50 shadow-sm transition-colors hover:bg-forest-700"
                    >
                      <MessageCircle
                        className="h-4 w-4 text-gold-300"
                        aria-hidden="true"
                      />
                      <span>
                        Request {effectiveQty} kg Bulk Quote on WhatsApp
                      </span>
                    </a>
                    <Link
                      href={`/products?q=${encodeURIComponent(rfqProductName)}`}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-forest-800/25 bg-ivory-50 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-forest-900 transition-colors hover:bg-ivory-200 whitespace-nowrap"
                    >
                      <span>Inspect Formulation</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Moving 3D Product Flashcards & Bulk Category Explorer */}
      <section
        aria-labelledby="featured-products-heading"
        className="bg-ivory-linen py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">
                Wholesale Product Spotlight · MOQ 5 kg+
              </span>
              <h2
                id="featured-products-heading"
                className="mt-2 font-serif text-3xl font-semibold text-forest-950 sm:text-4xl"
              >
                High-Demand Bulk Formulations
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-700 sm:text-base">
                Flagship Swarna-enriched Rasayanas, Gugguls, and Vati
                preparations available for 5 kg+ bulk orders, commercial drums,
                and private-label filling.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-forest-800/20 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-forest-900 shadow-sm transition-colors hover:bg-forest-800 hover:text-ivory-50"
            >
              <span>Browse All 200+ Bulk Products</span>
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
                  Bulk Supply Categories · 5 kg Minimum · No Limit
                </span>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-forest-950">
                  Source by Classical Category
                </h3>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-sm font-semibold text-forest-800 hover:text-gold-600"
              >
                <span>Open Full B2B Catalogue</span>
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
                        alt={`${cat.name} bulk Ayurvedic manufacturer`}
                        fill
                        sizes="128px"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <p className="font-serif text-sm font-semibold text-forest-950">
                      {cat.name}
                    </p>
                    <p className="text-[11px] text-ink-500 tabular-nums">
                      {cat.count} Formulations
                    </p>
                  </Link>
                </Tilt3DCard>
              ))}
            </div>
          </div>

          {/* Complete Crawl-Friendly B2B Bulk Formulation Directory */}
          <div className="mt-12 rounded-3xl border border-forest-800/12 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col justify-between gap-3 border-b border-forest-800/10 pb-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                  Complete Wholesale Formulation Directory
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-forest-950">
                  All Classical Products Available for 5 kg+ Bulk Order
                </h3>
              </div>
              <p className="text-xs text-ink-500">
                Click any product to inspect specifications &amp; request B2B
                bulk pricing.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {CATEGORIES.map((cat) => {
                const items = PRODUCTS.filter((p) => p.category === cat.slug);
                return (
                  <div
                    key={cat.slug}
                    className="border-t border-forest-800/10 pt-4"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <Link
                        href={`/products?category=${cat.slug}`}
                        className="font-serif text-lg font-semibold text-forest-950 hover:text-gold-600"
                      >
                        {cat.name} ({cat.hindiName})
                      </Link>
                      <span className="text-xs font-medium text-ink-500 tabular-nums">
                        MOQ 5 kg+
                      </span>
                    </div>
                    <ul className="mt-2.5 flex flex-wrap gap-x-2 gap-y-1 text-xs leading-relaxed text-ink-700">
                      {items.map((product, idx) => (
                        <li key={product.id} className="inline-flex items-center">
                          <Link
                            href={`/products?q=${encodeURIComponent(product.name)}`}
                            className="hover:text-forest-900 hover:underline decoration-gold-500/60 underline-offset-2"
                          >
                            {product.name}
                          </Link>
                          {idx < items.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="ml-2 text-ink-400"
                            >
                              ·
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Why B2B Buyers Choose Ayurco */}
      <section
        aria-labelledby="why-choose-heading"
        className="bg-forest-velvet py-20 text-ivory-50 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">
              Why B2B Partners Choose Ayurco Pharma
            </span>
            <h2
              id="why-choose-heading"
              className="mt-2 font-serif text-3xl font-semibold text-ivory-50 sm:text-4xl"
            >
              Built for Wholesale Scale, Rooted in Tradition Since 1995
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ivory-200/80 sm:text-base">
              Every milestone in our Hathras manufacturing unit reflects
              unhurried Shastrokt preparation, consistent batch Pariksha, and
              dependable bulk supply without quantity caps.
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
                  <span className="font-serif text-3xl font-semibold text-gold-400 tabular-nums">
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

      {/* Legacy & Collaborations Milestones (Preserved 45+, 200+, 30+, 150+, 20+) */}
      <ImpactMilestones />

      {/* B2B Partner Reviews */}
      <section
        aria-labelledby="testimonials-heading"
        className="bg-ivory-linen py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">
              Trade &amp; Institutional Trust
            </span>
            <h2
              id="testimonials-heading"
              className="mt-2 font-serif text-3xl font-semibold text-forest-950 sm:text-4xl"
            >
              Trusted by Pharmacies, Hospitals &amp; Ayurvedic Brands
            </h2>
            <p className="mt-2 text-xs text-ink-500">
              Feedback from institutional buyers, Vaidyas, and wholesale
              partners ordering from 5 kg to bulk commercial volumes.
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

      {/* Final B2B Bulk Conversion Banner */}
      <section
        aria-labelledby="final-cta-heading"
        className="border-t border-gold-400/25 bg-ivory-100 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-gold-500/35 bg-forest-900 px-6 py-12 text-center text-ivory-50 shadow-2xl sm:px-12 sm:py-16">
            <div className="relative z-10 mx-auto max-w-2xl space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">
                B2B Wholesale · MOQ 5 kg · No Maximum Limit
              </p>
              <h2
                id="final-cta-heading"
                className="font-serif text-3xl font-semibold text-ivory-50 text-balance sm:text-4xl"
              >
                Source Authentic Ayurvedic Formulations Direct From Manufacturer
              </h2>
              <p className="text-sm leading-relaxed text-ivory-200/85 sm:text-base">
                Connect with our Hathras B2B desk on WhatsApp (
                {COMPANY_INFO.primaryPhone}) for per-kg wholesale rate cards,
                bulk drum dispatch, or private-label batches starting from 5 kg
                upwards.
              </p>
              <div className="flex flex-col justify-center gap-3.5 pt-2 sm:flex-row">
                <a
                  href={buildWhatsAppUrl({ topic: "bulk" })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gold-500 px-7 py-3 text-sm font-semibold uppercase tracking-wider text-forest-950 transition-colors hover:bg-gold-400"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Request Bulk Price List</span>
                </a>
                <Link
                  href="/products"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-gold-400/50 bg-forest-950/60 px-7 py-3 text-sm font-semibold uppercase tracking-wider text-ivory-50 transition-colors hover:bg-forest-800"
                >
                  <span>Browse All 200+ Products</span>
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
