"use client";

import Image from "next/image";
import { m, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  MessageCircle,
  RotateCw,
  Sparkles,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import { buildWhatsAppUrl } from "@/data/company";
import { useCatalog } from "@/components/CatalogProvider";
import {
  type Product,
  formatMoqUnitValue,
  getPrimaryMoq,
  getProductImage,
} from "@/data/products";

interface ProductFlashcardsProps {
  onViewDetails: (product: Product) => void;
}

export function ProductFlashcards({ onViewDetails }: ProductFlashcardsProps) {
  const { products, categories } = useCatalog();
  const prefersReducedMotion = useReducedMotion();
  const flashProducts = products.filter(
    (p) => Boolean(p.image) && p.featured !== false
  );

  const [isHovered, setIsHovered] = useState(false);
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const railRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion || isHovered) return;
    const el = railRef.current;
    if (!el) return;

    const interval = window.setInterval(() => {
      const cardWidth = 310;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 20) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: cardWidth, behavior: "smooth" });
      }
    }, 3200);

    return () => window.clearInterval(interval);
  }, [prefersReducedMotion, isHovered]);

  const scrollStep = (direction: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 320, behavior: "smooth" });
  };

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-500">
          Product-Specific MOQ · Tap &ldquo;Flip&rdquo; for unit &amp; packaging details
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollStep(-1)}
            aria-label="Scroll flashcards left"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest-800/20 bg-white text-forest-900 shadow-sm hover:bg-forest-800 hover:text-ivory-50 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollStep(1)}
            aria-label="Scroll flashcards right"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest-800/20 bg-white text-forest-900 shadow-sm hover:bg-forest-800 hover:text-ivory-50 transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Moving 3D Flashcard Rail */}
      <div
        ref={railRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 pt-2 [scrollbar-width:thin]"
      >
        {flashProducts.map((product, index) => {
          const isFlipped = Boolean(flippedIds[product.id]);
          const primaryMoq = getPrimaryMoq(product);
          const whatsappUrl = buildWhatsAppUrl({
            topic: "bulk",
            productName: product.name,
            categoryName: product.subcategoryName ?? product.categoryName,
            quantityLabel: formatMoqUnitValue(primaryMoq.minQty, primaryMoq.unit),
          });

          return (
            <m.div
              key={product.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.25) }}
              className="w-[290px] shrink-0 snap-start sm:w-[305px]"
            >
              <Tilt3DCard maxTilt={9} className="h-full rounded-3xl">
                <div className="relative h-[430px] w-full [perspective:1100px]">
                  <div
                    className={`relative h-full w-full transition-transform duration-700 ${
                      isFlipped ? "[transform-style:preserve-3d]" : ""
                    }`}
                    style={
                      isFlipped
                        ? { transform: "rotateY(180deg)" }
                        : undefined
                    }
                  >
                    {/* FRONT FACE */}
                    <div className="absolute inset-0 flex flex-col overflow-hidden rounded-3xl border border-gold-500/35 bg-white shadow-md [backface-visibility:hidden]">
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory-100">
                        <Image
                          src={getProductImage(product, categories)}
                          alt={`${product.name} — Ayurco Pharma`}
                          fill
                          sizes="(max-width: 640px) 90vw, 400px"
                          className="object-cover"
                        />
                        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                          <span className="rounded-full bg-forest-950/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-ivory-50">
                            {product.subcategoryName ?? product.categoryName}
                          </span>
                          {product.hasGold && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-gold-500 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-forest-950">
                              <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                              Gold
                            </span>
                          )}
                        </div>
                        <span className="absolute bottom-2.5 right-3 max-w-[85%] truncate rounded-full bg-ivory-50/95 px-2.5 py-0.5 text-[10px] font-semibold text-forest-900 shadow-sm">
                          {product.moqLabel}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-4">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-serif text-lg font-semibold text-forest-950">
                              {product.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => toggleFlip(product.id)}
                              aria-label={`Flip ${product.name} flashcard`}
                              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-forest-800/15 bg-ivory-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-forest-800 hover:bg-ivory-200"
                            >
                              <RotateCw className="h-3 w-3" aria-hidden="true" />
                              <span>Flip</span>
                            </button>
                          </div>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-500">
                            {product.verifiedNote}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 pt-3 border-t border-forest-800/10">
                          <button
                            type="button"
                            onClick={() => onViewDetails(product)}
                            className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1 rounded-xl border border-forest-800/20 bg-ivory-100 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-forest-900 hover:bg-ivory-200"
                          >
                            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Details</span>
                          </button>
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1 rounded-xl bg-forest-800 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-ivory-50 hover:bg-forest-700"
                          >
                            <MessageCircle
                              className="h-3.5 w-3.5 text-gold-300"
                              aria-hidden="true"
                            />
                            <span>Bulk Quote</span>
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* BACK FACE */}
                    <div
                      className="absolute inset-0 flex flex-col justify-between rounded-3xl border border-gold-400/50 bg-forest-950 p-6 text-ivory-50 shadow-xl [backface-visibility:hidden]"
                      style={{ transform: "rotateY(180deg)" }}
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="rounded-full bg-gold-500/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-gold-300">
                            {product.subcategoryName ?? product.categoryName}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleFlip(product.id)}
                            className="inline-flex items-center gap-1 rounded-full border border-gold-400/30 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-ivory-100 hover:bg-forest-800"
                          >
                            <RotateCw className="h-3 w-3" aria-hidden="true" />
                            <span>Front</span>
                          </button>
                        </div>

                        <h3 className="font-serif text-2xl font-semibold text-ivory-50">
                          {product.name}
                        </h3>

                        <p className="text-sm leading-relaxed text-ivory-200/85">
                          {product.verifiedNote}
                        </p>

                        <div className="space-y-2 rounded-2xl border border-gold-400/20 bg-forest-900/70 p-3.5 text-xs text-ivory-200">
                          <p>
                            <strong className="text-gold-300">Product MOQ:</strong>{" "}
                            {product.moqLabel.replace(/^MOQ:\s*/i, "")}
                          </p>
                          {product.bottlePackaging && (
                            <p>
                              <strong className="text-gold-300">Bottle Pack MOQ:</strong>{" "}
                              100 Bottles (30 / 60 Tablets Bottle)
                            </p>
                          )}
                          {product.packSize && (
                            <p>
                              <strong className="text-gold-300">Pack Reference:</strong>{" "}
                              {product.packSize}
                            </p>
                          )}
                          <p>
                            <strong className="text-gold-300">Standard:</strong>{" "}
                            Shastrokt Classical Preparation · Est. 1995
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-gold-500 px-4 text-xs font-semibold uppercase tracking-wider text-forest-950 hover:bg-gold-400"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          <span>
                            Quote Min ({formatMoqUnitValue(primaryMoq.minQty, primaryMoq.unit)})
                          </span>
                        </a>
                        <button
                          type="button"
                          onClick={() => onViewDetails(product)}
                          className="flex min-h-[38px] w-full items-center justify-center rounded-xl border border-gold-400/30 text-xs font-semibold text-ivory-100 hover:bg-forest-900"
                        >
                          Open Full View
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </m.div>
          );
        })}
      </div>
    </div>
  );
}
