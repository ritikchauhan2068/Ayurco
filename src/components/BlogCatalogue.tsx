"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Factory,
  FlaskConical,
  Scale,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useCatalog } from "@/components/CatalogProvider";
import { BLOG_CATEGORIES } from "@/data/blog";

const KNOWLEDGE_PILLARS = [
  {
    icon: FlaskConical,
    category: "Rasa Shastra & Formulations",
    title: "Ras Rasayan, Parpati & Kupipakva",
    note: "Deep dives on Kajjali, Puta calcination & classical preparations.",
  },
  {
    icon: Scale,
    category: "Formulation Comparisons",
    title: "Head-to-Head SKU Guides",
    note: "Panchaskar vs Avipattikar, Yograj vs Mahayograj & Parpati vs Bhasma.",
  },
  {
    icon: ShieldCheck,
    category: "Raw Material & Shodhana",
    title: "Shodhit Dravya Purification",
    note: "Shuddha Guggulu resin grading, milk/Kwath Shodhana & raw screening.",
  },
  {
    icon: Factory,
    category: "Quality & Bulk Buying",
    title: "Pariksha & B2B Procurement",
    note: "Bhasma Pariksha tests, 80-mesh sieve standards & contract MOQs.",
  },
] as const;

export function BlogCatalogue() {
  const { blogs: BLOG_ARTICLES } = useCatalog();
  const [activeCategory, setActiveCategory] = useState<string>("All Articles");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const catMatch =
        activeCategory === "All Articles" ||
        article.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const hay =
        `${article.title} ${article.subtitle} ${article.summary} ${article.category} ${article.keyTakeaways.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [BLOG_ARTICLES, activeCategory, searchQuery]);

  const showFeatured =
    activeCategory === "All Articles" && searchQuery.trim() === "";
  const featuredArticle = showFeatured ? filteredArticles[0] : null;
  const gridArticles = showFeatured
    ? filteredArticles.slice(1)
    : filteredArticles;

  return (
    <>
      {/* Editorial & B2B Knowledge Header */}
      <section className="bg-forest-950 pt-32 pb-16 text-ivory-50 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-300 tabular-nums">
                Ayurco Pharma Knowledge Hub · {BLOG_ARTICLES.length} Technical Guides
              </p>
              <h1 className="font-serif text-4xl font-semibold text-ivory-50 text-balance sm:text-5xl">
                Ayurvedic Formulations, Shodhana &amp; Bulk Buying Blog
              </h1>
              <p className="text-sm leading-relaxed text-ivory-200/85 sm:text-base">
                Classical Shastrokt formulation comparisons, Rasa Shastra process
                guides, raw material purification notes, and B2B procurement
                checklists from our Hathras unit since 1995.
              </p>
            </div>

            {/* Search bar */}
            <div className="w-full max-w-md space-y-3">
              <label htmlFor="blog-search" className="sr-only">
                Search Ayurvedic articles
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ivory-200/60"
                  aria-hidden="true"
                />
                <input
                  id="blog-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Ras Rasayan, Parpati, Guggulu, Shodhana, Bhasma..."
                  className="w-full rounded-full border border-gold-400/30 bg-forest-900/80 py-3 pr-10 pl-11 text-sm text-ivory-50 placeholder:text-ivory-200/50 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/40"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-ivory-200/70 hover:text-ivory-50"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs text-ivory-200/75">
                <Link
                  href="/contract-manufacturing"
                  className="inline-flex items-center gap-1.5 font-semibold text-gold-300 hover:text-gold-200"
                >
                  <Factory className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Manufacturing &amp; Quote Desk →</span>
                </Link>
                <Link
                  href="/products"
                  className="font-medium text-ivory-200/80 underline decoration-ivory-200/30 underline-offset-4 hover:text-ivory-50"
                >
                  Browse 350+ Formulations
                </Link>
              </div>
            </div>
          </div>

          {/* 4 Topic Quick-Select Pillars */}
          <div className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {KNOWLEDGE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              const isSelected = activeCategory === pillar.category;
              return (
                <button
                  key={pillar.category}
                  type="button"
                  onClick={() => setActiveCategory(pillar.category)}
                  className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 ${
                    isSelected
                      ? "border-gold-400 bg-forest-900 text-ivory-50"
                      : "border-gold-400/20 bg-forest-900/45 text-ivory-100 hover:border-gold-400/50 hover:bg-forest-900/70"
                  }`}
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold-500/15 text-gold-300">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-serif text-sm font-semibold text-ivory-50">
                      {pillar.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ivory-200/70">
                      {pillar.note}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter articles by topic"
            className="mt-8 flex flex-wrap gap-2 border-t border-ivory-100/10 pt-6"
          >
            {BLOG_CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 ${
                    selected
                      ? "bg-gold-500 text-forest-950"
                      : "border border-gold-400/25 bg-forest-900/60 text-ivory-200 hover:border-gold-400/60 hover:text-ivory-50"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Articles Body */}
      <section className="bg-ivory-linen py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredArticles.length === 0 ? (
            <div className="rounded-3xl border border-forest-800/12 bg-white px-6 py-16 text-center shadow-sm">
              <BookOpen
                className="mx-auto h-10 w-10 text-gold-600"
                aria-hidden="true"
              />
              <h2 className="mt-4 font-serif text-2xl font-semibold text-forest-950">
                No Matching Guides Found
              </h2>
              <p className="mt-2 text-sm text-ink-500">
                Try resetting your search query or browsing all formulation and
                manufacturing articles.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("All Articles");
                  setSearchQuery("");
                }}
                className="mt-6 inline-flex items-center rounded-full bg-forest-800 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory-50 hover:bg-forest-700"
              >
                Show All Articles
              </button>
            </div>
          ) : (
            <div className="space-y-12">
              {/* Featured Lead Guide */}
              {featuredArticle && (
                <Link
                  href={`/blog/${featuredArticle.slug}`}
                  className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-forest-800/12 bg-white shadow-sm transition-shadow hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 lg:grid-cols-12"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-ivory-100 lg:col-span-6 lg:aspect-auto lg:min-h-[380px]">
                    <Image
                      src={featuredArticle.coverImage}
                      alt={featuredArticle.coverAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      priority
                    />
                  </div>
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
                    <div className="space-y-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-600 tabular-nums">
                        Featured Guide · {featuredArticle.category} ·{" "}
                        {featuredArticle.readTime}
                      </p>
                      <h2 className="font-serif text-2xl font-semibold leading-snug text-forest-950 transition-colors group-hover:text-forest-700 sm:text-3xl">
                        {featuredArticle.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-ink-700 sm:text-base">
                        {featuredArticle.summary}
                      </p>

                      {/* Key Insights Preview */}
                      <ul className="space-y-2 border-t border-forest-800/10 pt-4 text-xs text-ink-700">
                        {featuredArticle.keyTakeaways.slice(0, 3).map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <CheckCircle2
                              aria-hidden="true"
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-botanical-600"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 flex items-center justify-between border-t border-forest-800/10 pt-5 text-xs font-semibold text-forest-800">
                      <span className="font-medium text-ink-500 tabular-nums">
                        {featuredArticle.publishedDate}
                      </span>
                      <span className="inline-flex items-center gap-1.5 uppercase tracking-wider group-hover:text-gold-600">
                        <span>Read Full Guide</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              )}

              {/* Article Grid */}
              {gridArticles.length > 0 && (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {gridArticles.map((article) => (
                    <Link
                      key={article.slug}
                      href={`/blog/${article.slug}`}
                      className="group flex flex-col overflow-hidden rounded-3xl border border-forest-800/12 bg-white shadow-sm transition-shadow hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-ivory-100">
                        <Image
                          src={article.coverImage}
                          alt={article.coverAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div className="space-y-3">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-gold-600 tabular-nums">
                            {article.category} · {article.readTime}
                          </p>
                          <h2 className="font-serif text-xl font-semibold leading-snug text-forest-950 transition-colors group-hover:text-forest-700">
                            {article.title}
                          </h2>
                          <p className="line-clamp-3 text-sm leading-relaxed text-ink-700">
                            {article.summary}
                          </p>
                          {article.keyTakeaways[0] && (
                            <p className="border-t border-forest-800/10 pt-3 text-xs leading-relaxed text-forest-900/90">
                              <span className="font-semibold text-botanical-600">
                                Key Point:{" "}
                              </span>
                              {article.keyTakeaways[0]}
                            </p>
                          )}
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-forest-800/10 pt-4 text-xs">
                          <span className="font-medium text-ink-500 tabular-nums">
                            {article.publishedDate}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-forest-800 group-hover:text-gold-600">
                            <span>Read Guide</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* B2B Conversion & Manufacturing Banner */}
          <div className="mt-16 rounded-3xl border border-gold-400/30 bg-forest-900 p-8 text-ivory-50 shadow-sm sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
                  Bulk Supply &amp; Private Labeling · Hathras, UP
                </p>
                <h2 className="font-serif text-2xl font-semibold text-ivory-50 sm:text-3xl">
                  Need Classical Formulations in Bulk or Under Your Brand Label?
                </h2>
                <p className="text-sm leading-relaxed text-ivory-200/80">
                  Request evaluation samples, inspect batch specifications, or
                  launch any of our 350+ Shastrokt formulations under turnkey
                  contract manufacturing.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contract-manufacturing"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-forest-950 transition-colors hover:bg-gold-400"
                >
                  <span>Manufacturing &amp; Quote</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-gold-400/40 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-ivory-50 transition-colors hover:border-gold-300 hover:bg-forest-800"
                >
                  <span>View All 350+ Products</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
