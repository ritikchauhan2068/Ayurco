import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Package,
  Scale,
  Sparkles,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/data/company";
import { getProductImage, type Product } from "@/data/products";
import { getPublicCatalog } from "@/lib/catalog";
import {
  buildProductDetailJsonLd,
  getCategoryCanonicalPath,
  getDefaultProductSeo,
  getProductCanonicalPath,
  safeJsonLd,
} from "@/lib/seo";

export const revalidate = 60;
export const dynamicParams = true;

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

function findProduct(products: Product[], slug: string): Product | undefined {
  const decoded = decodeURIComponent(slug).toLowerCase();
  return products.find(
    (p) =>
      (p.slug ?? p.id).toLowerCase() === decoded ||
      p.id.toLowerCase() === decoded
  );
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const catalog = await getPublicCatalog();
  const product = findProduct(catalog.products, slug);

  if (!product) {
    return {
      title: "Product Not Found | Ayurco Pharma",
      robots: { index: false, follow: false },
    };
  }

  const seo = getDefaultProductSeo(product);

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

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const catalog = await getPublicCatalog();
  const product = findProduct(catalog.products, slug);

  if (!product) {
    notFound();
  }

  const category = catalog.categories.find((c) => c.slug === product.category);
  const seo = getDefaultProductSeo(product);
  const imageSrc = getProductImage(product, catalog.categories);
  const categoryPath = getCategoryCanonicalPath({ slug: product.category });
  const relatedProducts = catalog.products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const whatsappHref = buildWhatsAppUrl({
    topic: "product",
    productName: product.name,
    categoryName: product.subcategoryName ?? product.categoryName,
  });

  const structuredData = buildProductDetailJsonLd(product, category);

  return (
    <article className="bg-ivory-linen pt-28 pb-20 sm:pt-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(structuredData) }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-ink-500"
        >
          <Link href="/" className="hover:text-forest-900">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/products/" className="hover:text-forest-900">
            Products
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={categoryPath} className="hover:text-forest-900">
            {category?.name ?? product.categoryName}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-forest-950">{product.name}</span>
        </nav>

        {/* Main Product Showcase */}
        <div className="mt-6 grid gap-8 rounded-3xl border border-forest-800/12 bg-white p-6 shadow-sm lg:grid-cols-12 lg:p-8">
          {/* Imagery */}
          <div className="space-y-4 lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-forest-800/10 bg-ivory-100">
              <Image
                src={imageSrc}
                alt={seo.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover"
              />
            </div>

            {product.secondaryImage && (
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-forest-800/10 bg-ivory-100">
                <Image
                  src={product.secondaryImage}
                  alt={`${product.name} alternate pack view — Ayurco Pharma`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover"
                />
              </div>
            )}
          </div>

          {/* Verified Product Details */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={categoryPath}
                  className="inline-flex items-center rounded-full bg-forest-950 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ivory-50 hover:bg-forest-800"
                >
                  {product.subcategoryName ?? product.categoryName}
                </Link>
                {product.hasGold && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-gold-500/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-forest-950">
                    <Sparkles className="h-3 w-3 text-gold-600" aria-hidden="true" />
                    Swarna Yukta
                  </span>
                )}
                {product.packSize && (
                  <span className="inline-flex items-center rounded-full border border-forest-800/15 bg-ivory-100 px-3 py-1 text-[11px] font-semibold text-forest-900">
                    {product.packSize}
                  </span>
                )}
              </div>

              <h1 className="mt-4 font-serif text-3xl font-semibold text-forest-950 sm:text-4xl">
                {product.name}
              </h1>

              {product.aliases && product.aliases.length > 0 && (
                <p className="mt-1.5 text-xs text-ink-500">
                  Also searched as: {product.aliases.join(", ")}
                </p>
              )}

              <p className="mt-4 text-sm leading-relaxed text-ink-700 sm:text-base">
                {product.description?.trim() || product.verifiedNote}
              </p>

              {product.description?.trim() && product.verifiedNote && (
                <p className="mt-3 flex items-start gap-2 rounded-xl border border-forest-800/10 bg-ivory-50 p-3.5 text-xs leading-relaxed text-ink-700">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-botanical-600"
                    aria-hidden="true"
                  />
                  <span>{product.verifiedNote}</span>
                </p>
              )}

              {/* Verified MOQ Options */}
              {product.moqOptions && product.moqOptions.length > 0 && (
                <section className="mt-6">
                  <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
                    <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Minimum Order Quantity (MOQ)</span>
                  </h2>
                  <p className="mt-1 text-sm font-medium text-forest-950">
                    {product.moqLabel}
                  </p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {product.moqOptions.map((opt) => (
                      <div
                        key={opt.id}
                        className="rounded-xl border border-forest-800/12 bg-ivory-50/70 p-3.5"
                      >
                        <p className="text-sm font-semibold text-forest-950">
                          {opt.label}
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-gold-700 tabular-nums">
                          Min {opt.minQty.toLocaleString("en-IN")} {opt.unitLabel}
                          {opt.hasUpperLimit ? "" : " · No upper limit"}
                        </p>
                        {opt.description && (
                          <p className="mt-1 text-xs text-ink-500">
                            {opt.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Bottle Packaging Options */}
              {product.bottlePackaging && product.bottlePackaging.length > 0 && (
                <section className="mt-6">
                  <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
                    <Package className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Bottle Packaging Options</span>
                  </h2>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {product.bottlePackaging.map((pkg) => (
                      <span
                        key={pkg.id}
                        className="rounded-lg border border-gold-400/40 bg-ivory-50 px-3 py-1.5 text-xs font-medium text-forest-900"
                      >
                        {pkg.label} · Min {pkg.minBottles} Bottles
                      </span>
                    ))}
                  </div>
                  <p className="mt-1.5 text-[11px] text-ink-500">
                    *Conditions apply
                  </p>
                </section>
              )}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 border-t border-forest-800/10 pt-5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-forest-800 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-ivory-50 transition hover:bg-forest-700"
              >
                <MessageCircle className="h-4 w-4 text-gold-300" aria-hidden="true" />
                <span>Request Quote on WhatsApp</span>
              </a>
              <Link
                href="/contact/"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full border border-forest-800/20 bg-white px-6 py-3 text-xs font-semibold uppercase tracking-wider text-forest-900 transition hover:bg-ivory-100"
              >
                <span>B2B Bulk Enquiry Form</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Back link */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href={categoryPath}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest-800 hover:text-gold-600"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to {category?.name ?? product.categoryName}</span>
          </Link>
          <Link
            href="/products/"
            className="text-xs font-semibold uppercase tracking-wider text-forest-800 hover:text-gold-600"
          >
            Browse All Products →
          </Link>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-14">
            <h2 className="font-serif text-2xl font-semibold text-forest-950">
              More in {category?.name ?? product.categoryName}
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((rel) => {
                const relImg = getProductImage(rel, catalog.categories);
                return (
                  <Link
                    key={rel.id}
                    href={getProductCanonicalPath(rel)}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-forest-800/12 bg-white shadow-sm transition hover:border-gold-500/45 hover:shadow-md"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory-100">
                      <Image
                        src={relImg}
                        alt={
                          rel.imageAlt?.trim() ||
                          `${rel.name} — Ayurco Pharma ${rel.categoryName}`
                        }
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 260px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex-1 p-4">
                      <h3 className="font-serif text-base font-semibold text-forest-950 group-hover:text-forest-800">
                        {rel.name}
                      </h3>
                      <p className="mt-1 text-xs text-ink-500">{rel.moqLabel}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
