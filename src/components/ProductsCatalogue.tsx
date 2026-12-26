"use client";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  MessageCircle,
  Package,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { ProductDetailModal } from "@/components/ProductDetailModal";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import { buildWhatsAppUrl } from "@/data/company";
import { useCatalog } from "@/components/CatalogProvider";
import {
  BOTTLE_PACKAGING_MOQ,
  LEGACY_SUBCATEGORY_REDIRECTS,
  type CategorySlug,
  type Product,
  type SubcategorySlug,
  formatMoqUnitValue,
  getPrimaryMoq,
  matchesProductSearch,
} from "@/data/products";

export function ProductsCatalogue() {
  const {
    products: PRODUCTS,
    categories: CATEGORIES,
    subcategories: OTHERS_SUBCATEGORIES,
  } = useCatalog();
  const searchParams = useSearchParams();
  const router = useRouter();

  const resolveInitialCategory = (): CategorySlug | null => {
    const rawCat = searchParams.get("category");
    const rawSub = searchParams.get("subcategory");
    if (rawSub && LEGACY_SUBCATEGORY_REDIRECTS[rawSub]) {
      return LEGACY_SUBCATEGORY_REDIRECTS[rawSub];
    }
    if (rawCat && CATEGORIES.some((c) => c.slug === rawCat)) {
      return rawCat as CategorySlug;
    }
    return null;
  };

  const resolveInitialSubcategory = (): SubcategorySlug | null => {
    const rawSub = searchParams.get("subcategory");
    if (
      rawSub &&
      OTHERS_SUBCATEGORIES.some((s) => s.slug === rawSub)
    ) {
      return rawSub as SubcategorySlug;
    }
    return null;
  };

  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | null>(
    resolveInitialCategory
  );
  const [selectedSubcategory, setSelectedSubcategory] =
    useState<SubcategorySlug | null>(resolveInitialSubcategory);
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") ?? "");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  useEffect(() => {
    const rawSub = searchParams.get("subcategory");
    if (rawSub && LEGACY_SUBCATEGORY_REDIRECTS[rawSub]) {
      const migratedSlug = LEGACY_SUBCATEGORY_REDIRECTS[rawSub];
      setSelectedCategory(migratedSlug);
      setSelectedSubcategory(null);
      setSearchQuery(searchParams.get("q") ?? "");
      router.replace(`/products?category=${migratedSlug}`, { scroll: false });
      return;
    }

    const rawCat = searchParams.get("category");
    setSelectedCategory(
      rawCat && CATEGORIES.some((c) => c.slug === rawCat)
        ? (rawCat as CategorySlug)
        : null
    );
    setSelectedSubcategory(
      rawSub && OTHERS_SUBCATEGORIES.some((s) => s.slug === rawSub)
        ? (rawSub as SubcategorySlug)
        : null
    );
    setSearchQuery(searchParams.get("q") ?? "");
  }, [searchParams, router, CATEGORIES, OTHERS_SUBCATEGORIES]);

  const selectCategory = (cat: CategorySlug | null) => {
    setSelectedCategory(cat);
    setSelectedSubcategory(null);
    setSearchQuery("");
    router.replace(cat ? `/products?category=${cat}` : "/products", {
      scroll: false,
    });
  };

  const selectSubcategory = (sub: SubcategorySlug | null) => {
    setSelectedSubcategory(sub);
    setSearchQuery("");
    router.replace(
      sub
        ? `/products?category=others&subcategory=${sub}`
        : "/products?category=others",
      { scroll: false }
    );
  };

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const showSubcategoryGrid =
    !trimmedQuery && selectedCategory === "others" && !selectedSubcategory;
  const showCategoryGrid = !trimmedQuery && !selectedCategory;

  const visibleProducts = useMemo(() => {
    if (showCategoryGrid || showSubcategoryGrid) return [];
    return PRODUCTS.filter((p) => {
      if (selectedCategory && p.category !== selectedCategory) return false;
      if (
        selectedCategory === "others" &&
        selectedSubcategory &&
        p.subcategory !== selectedSubcategory
      ) {
        return false;
      }
      if (trimmedQuery && !matchesProductSearch(p, trimmedQuery)) {
        return false;
      }
      return true;
    });
  }, [
    PRODUCTS,
    showCategoryGrid,
    showSubcategoryGrid,
    selectedCategory,
    selectedSubcategory,
    trimmedQuery,
  ]);

  const currentCatObj = selectedCategory
    ? CATEGORIES.find((c) => c.slug === selectedCategory)
    : null;
  const currentSubObj = selectedSubcategory
    ? OTHERS_SUBCATEGORIES.find((s) => s.slug === selectedSubcategory)
    : null;

  const hasBottleOptionsInView =
    selectedCategory === "vati-gutika" ||
    selectedCategory === "guggul" ||
    selectedCategory === "loh-mandur" ||
    selectedCategory === "ras-rasayan" ||
    selectedCategory === "swarna-yukta";

  return (
    <>
      {/* Clean Header */}
      <section className="bg-forest-950 pt-32 pb-14 text-ivory-50 sm:pt-36 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-forest-900/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {currentCatObj
                    ? `${currentCatObj.moqSummary} · B2B Wholesale`
                    : `${CATEGORIES.length} Classical Categories · 350+ Formulations`}
                </span>
              </span>
              <h1 className="font-serif text-4xl font-semibold text-ivory-50 sm:text-5xl">
                {currentSubObj
                  ? `${currentSubObj.name} (${currentSubObj.hindiName})`
                  : currentCatObj
                    ? `${currentCatObj.name} (${currentCatObj.hindiName})`
                    : "B2B Wholesale Product Catalogue"}
              </h1>
              <p className="text-sm leading-relaxed text-ivory-200/85 sm:text-base">
                {currentSubObj
                  ? `${currentSubObj.description} Available for B2B bulk supply starting at 1 kg with no maximum limit.`
                  : currentCatObj
                    ? currentCatObj.description
                    : "Explore 350+ classical Shastrokt Ayurvedic formulations across 11 main categories with product-specific MOQs and bottle packaging options."}
              </p>
            </div>

            <a
              href={buildWhatsAppUrl({
                topic: "bulk",
                categoryName: currentCatObj?.name,
                moqSummary: currentCatObj?.moqSummary,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-forest-950 transition-colors hover:bg-gold-400"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Request Wholesale Rate Sheet</span>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-ivory-linen py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb + Search Bar */}
          <div className="flex flex-col gap-4 rounded-2xl border border-forest-800/12 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {selectedCategory && (
                <button
                  type="button"
                  onClick={() =>
                    selectedSubcategory
                      ? selectSubcategory(null)
                      : selectCategory(null)
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-forest-800/20 bg-ivory-100 px-4 py-2 text-xs font-semibold text-forest-900 hover:bg-ivory-200"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {selectedSubcategory ? "Back to Others" : "All Categories"}
                  </span>
                </button>
              )}
              <span className="text-xs font-medium text-ink-500">
                {showCategoryGrid
                  ? `${CATEGORIES.length} Main Categories`
                  : showSubcategoryGrid
                    ? `${OTHERS_SUBCATEGORIES.length} Subcategories in Others`
                    : `${visibleProducts.length} Formulations`}
              </span>
            </div>

            <div className="relative w-full sm:max-w-sm">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500"
                aria-hidden="true"
              />
              <input
                type="text"
                role="searchbox"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products (e.g. Swarna Bhasma, Rasraj Ras)..."
                aria-label="Search Ayurvedic products"
                className="w-full rounded-full border border-forest-800/20 bg-ivory-50 py-2.5 pl-11 pr-10 text-sm text-ink-900 placeholder:text-ink-500 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink-500 hover:bg-ivory-200"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Quick Category Filter Pills */}
          <nav
            aria-label="Product category filters"
            className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:thin]"
          >
            <button
              type="button"
              onClick={() => selectCategory(null)}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                !selectedCategory
                  ? "border-forest-900 bg-forest-900 text-ivory-50"
                  : "border-forest-800/15 bg-white text-forest-900 hover:border-gold-500/60 hover:bg-ivory-100"
              }`}
            >
              All Categories ({CATEGORIES.length})
            </button>
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => selectCategory(cat.slug)}
                  className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? "border-forest-900 bg-forest-900 text-ivory-50"
                      : "border-forest-800/15 bg-white text-forest-900 hover:border-gold-500/60 hover:bg-ivory-100"
                  }`}
                >
                  {cat.name}{" "}
                  <span
                    className={
                      active ? "text-gold-300 tabular-nums" : "text-ink-500 tabular-nums"
                    }
                  >
                    ({cat.count})
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Category-Specific MOQ Info Panels */}
          {selectedCategory === "swarna-yukta" && !trimmedQuery && (
            <div className="rounded-2xl border border-gold-500/40 bg-white p-5 shadow-sm">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
                    Swarna Yukta MOQ Rules
                  </p>
                  <h2 className="font-serif text-xl font-semibold text-forest-950">
                    Minimum 1,000 Tablets or 100 gm Bulk Per Order
                  </h2>
                  <p className="text-xs text-ink-600">
                    Select any Swarna Yukta product below to choose between bulk
                    tablets (1,000 min), bulk weight (100 gm min), or bottle
                    packaging (30 Tablets / 60 Tablets Bottle —{" "}
                    <strong>{BOTTLE_PACKAGING_MOQ} Bottles min</strong> · 40–80
                    tablets/bottle*, *Conditions apply).
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-2 text-xs font-semibold">
                  <span className="rounded-full bg-ivory-100 px-3 py-1.5 text-forest-950">
                    1,000 Tablets Min
                  </span>
                  <span className="rounded-full bg-ivory-100 px-3 py-1.5 text-forest-950">
                    100 gm Bulk Min
                  </span>
                  <span className="rounded-full bg-gold-500/20 px-3 py-1.5 text-forest-950">
                    100 Bottles Min
                  </span>
                </div>
              </div>
            </div>
          )}

          {selectedCategory === "bahumulya" && !trimmedQuery && (
            <div className="rounded-2xl border border-gold-500/40 bg-white p-5 shadow-sm">
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
                    Bahumulya Product-Wise MOQ Schedule
                  </p>
                  <h2 className="font-serif text-xl font-semibold text-forest-950">
                    Individual Minimum Order Quantities Apply Per Formulation
                  </h2>
                  <p className="mt-1 text-xs text-ink-600">
                    Each precious Bahumulya Bhasma carries its own minimum gram
                    order quantity. Quantities below the specified minimum are
                    blocked at enquiry submission.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                  {PRODUCTS.filter((p) => p.category === "bahumulya").map(
                    (item) => {
                      const moq = getPrimaryMoq(item);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveProduct(item)}
                          className="flex items-center justify-between gap-2 rounded-xl border border-forest-800/12 bg-ivory-50 px-3 py-2 text-left text-xs transition-colors hover:border-gold-500 hover:bg-ivory-100"
                        >
                          <span className="font-medium text-forest-950 truncate">
                            {item.name}
                          </span>
                          <span className="shrink-0 font-semibold text-gold-600 tabular-nums">
                            {formatMoqUnitValue(moq.minQty, moq.unit)}
                          </span>
                        </button>
                      );
                    }
                  )}
                </div>
              </div>
            </div>
          )}

          {hasBottleOptionsInView &&
            selectedCategory !== "swarna-yukta" &&
            !trimmedQuery && (
              <div className="flex flex-col gap-2 rounded-2xl border border-forest-800/12 bg-white px-5 py-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2.5 text-xs text-ink-700">
                  <Package
                    className="h-4 w-4 shrink-0 text-gold-600"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-forest-950">
                      Bottle Packaging MOQ Available:
                    </strong>{" "}
                    30 Tablets Bottle or 60 Tablets Bottle —{" "}
                    <strong className="text-forest-950">
                      Minimum {BOTTLE_PACKAGING_MOQ} Bottles
                    </strong>{" "}
                    per option (40–80 tablets/bottle*, *Conditions apply).
                  </span>
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-600">
                  Or 1 kg+ Bulk Supply
                </span>
              </div>
            )}

          {/* 1. Main 11-Category Grid */}
          {showCategoryGrid && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {CATEGORIES.map((cat) => (
                <Tilt3DCard key={cat.slug} maxTilt={8} className="rounded-3xl">
                  <button
                    type="button"
                    onClick={() => selectCategory(cat.slug)}
                    className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-forest-800/12 bg-white text-left shadow-sm transition-shadow hover:border-gold-500/50 hover:shadow-xl"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-ivory-100">
                      <Image
                        src={cat.image}
                        alt={`${cat.name} — Ayurco Pharma`}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-forest-950/65 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                        <span className="rounded-full bg-ivory-50/95 px-3 py-1 text-xs font-semibold text-forest-950">
                          {cat.count} Formulations
                        </span>
                        <span className="rounded-full bg-forest-950/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold-300">
                          {cat.moqSummary}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-gold-600">
                          {cat.hindiName}
                        </p>
                        <h2 className="mt-1 font-serif text-2xl font-semibold text-forest-950">
                          {cat.name}
                        </h2>
                        <p className="mt-2 text-sm text-ink-500">
                          {cat.description}
                        </p>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest-800 group-hover:text-gold-600">
                        <span>View Category</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                </Tilt3DCard>
              ))}
            </div>
          )}

          {/* 2. Subcategory Grid for Remaining "Others" (Pishti & Pak / Avaleha) */}
          {showSubcategoryGrid && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {OTHERS_SUBCATEGORIES.map((sub) => {
                const subCount = PRODUCTS.filter(
                  (p) => p.category === "others" && p.subcategory === sub.slug
                ).length;
                return (
                  <Tilt3DCard key={sub.slug} maxTilt={8} className="rounded-3xl">
                    <button
                      type="button"
                      onClick={() => selectSubcategory(sub.slug)}
                      className="group flex h-full w-full flex-col justify-between rounded-3xl border border-forest-800/12 bg-white p-6 text-left shadow-sm transition-all hover:border-gold-500/50 hover:shadow-xl"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold uppercase tracking-widest text-gold-600">
                            {sub.hindiName}
                          </span>
                          <span className="rounded-full bg-ivory-100 px-3 py-1 text-xs font-semibold text-forest-900">
                            {subCount} Products
                          </span>
                        </div>
                        <h2 className="mt-3 font-serif text-2xl font-semibold text-forest-950">
                          {sub.name}
                        </h2>
                        <p className="mt-2 text-sm text-ink-500">
                          {sub.description}
                        </p>
                      </div>
                      <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest-800 group-hover:text-gold-600">
                        <span>Explore Formulations</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>
                  </Tilt3DCard>
                );
              })}
            </div>
          )}

          {/* 3. Product Cards Grid */}
          {!showCategoryGrid && !showSubcategoryGrid && (
            <>
              {visibleProducts.length > 0 ? (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {visibleProducts.map((product) => {
                    const primaryMoq = getPrimaryMoq(product);
                    return (
                      <Tilt3DCard
                        key={product.id}
                        maxTilt={7}
                        className="rounded-2xl"
                      >
                        <article className="flex h-full flex-col justify-between rounded-2xl border border-forest-800/12 bg-white p-5 shadow-sm transition-shadow hover:border-gold-500/45 hover:shadow-lg">
                          <div className="flex items-start gap-4">
                            {product.image && (
                              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-forest-800/10 bg-ivory-50">
                                <Image
                                  src={product.image}
                                  alt={product.name}
                                  fill
                                  sizes="160px"
                                  className="object-cover"
                                />
                              </div>
                            )}
                            <div className="min-w-0 flex-1">
                              <span className="inline-block rounded-full bg-ivory-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-forest-800">
                                {product.subcategoryName ?? product.categoryName}
                              </span>
                              <h2 className="mt-1.5 font-serif text-xl font-semibold text-forest-950">
                                {product.name}
                              </h2>
                              <p className="mt-1 text-xs font-semibold text-gold-600">
                                {product.moqLabel}
                              </p>
                              {product.bottlePackaging && (
                                <p className="mt-0.5 text-[11px] text-ink-500">
                                  30 / 60 Tablets Bottle available (100 min)
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="mt-5 flex items-center gap-2 border-t border-forest-800/10 pt-3.5">
                            <button
                              type="button"
                              onClick={() => setActiveProduct(product)}
                              className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-forest-800/20 bg-ivory-50 px-3.5 text-xs font-semibold text-forest-900 hover:bg-ivory-200"
                            >
                              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Order &amp; MOQ</span>
                            </button>
                            <a
                              href={buildWhatsAppUrl({
                                topic: "bulk",
                                productName: product.name,
                                categoryName:
                                  product.subcategoryName ?? product.categoryName,
                                quantityLabel: formatMoqUnitValue(
                                  primaryMoq.minQty,
                                  primaryMoq.unit
                                ),
                              })}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-forest-800 px-4 text-xs font-semibold uppercase tracking-wider text-ivory-50 hover:bg-forest-700"
                            >
                              <MessageCircle
                                className="h-3.5 w-3.5 text-gold-300"
                                aria-hidden="true"
                              />
                              <span>Bulk Quote</span>
                            </a>
                          </div>
                        </article>
                      </Tilt3DCard>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-3xl border border-forest-800/12 bg-white px-6 py-14 text-center shadow-sm">
                  <p className="font-serif text-2xl font-semibold text-forest-950">
                    No formulations matched &ldquo;{searchQuery}&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="mt-4 rounded-full bg-forest-800 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory-50"
                  >
                    Clear Search
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
      />
    </>
  );
}
