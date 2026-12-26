"use client";

import Image from "next/image";
import Link from "next/link";
import { m } from "framer-motion";
import {
  AlertCircle,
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
  WHY_CHOOSE_ITEMS,
  buildWhatsAppUrl,
} from "@/data/company";
import { useCatalog } from "@/components/CatalogProvider";
import {
  BOTTLE_PACKAGING_MOQ,
  BOTTLE_PACKAGING_OPTIONS,
  type CategorySlug,
  type Product,
  formatMoqUnitValue,
  getPrimaryMoq,
} from "@/data/products";

const MARQUEE_LABELS = [
  "MOQ 1 kg Standard Bulk",
  "Swarna Yukta: 1,000 Tab / 100 gm",
  "Bahumulya: 10–500 gm MOQ",
  "Bottle Pack MOQ: 100 Bottles",
  "Loh / Mandur",
  "Ras - Rasayan",
  "Bhasma & Vati-Gutika",
  "Guggul & Parpati",
  "Churna & Kupipakva",
  "Private Label & OEM",
];

const B2B_TRADE_SPECS = [
  {
    code: "01",
    title: "1 kg Bulk MOQ",
    detail: "Standard classical bulk starts at 1 kg per formulation with no upper limit.",
    Icon: Scale,
  },
  {
    code: "02",
    title: "Swarna Yukta & Bahumulya",
    detail: "Swarna Yukta: 1,000 tabs / 100 gm min. Bahumulya: 10–500 gm product-wise.",
    Icon: InfinityIcon,
  },
  {
    code: "03",
    title: "100 Bottles Packaging MOQ",
    detail:
      "30 / 60-tablet bottles available (100 min). Bottle fill range: 40–80 tablets/bottle* (*Conditions apply).",
    Icon: PackageCheck,
  },
  {
    code: "04",
    title: "Direct B2B Buyer Desk",
    detail: "Serving Ayurvedic brands, clinics, hospitals, pharmacies & exporters.",
    Icon: Building2,
  },
];

