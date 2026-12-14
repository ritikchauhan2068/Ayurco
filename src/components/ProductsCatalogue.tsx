"use client";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  MessageCircle,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { ProductDetailModal } from "@/components/ProductDetailModal";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import { buildWhatsAppUrl } from "@/data/company";
import {
  CATEGORIES,
  OTHERS_SUBCATEGORIES,
  PRODUCTS,
  type CategorySlug,
  type Product,
  type SubcategorySlug,
} from "@/data/products";

export function ProductsCatalogue() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialCat = searchParams.get("category") as CategorySlug | null;
  const initialSub = searchParams.get("subcategory") as SubcategorySlug | null;
  const initialQ = searchParams.get("q") ?? "";

  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | null>(
    initialCat && CATEGORIES.some((c) => c.slug === initialCat)
      ? initialCat
      : null
  );
  const [selectedSubcategory, setSelectedSubcategory] =
    useState<SubcategorySlug | null>(
      initialSub && OTHERS_SUBCATEGORIES.some((s) => s.slug === initialSub)
        ? initialSub
        : null
    );
  const [searchQuery, setSearchQuery] = useState(initialQ);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  useEffect(() => {
    const cat = searchParams.get("category") as CategorySlug | null;
    const sub = searchParams.get("subcategory") as SubcategorySlug | null;
    const q = searchParams.get("q") ?? "";
    setSelectedCategory(
      cat && CATEGORIES.some((c) => c.slug === cat) ? cat : null
    );
    setSelectedSubcategory(
      sub && OTHERS_SUBCATEGORIES.some((s) => s.slug === sub) ? sub : null
    );
    setSearchQuery(q);
  }, [searchParams]);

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

  // Mode:
  // 1. If search query entered -> show matching simple product cards across current scope (or all 91)
  // 2. Else if no category selected -> show clean 7 Category Cards (like previous site)
  // 3. Else if category === "others" and no subcategory selected -> show clean 6 Subcategory Cards
  // 4. Else -> show clean simple Product Cards for the active category/subcategory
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
      if (trimmedQuery) {
        const hay = `${p.name} ${p.categoryName} ${p.subcategoryName ?? ""}`.toLowerCase();
        if (!hay.includes(trimmedQuery)) return false;
      }
      return true;
    });
  }, [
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

  return (
    <>
      {/* Clean Header */}
      <section className="bg-forest-950 pt-32 pb-14 text-ivory-50 sm:pt-36 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-forest-900/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>B2B Bulk Catalogue · MOQ 5 kg+ · No Limit</span>
              </span>
              <h1 className="font-serif text-4xl font-semibold text-ivory-50 sm:text-5xl">
                {currentSubObj
                  ? `${currentSubObj.name} (${currentSubObj.hindiName}) — Bulk Supply`
                  : currentCatObj
                    ? `${currentCatObj.name} (${currentCatObj.hindiName}) — Bulk Supply`
                    : "B2B Wholesale Product Catalogue"}
              </h1>
              <p className="text-sm leading-relaxed text-ivory-200/85 sm:text-base">
                {currentSubObj
                  ? `${currentSubObj.description} Available for B2B orders starting at 5 kg with no maximum limit.`
                  : currentCatObj
                    ? `${currentCatObj.description} Minimum bulk quantity 5 kg with unlimited batch capacity.`
                    : "Explore 200+ classical Shastrokt Ayurvedic formulations available for wholesale & contract supply from 5 kg minimum to unlimited commercial tonnage."}
              </p>
            </div>

            <a
              href={buildWhatsAppUrl({ topic: "bulk" })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-forest-950 hover:bg-gold-400 transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Request Bulk Rate Sheet (5 kg+)</span>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-ivory-linen py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Simple Breadcrumb + Search Bar */}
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
                  ? "7 Classical Categories"
                  : showSubcategoryGrid
                    ? "6 Specialized Subcategories"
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
                placeholder="Search products (e.g. Triphala, Bhasma)..."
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

          {/* 1. Simple 7-Category Grid with 3D Tilt Cards */}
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
                        alt={cat.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-4 rounded-full bg-ivory-50/95 px-3 py-1 text-xs font-semibold text-forest-950">
                        {cat.count} Formulations
                      </span>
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

          {/* 2. Simple 6-Subcategory Grid when "Others" is chosen */}
          {showSubcategoryGrid && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {OTHERS_SUBCATEGORIES.map((sub) => {
                const subCount = PRODUCTS.filter(
                  (p) => p.subcategory === sub.slug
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

          {/* 3. Simple, Clean Formulation Cards (with 3D Tilt) */}
          {!showCategoryGrid && !showSubcategoryGrid && (
            <>
              {visibleProducts.length > 0 ? (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {visibleProducts.map((product) => (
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
                              MOQ: 5 kg+ · No Maximum Limit
                              {product.packSize ? ` · ${product.packSize}` : ""}
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 flex items-center gap-2 border-t border-forest-800/10 pt-3.5">
                          <button
                            type="button"
                            onClick={() => setActiveProduct(product)}
                            className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-forest-800/20 bg-ivory-50 px-3.5 text-xs font-semibold text-forest-900 hover:bg-ivory-200"
                          >
                            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Bulk Specs</span>
                          </button>
                          <a
                            href={buildWhatsAppUrl({
                              topic: "bulk",
                              productName: product.name,
                              categoryName:
                                product.subcategoryName ?? product.categoryName,
                              quantityKg: "5",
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
                  ))}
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

          {/* Complete SSR-Crawlable Wholesale Formulation Directory (MOQ 5 kg+) */}
          <div className="rounded-3xl border border-forest-800/12 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col justify-between gap-3 border-b border-forest-800/10 pb-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                  Complete B2B Formulation Index · MOQ 5 kg+ · No Upper Limit
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-forest-950">
                  All Available Wholesale Ayurvedic Products
                </h2>
              </div>
              <p className="text-xs text-ink-500">
                Click any product below to view specifications &amp; request bulk
                pricing.
              </p>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {CATEGORIES.map((cat) => {
                const catProducts = PRODUCTS.filter(
                  (p) => p.category === cat.slug
                );
                return (
                  <div
                    key={cat.slug}
                    className="rounded-2xl border border-forest-800/10 bg-ivory-50/70 p-4"
                  >
                    <h3 className="font-serif text-lg font-semibold text-forest-950">
                      {cat.name}{" "}
                      <span className="text-xs font-normal text-gold-600">
                        ({cat.hindiName})
                      </span>
                    </h3>
                    <ul className="mt-2.5 flex flex-wrap gap-1.5">
                      {catProducts.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => setActiveProduct(item)}
                            className="rounded-lg border border-forest-800/15 bg-white px-2.5 py-1 text-left text-xs font-medium text-forest-900 transition-colors hover:border-gold-500 hover:bg-forest-900 hover:text-ivory-50"
                          >
                            {item.name}
                          </button>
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

      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
      />
    </>
  );
}
