"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, MessageCircle, Sparkles } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/company";
import { useCatalog } from "@/components/CatalogProvider";
import { type Product, getProductImage } from "@/data/products";

interface ProductCardProps {
  product: Product;
  onViewDetails?: (product: Product) => void;
}

export function ProductCard({ product, onViewDetails }: ProductCardProps) {
  const { categories } = useCatalog();
  const imageSrc = getProductImage(product, categories);
  const productHref = `/products/${encodeURIComponent(product.slug || product.id)}/`;
  const altText =
    product.imageAlt?.trim() ||
    `${product.name} — Ayurco Pharma ${product.categoryName}`;
  const whatsappHref = buildWhatsAppUrl({
    topic: "product",
    productName: product.name,
    categoryName: product.subcategoryName ?? product.categoryName,
  });

  return (
    <article className="product-stage-perspective group flex h-full flex-col overflow-hidden rounded-2xl border border-forest-800/12 bg-white shadow-sm product-card-3d hover:border-gold-500/45 hover:shadow-xl">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory-100">
        <Link href={productHref} aria-label={`View ${product.name}`} className="block h-full w-full">
          <Image
            src={imageSrc}
            alt={altText}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-950/35 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40"
          aria-hidden="true"
        />
        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          <span className="rounded-full bg-forest-950/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ivory-50">
            {product.subcategoryName ?? product.categoryName}
          </span>
          {product.hasGold && (
            <span className="inline-flex items-center gap-1 rounded-full bg-gold-500/95 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-forest-950 shadow-sm">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Swarna Yukta
            </span>
          )}
        </div>
        {product.packSize && (
          <span className="absolute bottom-3 right-3 rounded-full bg-ivory-50/95 px-2.5 py-1 text-[11px] font-semibold text-forest-900 shadow-sm">
            {product.packSize}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="font-serif text-xl font-semibold text-forest-950 group-hover:text-forest-800 transition-colors">
            <Link href={productHref} className="hover:underline underline-offset-4">
              {product.name}
            </Link>
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-500">
            {product.verifiedNote}
          </p>
        </div>

        <div className="mt-5 flex items-center gap-2.5 pt-4 border-t border-forest-800/10">
          {onViewDetails ? (
            <button
              type="button"
              onClick={() => onViewDetails(product)}
              className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-forest-800/20 bg-ivory-100 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-forest-900 transition-colors hover:bg-ivory-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Details</span>
            </button>
          ) : (
            <Link
              href={productHref}
              className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-forest-800/20 bg-ivory-100 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-forest-900 transition-colors hover:bg-ivory-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Details</span>
            </Link>
          )}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-forest-800 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-ivory-50 transition-colors hover:bg-forest-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            <MessageCircle
              className="h-3.5 w-3.5 text-gold-300"
              aria-hidden="true"
            />
            <span>Enquire</span>
          </a>
        </div>
      </div>
    </article>
  );
}