const BULK_PACKAGING_FORMATS = [
  "Moisture-Sealed Foil Pouch (Bulk)",
  "25 kg / 50 kg Bulk HDPE Drum",
  "Bulk Loose (Unpacked Commercial Lot)",
  "Custom Private Label Container",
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
  const {
    products: PRODUCTS,
    categories: CATEGORIES,
    reviews: TESTIMONIALS,
  } = useCatalog();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Interactive B2B Bulk RFQ Builder state (product-specific MOQ aware)
  const [rfqCategory, setRfqCategory] = useState<"all" | CategorySlug>("all");
  const [rfqProductId, setRfqProductId] = useState<string>(
    PRODUCTS[0]?.id ?? "abhrak-bhasma"
  );
  const [rfqOrderChoice, setRfqOrderChoice] = useState<string>("bulk-kg");
  const [rfqQuantity, setRfqQuantity] = useState<string>("25");
  const [rfqBulkFormat, setRfqBulkFormat] = useState<string>(
    BULK_PACKAGING_FORMATS[0]
  );
  const [rfqCompany, setRfqCompany] = useState<string>("");

  const filteredRfqProducts = useMemo(() => {
    if (rfqCategory === "all") return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === rfqCategory);
  }, [rfqCategory, PRODUCTS]);

  const activeProduct = useMemo(() => {
    return (
      filteredRfqProducts.find((p) => p.id === rfqProductId) ??
      filteredRfqProducts[0] ??
      PRODUCTS[0]
    );
  }, [filteredRfqProducts, rfqProductId, PRODUCTS]);

  const hasNativeBottlePackaging = Boolean(
    activeProduct.bottlePackaging && activeProduct.bottlePackaging.length > 0
  );

  const unitChoices = useMemo(() => {
    return activeProduct.moqOptions.map((opt) => ({
      id: `moq:${opt.id}`,
      label: opt.label,
      unit: opt.unit,
      unitLabel: opt.unitLabel,
      minQty: opt.minQty,
      presets: opt.presets,
      isBottle: false as const,
    }));
  }, [activeProduct]);

  const bottleChoices = useMemo(() => {
    const mergedMap = new Map(
      BOTTLE_PACKAGING_OPTIONS.map((opt) => [opt.id, opt])
    );
    if (hasNativeBottlePackaging) {
      for (const opt of activeProduct.bottlePackaging!) {
        mergedMap.set(opt.id, opt);
      }
    }
    const ordered = Array.from(mergedMap.values()).sort(
      (a, b) => b.tabletsPerBottle - a.tabletsPerBottle
    );
    return ordered.map((pack) => ({
      id: `bottle:${pack.id}`,
      label: pack.label,
      tabletsPerBottle: pack.tabletsPerBottle,
      unit: "bottles" as const,
      unitLabel: "bottles",
      minQty: pack.minBottles,
      presets: pack.presets,
      isBottle: true as const,
    }));
  }, [activeProduct, hasNativeBottlePackaging]);

  const isBahumulya = activeProduct.category === "bahumulya";

  const availableChoices = useMemo(() => {
    return isBahumulya ? unitChoices : [...unitChoices, ...bottleChoices];
  }, [isBahumulya, unitChoices, bottleChoices]);

  const activeChoice = useMemo(() => {
    return (
      availableChoices.find((c) => c.id === rfqOrderChoice) ??
      availableChoices[0]
    );
  }, [availableChoices, rfqOrderChoice]);

  const numericQty = Number(rfqQuantity);
  const isQtyValid =
    rfqQuantity.trim() !== "" &&
    Number.isFinite(numericQty) &&
    Number.isInteger(numericQty) &&
    numericQty >= activeChoice.minQty;

  const qtyError = !isQtyValid
    ? activeChoice.isBottle
      ? `Minimum packaging order for ${activeChoice.label} is ${activeChoice.minQty} bottles.`
      : `Minimum order quantity for ${activeProduct.name} (${activeChoice.label}) is ${formatMoqUnitValue(activeChoice.minQty, activeChoice.unit)}.`
    : null;

  const rfqWhatsAppUrl = useMemo(() => {
    const companyLine = rfqCompany.trim()
      ? `\nCompany / Clinic: *${rfqCompany.trim()}*`
      : "";
    const packLine = activeChoice.isBottle
      ? `${activeChoice.label} (Packaging MOQ: ${activeChoice.minQty} Bottles)`
      : `${activeChoice.label} · ${rfqBulkFormat}`;
    return buildWhatsAppUrl({
      customMessage: `Namaste Ayurco Pharma! B2B Wholesale Enquiry:\nProduct: *${activeProduct.name}* (${activeProduct.categoryName})\nQuantity: *${formatMoqUnitValue(numericQty, activeChoice.unit)}*\nPackaging Format: ${packLine}${companyLine}\nPlease share wholesale quotation & dispatch timeline.`,
    });
  }, [
    activeProduct,
    activeChoice,
    numericQty,
    rfqBulkFormat,
    rfqCompany,
  ]);

  const syncProductDefaults = (product: Product) => {
    const firstMoq = getPrimaryMoq(product);
    setRfqProductId(product.id);
    setRfqOrderChoice(`moq:${firstMoq.id}`);
    setRfqQuantity(String(firstMoq.minQty));
  };

  const handleCategoryChange = (nextCat: "all" | CategorySlug) => {
    setRfqCategory(nextCat);
    const pool =
      nextCat === "all"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === nextCat);
    if (pool.length > 0 && !pool.some((p) => p.id === rfqProductId)) {
      syncProductDefaults(pool[0]);
    }
  };

  const handleProductChange = (nextProductId: string) => {
    const found = PRODUCTS.find((p) => p.id === nextProductId);
    if (found) syncProductDefaults(found);
  };

  const handleChoiceChange = (nextChoiceId: string) => {
    setRfqOrderChoice(nextChoiceId);
    const choice = availableChoices.find((c) => c.id === nextChoiceId);
    if (choice) setRfqQuantity(String(choice.minQty));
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
            className="space-y-6 lg:col-span-7"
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
              buyers, Ayurvedic startups, hospitals, and pharmacies across{" "}
              <strong className="text-forest-950">
                {CATEGORIES.length} independent classical categories
              </strong>{" "}
              with transparent product-wise MOQs.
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
                  Product-Specific MOQs &amp; Custom Bottle Packaging
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-700 sm:text-base">
                  Configure your order across all {CATEGORIES.length} main
                  categories. Standard bulk starts at 1 kg with no upper limit;
                  Swarna Yukta, Bahumulya, and bottle packaging follow dedicated
                  minimums validated automatically before enquiry.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-forest-800/12 bg-white p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-500">
                    Standard Bulk
                  </p>
                  <p className="mt-1 font-serif text-2xl font-bold text-forest-900 tabular-nums">
                    1 kg+
                  </p>
                  <p className="mt-0.5 text-[11px] text-ink-500">
                    No upper limit
                  </p>
                </div>
                <div className="rounded-2xl border border-forest-800/12 bg-white p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-500">
                    Bottle Packing
                  </p>
                  <p className="mt-1 font-serif text-2xl font-bold text-forest-900 tabular-nums">
                    {BOTTLE_PACKAGING_MOQ} Min
                  </p>
                  <p className="mt-0.5 text-[11px] text-ink-500">
                    40–80 Tablets / Bottle* (*Conditions apply)
                  </p>
                </div>
                <div className="rounded-2xl border border-gold-500/35 bg-forest-950 p-4 text-ivory-50">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-300">
                    Swarna Yukta
                  </p>
                  <p className="mt-1 font-serif text-xl font-bold text-ivory-50 tabular-nums">
                    1,000 Tab
                  </p>
                  <p className="mt-0.5 text-[11px] text-ivory-200/75">
                    Or 100 gm bulk min
                  </p>
                </div>
                <div className="rounded-2xl border border-gold-500/35 bg-forest-950 p-4 text-ivory-50">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-300">
                    Bahumulya
                  </p>
                  <p className="mt-1 font-serif text-xl font-bold text-ivory-50 tabular-nums">
                    10–500 gm
                  </p>
                  <p className="mt-0.5 text-[11px] text-ivory-200/75">
                    Product-wise Bhasma MOQ
                  </p>
                </div>
              </div>

              <div className="space-y-2 border-t border-forest-800/10 pt-5 text-sm text-ink-700">
                <p className="font-semibold text-forest-950">
                  Included With Every B2B Consignment:
                </p>
                <p>· Batch number, manufacturing date &amp; Shastrokt reference</p>
                <p>· 30 / 60-tablet bottles (100 min), foil packs &amp; HDPE drums</p>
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
                      Minimum quantity updates automatically per product &amp;
                      packaging type.
                    </p>
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-botanical-600">
                    {activeProduct.moqLabel}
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
                          All {CATEGORIES.length} Main Categories (350+ Range)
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
                        value={activeProduct.id}
                        onChange={(e) => handleProductChange(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-forest-800/20 bg-ivory-50 px-3.5 py-3 text-sm text-ink-900 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                      >
                        {filteredRfqProducts.map((product) => (
                          <option key={product.id} value={product.id}>
                            {product.name} ({product.moqLabel.replace(/^MOQ:\s*/i, "")})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Unit / Packaging Choice */}
                  <div className="space-y-3">
                    <p className="block text-xs font-semibold uppercase tracking-wider text-forest-900">
                      3. Order Unit / Bottle Packaging
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {unitChoices.map((choice) => {
                        const active = activeChoice.id === choice.id;
                        return (
                          <button
                            key={choice.id}
                            type="button"
                            onClick={() => handleChoiceChange(choice.id)}
                            className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                              active
                                ? "border-forest-800 bg-forest-800 text-ivory-50"
                                : "border-forest-800/15 bg-ivory-50 text-forest-900 hover:bg-ivory-200"
                            }`}
                          >
                            <span className="block">{choice.label}</span>
                            <span
                              className={`block text-[10px] font-medium ${
                                active ? "text-gold-300" : "text-gold-600"
                              }`}
                            >
                              Min {formatMoqUnitValue(choice.minQty, choice.unit)}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {isBahumulya ? (
                      <div className="rounded-2xl border border-gold-500/40 bg-ivory-50/90 p-3 text-xs text-ink-700">
                        <p className="font-semibold text-forest-950">
                          Bahumulya Precious Bhasma · Exact Gram MOQ
                        </p>
                        <p className="mt-0.5 text-[11px] text-ink-600">
                          {activeProduct.name} is sold by weight in grams with a minimum order of{" "}
                          <strong className="text-gold-700">
                            {formatMoqUnitValue(
                              getPrimaryMoq(activeProduct).minQty,
                              getPrimaryMoq(activeProduct).unit
                            )}
                          </strong>{" "}
                          (no 1 kg bulk minimum applies).
                        </p>
                      </div>
                    ) : (
                      /* Always-visible Bottle Packaging Part */
                      <div className="rounded-2xl border border-gold-500/35 bg-ivory-50/90 p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-forest-950">
                            <PackageCheck
                              className="h-3.5 w-3.5 text-gold-600"
                              aria-hidden="true"
                            />
                            <span>Packaging · MOQ {BOTTLE_PACKAGING_MOQ} Bottles</span>
                          </p>
                          {!hasNativeBottlePackaging && (
                            <Link
                              href="/products?category=swarna-yukta"
                              className="text-[10px] font-semibold text-gold-700 underline decoration-gold-500/50 underline-offset-2 hover:text-forest-900"
                            >
                              Tablet products →
                            </Link>
                          )}
                        </div>
                        <div className="mt-2 grid grid-cols-2 gap-2">
                          {bottleChoices.map((choice) => {
                            const active = activeChoice.id === choice.id;
                            return (
                              <button
                                key={choice.id}
                                type="button"
                                onClick={() => handleChoiceChange(choice.id)}
                                className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                                  active
                                    ? "border-forest-800 bg-forest-800 text-ivory-50"
                                    : "border-forest-800/15 bg-white text-forest-900 hover:border-gold-500/50 hover:bg-ivory-100"
                                }`}
                              >
                                <span className="block">{choice.label}</span>
                                <span
                                  className={`block text-[10px] font-medium ${
                                    active ? "text-gold-300" : "text-gold-600"
                                  }`}
                                >
                                  Min {choice.minQty} Bottles
                                </span>
                              </button>
                            );
                          })}
                        </div>
                        {activeChoice.isBottle && !hasNativeBottlePackaging && (
                          <p className="mt-2 text-[11px] text-ink-600">
                            Bottle packing (30 / 40 / 60 / 80 tabs) is standard on tablet formulations — enquiry will be noted for custom packing review.
                          </p>
                        )}
                        <p className="mt-2 text-[10px] text-ink-500">
                          *Conditions apply
                        </p>
                      </div>
                    )}

                    <Link
                      href="/products"
                      className="inline-flex items-center justify-center rounded-xl border border-forest-800/20 bg-ivory-50 px-5 py-2.5 text-xs font-semibold text-forest-950 transition-colors hover:border-gold-500/60 hover:bg-forest-800 hover:text-ivory-50"
                    >
                      All Products
                    </Link>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label
                        htmlFor="rfq-qty"
                        className="block text-xs font-semibold uppercase tracking-wider text-forest-900"
                      >
                        4. Quantity in {activeChoice.unitLabel} (Min.{" "}
                        {activeChoice.minQty.toLocaleString("en-IN")})
                      </label>
                      <span className="text-[11px] font-medium text-gold-600">
                        No upper limit
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap gap-2">
                      {activeChoice.presets.map((preset) => {
                        const active = isQtyValid && numericQty === preset;
                        return (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setRfqQuantity(String(preset))}
                            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold tabular-nums transition-colors whitespace-nowrap ${
                              active
                                ? "border-forest-800 bg-forest-800 text-ivory-50"
                                : "border-forest-800/15 bg-ivory-50 text-forest-900 hover:bg-ivory-200"
                            }`}
                          >
                            {formatMoqUnitValue(preset, activeChoice.unit)}
                          </button>
                        );
                      })}
                    </div>

                    <input
                      id="rfq-qty"
                      type="number"
                      min={activeChoice.minQty}
                      step={1}
                      value={rfqQuantity}
                      aria-invalid={!isQtyValid}
                      onChange={(e) => setRfqQuantity(e.target.value)}
                      placeholder={`Enter minimum ${activeChoice.minQty}...`}
                      className={`mt-2.5 w-full rounded-xl border px-4 py-3 text-sm font-semibold text-ink-900 tabular-nums focus:outline-none focus:ring-2 ${
                        qtyError
                          ? "border-red-400 bg-red-50 focus:border-red-500 focus:ring-red-300"
                          : "border-forest-800/20 bg-ivory-50 focus:border-forest-800 focus:ring-gold-400/50"
                      }`}
                    />
                    {qtyError && (
                      <p
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{qtyError}</span>
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {!activeChoice.isBottle && (
                      <div>
                        <label
                          htmlFor="rfq-packaging"
                          className="block text-xs font-semibold uppercase tracking-wider text-forest-900"
                        >
                          5. Bulk Dispatch Format
                        </label>
                        <select
                          id="rfq-packaging"
                          value={rfqBulkFormat}
                          onChange={(e) => setRfqBulkFormat(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-forest-800/20 bg-ivory-50 px-3.5 py-3 text-sm text-ink-900 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                        >
                          {BULK_PACKAGING_FORMATS.map((fmt) => (
                            <option key={fmt} value={fmt}>
                              {fmt}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    <div className={activeChoice.isBottle ? "sm:col-span-2" : ""}>
                      <label
                        htmlFor="rfq-company"
                        className="block text-xs font-semibold uppercase tracking-wider text-forest-900"
                      >
                        {activeChoice.isBottle ? "5" : "6"}. Company / Clinic Name (Optional)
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
                    {isQtyValid ? (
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
                          Request Quote ({formatMoqUnitValue(numericQty, activeChoice.unit)})
                        </span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="inline-flex min-h-[48px] flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-full bg-ink-200 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-ink-500"
                      >
                        <AlertCircle className="h-4 w-4" aria-hidden="true" />
                        <span>
                          Minimum {formatMoqUnitValue(activeChoice.minQty, activeChoice.unit)} Required
                        </span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(activeProduct)}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-forest-800/25 bg-ivory-50 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-forest-900 transition-colors hover:bg-ivory-200 whitespace-nowrap"
                    >
                      <span>Product Details</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Moving 3D Product Flashcards & 11-Category Explorer */}
      <section
        aria-labelledby="featured-products-heading"
        className="bg-ivory-linen py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">
                Wholesale Product Spotlight · Product-Wise MOQs
              </span>
              <h2
                id="featured-products-heading"
                className="mt-2 font-serif text-3xl font-semibold text-forest-950 sm:text-4xl"
              >
                High-Demand Bulk Formulations
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-700 sm:text-base">
                Flagship Swarna Yukta Rasayanas, Gugguls, and Vati preparations
                available in bulk quantities and 30 / 60-tablet bottles (MOQ 100
                bottles).
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-forest-800/20 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-forest-900 shadow-sm transition-colors hover:bg-forest-800 hover:text-ivory-50"
            >
              <span>Browse All 350+ Bulk Products</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8">
            <ProductFlashcards onViewDetails={setSelectedProduct} />
          </div>

          {/* 11 Independent Main Categories Explorer */}
          <div className="mt-16 rounded-3xl border border-forest-800/12 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-forest-800/10 pb-6 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                  {CATEGORIES.length} Independent Main Categories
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
            <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4">
              {CATEGORIES.map((cat) => (
                <Tilt3DCard key={cat.slug} maxTilt={10} className="rounded-2xl">
                  <Link
                    href={`/products?category=${cat.slug}`}
                    className="group block h-full rounded-2xl border border-forest-800/10 bg-ivory-50 p-4 text-center transition-all hover:border-gold-500/50 hover:bg-ivory-100 hover:shadow-md"
                  >
                    <div className="relative mx-auto mb-3 h-16 w-16 overflow-hidden rounded-full border border-gold-400/40 shadow-sm">
                      <Image
                        src={cat.image}
                        alt={`${cat.name} bulk Ayurvedic manufacturer`}
                        fill
                        sizes="128px"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <p className="font-serif text-base font-semibold text-forest-950">
                      {cat.name}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-ink-500 tabular-nums">
                      {cat.count} Formulations
                    </p>
                    <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-gold-600">
                      {cat.moqSummary}
                    </p>
                  </Link>
                </Tilt3DCard>
              ))}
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

      {/* Legacy & Collaborations Milestones (30+, 350+, 30+, 150+, 20+) */}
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
              partners ordering from trial MOQs to bulk commercial volumes.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {TESTIMONIALS.map((review) => {
              const rating = Math.min(5, Math.max(1, review.rating ?? 5));
              return (
                <Tilt3DCard
                  key={review.id ?? review.author}
                  maxTilt={5}
                  className="rounded-2xl"
                >
                  <figure className="flex h-full flex-col justify-between rounded-2xl border border-forest-800/12 bg-white p-6 shadow-sm sm:p-7">
                    <div>
                      <div className="flex items-center justify-between">
                        <div
                          className="flex items-center gap-1 text-gold-500"
                          aria-label={`${rating} out of 5 stars`}
                        >
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < rating ? "fill-current" : "text-forest-800/15"
                              }`}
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
              );
            })}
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
                B2B Wholesale · {CATEGORIES.length} Categories · Product-Wise MOQs
              </p>
              <h2
                id="final-cta-heading"
                className="font-serif text-3xl font-semibold text-ivory-50 text-balance sm:text-4xl"
              >
                Source Authentic Ayurvedic Formulations Direct From Manufacturer
              </h2>
              <p className="text-sm leading-relaxed text-ivory-200/85 sm:text-base">
                Connect with our Hathras B2B desk on WhatsApp (
                {COMPANY_INFO.primaryPhone}) for wholesale rate cards,
                product-specific MOQs, 30 / 60-tablet bottle packaging (100 min),
                and bulk dispatch.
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
                  <span>Browse All 350+ Products</span>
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
