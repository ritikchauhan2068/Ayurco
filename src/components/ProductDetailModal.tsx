"use client";

import Image from "next/image";
import { MessageCircle, Package, ShieldCheck, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";
import { buildWhatsAppUrl } from "@/data/company";
import { type Product, getProductImage } from "@/data/products";

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductDetailModal({
  product,
  onClose,
}: ProductDetailModalProps) {
  const [showSecondary, setShowSecondary] = useState(false);
  const [quantityKg, setQuantityKg] = useState<string>("5");

  useEffect(() => {
    setShowSecondary(false);
    setQuantityKg("5");
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const parsedQty = Number(quantityKg);
  const effectiveQty =
    Number.isFinite(parsedQty) && parsedQty >= 5 ? String(parsedQty) : "5";
  const primarySrc = getProductImage(product);
  const activeSrc =
    showSecondary && product.secondaryImage
      ? product.secondaryImage
      : primarySrc;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-forest-950/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-gold-400/30 bg-ivory-50 text-ink-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest-800/15 bg-ivory-50/90 text-forest-900 shadow-sm transition-colors hover:bg-ivory-200"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative aspect-square w-full bg-ivory-100">
            <Image
              src={activeSrc}
              alt={`${product.name} — Ayurco Pharma Bulk Wholesale`}
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover"
            />
            {product.secondaryImage && (
              <div className="absolute bottom-3 left-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowSecondary(false)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${
                    !showSecondary
                      ? "bg-forest-900 text-ivory-50"
                      : "bg-ivory-50/90 text-forest-900"
                  }`}
                >
                  Swarnyukt Edition
                </button>
                <button
                  type="button"
                  onClick={() => setShowSecondary(true)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${
                    showSecondary
                      ? "bg-forest-900 text-ivory-50"
                      : "bg-ivory-50/90 text-forest-900"
                  }`}
                >
                  Bulk / Pack View
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-forest-800/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-forest-800">
                  {product.categoryName}
                </span>
                {product.subcategoryName && (
                  <span className="rounded-full bg-gold-400/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold-600">
                    {product.subcategoryName}
                  </span>
                )}
                {product.hasGold && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-gold-500/20 px-2.5 py-1 text-xs font-semibold text-gold-600">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    With Gold
                  </span>
                )}
              </div>

              <h2
                id="product-modal-title"
                className="font-serif text-2xl font-semibold text-forest-950 sm:text-3xl"
              >
                {product.name}
              </h2>

              <p className="text-sm leading-relaxed text-ink-700">
                {product.verifiedNote}
              </p>

              <div className="space-y-2 rounded-2xl border border-forest-800/12 bg-ivory-100/80 p-4 text-xs text-ink-700">
                <div className="flex items-center gap-2">
                  <Package
                    className="h-4 w-4 shrink-0 text-forest-800"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>B2B Minimum Order:</strong> 5 kg minimum ·{" "}
                    <strong className="text-forest-900">No Maximum Limit</strong>
                  </span>
                </div>
                {product.packSize && (
                  <p className="pl-6 text-ink-600">
                    <strong>Packaging Formats:</strong> 5 kg+ foil pouches, 25 kg /
                    50 kg HDPE drums &amp; {product.packSize} bulk cartons.
                  </p>
                )}
                <div className="flex items-center gap-2">
                  <ShieldCheck
                    className="h-4 w-4 shrink-0 text-forest-800"
                    aria-hidden="true"
                  />
                  <span>
                    Prepared following classical Shastrokt Ayurveda under
                    qualified Vaidya supervision.
                  </span>
                </div>
              </div>

              {/* Bulk Quantity Selector */}
              <div className="space-y-2 rounded-2xl border border-gold-500/35 bg-white p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="modal-qty-kg"
                    className="text-[11px] font-semibold uppercase tracking-wider text-forest-950"
                  >
                    Order Quantity (kg · Min 5 kg)
                  </label>
                  <span className="text-[11px] font-medium text-gold-600">
                    Unlimited capacity
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    id="modal-qty-kg"
                    type="number"
                    min={5}
                    step="1"
                    value={quantityKg}
                    onChange={(e) => setQuantityKg(e.target.value)}
                    onBlur={() => {
                      if (!Number.isFinite(Number(quantityKg)) || Number(quantityKg) < 5) {
                        setQuantityKg("5");
                      }
                    }}
                    className="w-24 rounded-lg border border-forest-800/20 bg-ivory-50 px-3 py-1.5 text-sm font-semibold text-forest-950 tabular-nums focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                  />
                  {[5, 25, 100, 500].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setQuantityKg(String(preset))}
                      className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                        Number(quantityKg) === preset
                          ? "bg-forest-900 text-ivory-50"
                          : "border border-forest-800/15 bg-ivory-50 text-forest-900 hover:bg-ivory-200"
                      }`}
                    >
                      {preset} kg
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 space-y-2.5">
              <a
                href={buildWhatsAppUrl({
                  topic: "bulk",
                  productName: product.name,
                  categoryName: product.subcategoryName ?? product.categoryName,
                  quantityKg: effectiveQty,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-forest-800 px-5 py-3 text-sm font-semibold uppercase tracking-wider text-ivory-50 transition-colors hover:bg-forest-700"
              >
                <MessageCircle
                  className="h-4 w-4 text-gold-300"
                  aria-hidden="true"
                />
                <span>Get Bulk Quote ({effectiveQty} kg)</span>
              </a>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={buildWhatsAppUrl({
                    topic: "pricing",
                    productName: product.name,
                    categoryName:
                      product.subcategoryName ?? product.categoryName,
                    quantityKg: effectiveQty,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[40px] items-center justify-center rounded-xl border border-forest-800/20 bg-white px-3 py-2 text-xs font-semibold text-forest-900 hover:bg-ivory-100"
                >
                  Per-Kg Rate Sheet
                </a>
                <a
                  href={buildWhatsAppUrl({
                    topic: "availability",
                    productName: product.name,
                    categoryName:
                      product.subcategoryName ?? product.categoryName,
                    quantityKg: effectiveQty,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[40px] items-center justify-center rounded-xl border border-forest-800/20 bg-white px-3 py-2 text-xs font-semibold text-forest-900 hover:bg-ivory-100"
                >
                  Batch Dispatch Check
                </a>
              </div>
              <p className="text-center text-[11px] text-ink-500">
                Direct B2B wholesale desk in Hathras · 5 kg minimum order, no
                upper quantity ceiling.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
