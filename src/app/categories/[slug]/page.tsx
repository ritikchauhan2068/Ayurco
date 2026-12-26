import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/company";
import { getProductImage } from "@/data/products";
import { getPublicCatalog } from "@/lib/catalog";
import {
  buildCategoryDetailJsonLd,
  getCategoryCanonicalPath,
  getDefaultCategorySeo,
  getProductCanonicalPath,
  safeJsonLd,
} from "@/lib/seo";

export const revalidate = 60;
export const dynamicParams = true;

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const catalog = await getPublicCatalog();
  const category = catalog.categories.find(
    (c) => c.slug.toLowerCase() === decodeURIComponent(slug).toLowerCase()
  );

  if (!category) {
    return {
      title: "Category Not Found | Ayurco Pharma",
      robots: { index: false, follow: false },
    };
  }

  const seo = getDefaultCategorySeo(category);

  return {
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical: seo.canonical,
    },
    robots: seo.indexable
      ? { index: true, follow: true }
      : { index: false, follow: true },
    openGraph: {
      type: "website",
      title: seo.title,
      description: seo.description,
      url: seo.canonical,
      images: [
        {
          url: seo.ogImage,
          alt: seo.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [seo.ogImage],
    },
  };
}

export default async function CategoryDetailPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const catalog = await getPublicCatalog();
  const category = catalog.categories.find(
    (c) => c.slug.toLowerCase() === decodeURIComponent(slug).toLowerCase()
  );

  if (!category) {
    notFound();
  }

  const products = catalog.products.filter((p) => p.category === category.slug);
  const otherCategories = catalog.categories
    .filter((c) => c.slug !== category.slug)
    .slice(0, 6);
  const seo = getDefaultCategorySeo(category);
  const structuredData = buildCategoryDetailJsonLd(category, products);

  const whatsappHref = buildWhatsAppUrl({
    topic: "bulk",
    categoryName: category.name,
  });

  return (
    <div className="bg-ivory-linen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(structuredData) }}
      />

      {/* Header */}
      <section className="bg-forest-950 pt-28 pb-14 text-ivory-50 sm:pt-36 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-ivory-200/70"
          >
            <Link href="/" className="hover:text-gold-300">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/products/" className="hover:text-gold-300">
              Products
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ivory-50">{category.name}</span>
          </nav>

          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">
                {category.hindiName ? `${category.hindiName} · ` : ""}
                {category.moqSummary}
              </p>
              <h1 className="font-serif text-4xl font-semibold text-ivory-50 sm:text-5xl">
                {category.name}
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-ivory-200/85 sm:text-base">
                {category.description}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gold-500 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-forest-950 transition hover:bg-gold-400"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Request Bulk Quote</span>
                </a>
                <Link
                  href="/contact/"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ivory-200/30 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory-50 transition hover:bg-white/10"
                >
                  <span>Contact Wholesale Desk</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-gold-400/25 bg-forest-900">
                <Image
                  src={category.image}
                  alt={seo.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest-950 sm:text-3xl">
              {category.name} Formulations ({products.length})
            </h2>
            <p className="mt-1 text-sm text-ink-500">
              Select any product to review verified packaging, MOQ rules, and
              request a direct B2B quotation.
            </p>
          </div>
          <Link
            href="/products/"
            className="text-xs font-semibold uppercase tracking-wider text-forest-800 hover:text-gold-600"
          >
            View All Categories →
          </Link>
        </div>

        {products.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-forest-800/12 bg-white p-10 text-center text-sm text-ink-500">
            No published products are currently listed in this category. Contact
            our Hathras desk for custom batch availability.
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => {
              const imgSrc = getProductImage(product, catalog.categories);
              return (
                <article
                  key={product.id}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-forest-800/12 bg-white shadow-sm transition hover:border-gold-500/45 hover:shadow-lg"
                >
                  <Link
                    href={getProductCanonicalPath(product)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-ivory-100"
                  >
                    <Image
                      src={imgSrc}
                      alt={
                        product.imageAlt?.trim() ||
                        `${product.name} — Ayurco Pharma ${category.name}`
                      }
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {product.hasGold && (
                      <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-gold-500/95 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-forest-950">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        Swarna Yukta
                      </span>
                    )}
                  </Link>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-forest-950">
                        <Link
                          href={getProductCanonicalPath(product)}
                          className="hover:text-forest-800"
                        >
                          {product.name}
                        </Link>
                      </h3>
                      <p className="mt-1 text-xs font-medium text-gold-700">
                        {product.moqLabel}
                      </p>
                      <p className="mt-2 line-clamp-2 text-sm text-ink-500">
                        {product.verifiedNote}
                      </p>
                    </div>
                    <div className="mt-4 border-t border-forest-800/10 pt-3">
                      <Link
                        href={getProductCanonicalPath(product)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest-800 hover:text-gold-600"
                      >
                        <span>View Product &amp; MOQ</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Explore Other Categories */}
        {otherCategories.length > 0 && (
          <section className="mt-16 border-t border-forest-800/10 pt-10">
            <h2 className="font-serif text-2xl font-semibold text-forest-950">
              Explore Other Ayurvedic Categories
            </h2>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {otherCategories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={getCategoryCanonicalPath(cat)}
                  className="rounded-full border border-forest-800/15 bg-white px-4 py-2 text-xs font-semibold text-forest-900 transition hover:border-gold-500 hover:bg-ivory-100"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </section>
        )}
      </section>
    </div>
  );
}
