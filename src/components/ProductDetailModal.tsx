"use client";

import Image from "next/image";
import {
  AlertCircle,
  CheckCircle2,
  MessageCircle,
  Package,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { buildWhatsAppUrl } from "@/data/company";
import { useCatalog } from "@/components/CatalogProvider";
import {
  BOTTLE_PACKAGING_MOQ,
  type PackagingOption,
  type Product,
  formatMoqUnitValue,
  getProductImage,
} from "@/data/products";

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

type OrderMode =
  | { kind: "moq"; optionId: string }
  | { kind: "bottle"; packagingId: PackagingOption["id"] };

export function ProductDetailModal({
  product,
  onClose,
}: ProductDetailModalProps) {
  const { categories } = useCatalog();
  const [showSecondary, setShowSecondary] = useState(false);
  const [orderMode, setOrderMode] = useState<OrderMode>({
    kind: "moq",
    optionId: "bulk-kg",
  });
  const [quantityInput, setQuantityInput] = useState<string>("5");

  useEffect(() => {
    if (!product) return;
    setShowSecondary(false);
    const firstOption = product.moqOptions[0];
    setOrderMode({ kind: "moq", optionId: firstOption.id });
    setQuantityInput(String(firstOption.minQty));
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [product, onClose]);

  const activeConfig = useMemo(() => {
    if (!product) return null;

    if (orderMode.kind === "bottle" && product.bottlePackaging) {
      const pack =
        product.bottlePackaging.find((p) => p.id === orderMode.packagingId) ??
        product.bottlePackaging[0];
      return {
        kind: "bottle" as const,
        label: pack.label,
        unit: "bottles" as const,
        unitLabel: "bottles",
        minQty: pack.minBottles,
        presets: pack.presets,
        packagingNote: `${pack.label} (Minimum Packaging Order: ${pack.minBottles} Bottles)`,
        totalTabletsPerUnit: pack.tabletsPerBottle,
      };
    }

    const moqOpt =
      product.moqOptions.find(
        (o) => orderMode.kind === "moq" && o.id === orderMode.optionId
      ) ?? product.moqOptions[0];

    return {
      kind: "moq" as const,
      label: moqOpt.label,
      unit: moqOpt.unit,
      unitLabel: moqOpt.unitLabel,
      minQty: moqOpt.minQty,
      presets: moqOpt.presets,
      packagingNote: moqOpt.description ?? `Minimum order: ${formatMoqUnitValue(moqOpt.minQty, moqOpt.unit)}`,
      totalTabletsPerUnit: undefined,
    };
  }, [product, orderMode]);

  if (!product || !activeConfig) return null;

  const numericQty = Number(quantityInput);
  const isEmpty = quantityInput.trim() === "";
  const isValidNumber =
    !isEmpty && Number.isFinite(numericQty) && Number.isInteger(numericQty);
  const isBelowMin = isValidNumber && numericQty < activeConfig.minQty;
  const isQtyValid = isValidNumber && numericQty >= activeConfig.minQty;

  const validationError = isEmpty
    ? `Please enter a quantity of at least ${formatMoqUnitValue(activeConfig.minQty, activeConfig.unit)}.`
    : !isValidNumber || numericQty <= 0
      ? "Please enter a valid whole number quantity."
      : isBelowMin
        ? activeConfig.kind === "bottle"
          ? `Minimum packaging order for ${activeConfig.label} is ${activeConfig.minQty} bottles. Please enter ${activeConfig.minQty} or more.`
          : `Minimum order quantity for ${product.name} (${activeConfig.label}) is ${formatMoqUnitValue(activeConfig.minQty, activeConfig.unit)}. Please enter ${activeConfig.minQty.toLocaleString("en-IN")} or more.`
        : null;

  const primarySrc = getProductImage(product, categories);
  const activeSrc =
    showSecondary && product.secondaryImage
      ? product.secondaryImage
      : primarySrc;

  const handleSelectMoqOption = (optionId: string) => {
    const next = product.moqOptions.find((o) => o.id === optionId);
    if (!next) return;
    setOrderMode({ kind: "moq", optionId });
    setQuantityInput(String(next.minQty));
  };

  const handleSelectBottleOption = (packagingId: PackagingOption["id"]) => {
    const pack = product.bottlePackaging?.find((p) => p.id === packagingId);
    if (!pack) return;
    setOrderMode({ kind: "bottle", packagingId });
    setQuantityInput(String(pack.minBottles));
  };

  const quantityLabel = isQtyValid
    ? formatMoqUnitValue(numericQty, activeConfig.unit)
    : formatMoqUnitValue(activeConfig.minQty, activeConfig.unit);

  const packagingLabel =
    activeConfig.kind === "bottle"
      ? `${activeConfig.label} (${quantityLabel} = ${(
          numericQty * activeConfig.totalTabletsPerUnit
        ).toLocaleString("en-IN")} tablets total)`
      : activeConfig.label;

  const quoteUrl = buildWhatsAppUrl({
    topic: "bulk",
    productName: product.name,
    categoryName: product.subcategoryName ?? product.categoryName,
    quantityLabel,
    packaging: packagingLabel,
  });

  const rateSheetUrl = buildWhatsAppUrl({
    topic: "pricing",
    productName: product.name,
    categoryName: product.subcategoryName ?? product.categoryName,
    quantityLabel,
    packaging: packagingLabel,
  });

  const availabilityUrl = buildWhatsAppUrl({
    topic: "availability",
    productName: product.name,
    categoryName: product.subcategoryName ?? product.categoryName,
    quantityLabel,
    packaging: packagingLabel,
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-forest-950/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-gold-400/30 bg-ivory-50 text-ink-900 shadow-2xl"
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

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Product Media */}
          <div className="relative aspect-square w-full bg-ivory-100 md:col-span-5 md:aspect-auto md:min-h-full">
            <Image
              src={activeSrc}
              alt={`${product.name} — Ayurco Pharma`}
              fill
              sizes="(max-width: 768px) 100vw, 420px"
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
                  {product.id === "rasraj-ras"
                    ? "Swarnyukt Edition"
                    : "Primary View"}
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
                  Alternate Pack View
                </button>
              </div>
            )}
          </div>

          {/* Right Product Details & MOQ Configurator */}
          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 pr-8">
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
                    {product.category === "bahumulya"
                      ? "Precious Formulation"
                      : "With Gold"}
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

              {product.description &&
                product.description.trim() !== "" &&
                product.description.trim() !== product.verifiedNote.trim() && (
                  <p className="text-sm leading-relaxed text-ink-600">
                    {product.description}
                  </p>
                )}

              {/* Product-Specific MOQ Summary Box */}
              <div className="space-y-2 rounded-2xl border border-forest-800/12 bg-ivory-100/80 p-4 text-xs text-ink-700">
                <div className="flex items-start gap-2">
                  <Package
                    className="mt-0.5 h-4 w-4 shrink-0 text-forest-800"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p>
                      <strong className="text-forest-950">
                        Product-Specific MOQ:
                      </strong>{" "}
                      <span className="font-semibold text-gold-600">
                        {product.moqOptions
                          .map((opt) =>
                            `${opt.label}: ${formatMoqUnitValue(opt.minQty, opt.unit)} min`
                          )
                          .join(" · ")}
                      </span>
                    </p>
                    {product.bottlePackaging && (
                      <p>
                        <strong className="text-forest-950">
                          Bottle Packaging MOQ:
                        </strong>{" "}
                        {BOTTLE_PACKAGING_MOQ} Bottles minimum (30 Tablets Bottle
                        or 60 Tablets Bottle · 40–80 tablets/bottle*, *Conditions apply)
                      </p>
                    )}
                    {product.packSize && (
                      <p className="text-ink-600">
                        <strong>Reference Pack:</strong> {product.packSize}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-0.5">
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

              {/* Order Unit & Packaging Selector */}
              <div className="space-y-3 rounded-2xl border border-gold-500/35 bg-white p-4">
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-forest-950">
                    1. Select Order Unit / Packaging Type
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.moqOptions.map((opt) => {
                      const active =
                        orderMode.kind === "moq" &&
                        orderMode.optionId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectMoqOption(opt.id)}
                          className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                            active
                              ? "border-forest-900 bg-forest-900 text-ivory-50"
                              : "border-forest-800/15 bg-ivory-50 text-forest-900 hover:bg-ivory-200"
                          }`}
                        >
                          <span className="block">{opt.label}</span>
                          <span
                            className={`block text-[10px] font-medium ${
                              active ? "text-gold-300" : "text-gold-600"
                            }`}
                          >
                            Min {formatMoqUnitValue(opt.minQty, opt.unit)}
                          </span>
                        </button>
                      );
                    })}

                    {product.bottlePackaging?.map((pack) => {
                      const active =
                        orderMode.kind === "bottle" &&
                        orderMode.packagingId === pack.id;
                      return (
                        <button
                          key={pack.id}
                          type="button"
                          onClick={() => handleSelectBottleOption(pack.id)}
                          className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                            active
                              ? "border-forest-900 bg-forest-900 text-ivory-50"
                              : "border-forest-800/15 bg-ivory-50 text-forest-900 hover:bg-ivory-200"
                          }`}
                        >
                          <span className="block">{pack.label}</span>
                          <span
                            className={`block text-[10px] font-medium ${
                              active ? "text-gold-300" : "text-gold-600"
                            }`}
                          >
                            MOQ {pack.minBottles} Bottles
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quantity Input + Presets + Validation */}
                <div className="space-y-2 border-t border-forest-800/10 pt-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="modal-qty-input"
                      className="text-[11px] font-semibold uppercase tracking-wider text-forest-950"
                    >
                      2. Quantity ({activeConfig.unitLabel} · Min{" "}
                      {activeConfig.minQty.toLocaleString("en-IN")})
                    </label>
                    <span className="text-[11px] font-medium text-gold-600">
                      No upper limit
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      id="modal-qty-input"
                      type="number"
                      min={activeConfig.minQty}
                      step={1}
                      value={quantityInput}
                      aria-invalid={Boolean(validationError)}
                      aria-describedby="modal-qty-feedback"
                      onChange={(e) => setQuantityInput(e.target.value)}
                      className={`w-28 rounded-lg border px-3 py-2 text-sm font-semibold text-forest-950 tabular-nums focus:outline-none focus:ring-2 ${
                        validationError
                          ? "border-red-400 bg-red-50 focus:border-red-500 focus:ring-red-300"
                          : "border-forest-800/20 bg-ivory-50 focus:border-forest-800 focus:ring-gold-400/50"
                      }`}
                    />
                    {activeConfig.presets.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setQuantityInput(String(preset))}
                        className={`rounded-lg px-2.5 py-2 text-[11px] font-semibold tabular-nums transition-colors ${
                          isQtyValid && numericQty === preset
                            ? "bg-forest-900 text-ivory-50"
                            : "border border-forest-800/15 bg-ivory-50 text-forest-900 hover:bg-ivory-200"
                        }`}
                      >
                        {formatMoqUnitValue(preset, activeConfig.unit)}
                      </button>
                    ))}
                  </div>

                  <div id="modal-qty-feedback">
                    {validationError ? (
                      <p
                        role="alert"
                        className="flex items-start gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-800"
                      >
                        <AlertCircle
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{validationError}</span>
                      </p>
                    ) : (
                      <p className="flex items-start gap-1.5 rounded-lg border border-botanical-500/25 bg-ivory-100/70 px-3 py-2 text-xs text-forest-900">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-botanical-600"
                          aria-hidden="true"
                        />
                        <span>
                          Ready for enquiry:{" "}
                          <strong>{quantityLabel}</strong> of{" "}
                          <strong>{activeConfig.label}</strong>
                          {activeConfig.kind === "bottle" &&
                            ` (${(
                              numericQty * activeConfig.totalTabletsPerUnit
                            ).toLocaleString("en-IN")} total tablets)`}
                          . Meets MOQ.
                        </span>
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons (blocked when quantity is below MOQ) */}
            <div className="mt-5 space-y-2.5">
              {isQtyValid ? (
                <>
                  <a
                    href={quoteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-forest-800 px-5 py-3 text-sm font-semibold uppercase tracking-wider text-ivory-50 transition-colors hover:bg-forest-700"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-gold-300"
                      aria-hidden="true"
                    />
                    <span>
                      Request Quote ({quantityLabel}
                      {activeConfig.kind === "bottle"
                        ? ` · ${activeConfig.label}`
                        : ""}
                      )
                    </span>
                  </a>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={rateSheetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[40px] items-center justify-center rounded-xl border border-forest-800/20 bg-white px-3 py-2 text-xs font-semibold text-forest-900 hover:bg-ivory-100"
                    >
                      Wholesale Rate Sheet
                    </a>
                    <a
                      href={availabilityUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[40px] items-center justify-center rounded-xl border border-forest-800/20 bg-white px-3 py-2 text-xs font-semibold text-forest-900 hover:bg-ivory-100"
                    >
                      Batch Dispatch Check
                    </a>
                  </div>
                </>
              ) : (
                <button
                  type="button"
                  disabled
                  className="flex min-h-[46px] w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-ink-200 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-ink-500"
                >
                  <AlertCircle className="h-4 w-4" aria-hidden="true" />
                  <span>
                    Enter Minimum {formatMoqUnitValue(activeConfig.minQty, activeConfig.unit)} to Continue
                  </span>
                </button>
              )}

              <p className="text-center text-[11px] text-ink-500">
                Direct B2B wholesale desk in Hathras ·{" "}
                {activeConfig.kind === "bottle"
                  ? `${activeConfig.label} requires minimum ${activeConfig.minQty} bottles.`
                  : `Minimum order: ${formatMoqUnitValue(activeConfig.minQty, activeConfig.unit)}.`}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
