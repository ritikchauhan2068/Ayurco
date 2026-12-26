"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import {
  BOTTLE_PACKAGING_OPTIONS,
  type MoqOption,
  type MoqUnit,
  type PackagingOption,
  type Product,
  type ProductCategory,
  type ProductStatus,
  type ProductSubcategory,
} from "@/data/products";
import ImageUploadField from "@/components/admin/ImageUploadField";

interface ProductFormProps {
  mode: "create" | "edit";
  initialProduct?: Product;
  categories: ProductCategory[];
  subcategories: ProductSubcategory[];
}

function toSlug(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

const DEFAULT_STANDARD_MOQ: MoqOption[] = [
  {
    id: "bulk-kg",
    label: "Bulk Supply (kg)",
    unit: "kg",
    unitLabel: "kg",
    minQty: 1,
    hasUpperLimit: false,
    presets: [1, 5, 25, 100],
    description: "Standard bulk manufacturing order — minimum 1 kg.",
  },
];

const SWARNA_YUKTA_MOQ: MoqOption[] = [
  {
    id: "tablets",
    label: "Tablets (Swarna Yukta)",
    unit: "tablets",
    unitLabel: "tablets",
    minQty: 1000,
    hasUpperLimit: false,
    presets: [1000, 2500, 5000, 10000],
    description: "Minimum 1,000 tablets for gold-enriched formulations.",
  },
  {
    id: "bulk-gm",
    label: "Bulk Powder / Paste (gm)",
    unit: "gm",
    unitLabel: "gm",
    minQty: 100,
    hasUpperLimit: false,
    presets: [100, 250, 500, 1000],
    description: "Minimum 100 gm bulk quantity for Swarna Yukta items.",
  },
];

function suggestMoqLabel(options: MoqOption[]): string {
  if (options.length === 0) return "MOQ: 1 kg+ · No Limit";
  const parts = options.map((opt) => {
    const qty = opt.minQty.toLocaleString("en-IN");
    const plus = opt.hasUpperLimit ? "" : "+";
    return `${qty} ${opt.unitLabel}${plus}`;
  });
  return `MOQ: ${parts.join(" / ")}`;
}

export default function ProductForm({
  mode,
  initialProduct,
  categories,
  subcategories,
}: ProductFormProps) {
  const router = useRouter();
  const isEdit = mode === "edit" && Boolean(initialProduct);

  const defaultCategory =
    initialProduct?.category ?? categories[0]?.slug ?? "bhasma";
  const defaultCategoryName =
    initialProduct?.categoryName ??
    categories.find((c) => c.slug === defaultCategory)?.name ??
    "Bhasma";

  const [name, setName] = useState(initialProduct?.name ?? "");
  const [slug, setSlug] = useState(
    initialProduct?.slug ?? initialProduct?.id ?? ""
  );
  const [productId, setProductId] = useState(initialProduct?.id ?? "");
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const [category, setCategory] = useState<string>(defaultCategory);
  const [categoryName, setCategoryName] = useState<string>(defaultCategoryName);
  const [subcategory, setSubcategory] = useState<string>(
    initialProduct?.subcategory ?? ""
  );
  const [description, setDescription] = useState(
    initialProduct?.description ?? ""
  );
  const [verifiedNote, setVerifiedNote] = useState(
    initialProduct?.verifiedNote ?? ""
  );
  const [packSize, setPackSize] = useState(initialProduct?.packSize ?? "");
  const [featured, setFeatured] = useState(Boolean(initialProduct?.featured));
  const [hasGold, setHasGold] = useState(Boolean(initialProduct?.hasGold));
  const [status, setStatus] = useState<ProductStatus>(
    initialProduct?.status === "draft" ? "draft" : "published"
  );
  const [seoTitle, setSeoTitle] = useState(initialProduct?.seoTitle ?? "");
  const [seoDescription, setSeoDescription] = useState(
    initialProduct?.seoDescription ?? ""
  );
  const [imageAlt, setImageAlt] = useState(initialProduct?.imageAlt ?? "");
  const [ogImage, setOgImage] = useState(initialProduct?.ogImage ?? "");
  const [canonicalUrlOverride, setCanonicalUrlOverride] = useState(
    initialProduct?.canonicalUrlOverride ?? ""
  );
  const [indexable, setIndexable] = useState(initialProduct?.indexable !== false);

  const [aliases, setAliases] = useState<string[]>(
    initialProduct?.aliases ?? []
  );
  const [aliasInput, setAliasInput] = useState("");

  const [imageUrl, setImageUrl] = useState(initialProduct?.image ?? "");
  const [imageStoragePath, setImageStoragePath] = useState<string | null>(
    initialProduct?.imageStoragePath ?? null
  );
  const [secondaryImageUrl, setSecondaryImageUrl] = useState(
    initialProduct?.secondaryImage ?? ""
  );
  const [secondaryImageStoragePath, setSecondaryImageStoragePath] = useState<
    string | null
  >(initialProduct?.secondaryImageStoragePath ?? null);

  const [moqOptions, setMoqOptions] = useState<MoqOption[]>(
    initialProduct?.moqOptions && initialProduct.moqOptions.length > 0
      ? initialProduct.moqOptions
      : DEFAULT_STANDARD_MOQ
  );
  const [moqLabel, setMoqLabel] = useState(
    initialProduct?.moqLabel ?? "MOQ: 1 kg+ · No Limit"
  );

  const [enableBottlePackaging, setEnableBottlePackaging] = useState(
    Boolean(
      initialProduct?.bottlePackaging &&
        initialProduct.bottlePackaging.length > 0
    )
  );
  const [bottlePackaging, setBottlePackaging] = useState<PackagingOption[]>(
    initialProduct?.bottlePackaging && initialProduct.bottlePackaging.length > 0
      ? initialProduct.bottlePackaging
      : BOTTLE_PACKAGING_OPTIONS.map((o) => ({ ...o, presets: [...o.presets] }))
  );

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const availableSubcategories = subcategories.filter(
    (s) => !s.categorySlug || s.categorySlug === category
  );

  function handleNameChange(value: string) {
    setName(value);
    if (!isEdit && !slugTouched) {
      const next = toSlug(value);
      setSlug(next);
      setProductId(next);
    }
  }

  function handleCategoryChange(nextSlug: string) {
    setCategory(nextSlug);
    const match = categories.find((c) => c.slug === nextSlug);
    if (match) setCategoryName(match.name);
    const validSub = subcategories.some(
      (s) => s.slug === subcategory && (!s.categorySlug || s.categorySlug === nextSlug)
    );
    if (!validSub) setSubcategory("");
  }

  function addAlias() {
    const cleaned = aliasInput.trim();
    if (!cleaned) return;
    const parts = cleaned
      .split(",")
      .map((p) => p.trim())
      .filter((p) => p && !aliases.includes(p));
    if (parts.length > 0) {
      setAliases((prev) => [...prev, ...parts].slice(0, 20));
    }
    setAliasInput("");
  }

  function updateMoqOption(index: number, patch: Partial<MoqOption>) {
    setMoqOptions((prev) =>
      prev.map((opt, idx) => (idx === index ? { ...opt, ...patch } : opt))
    );
  }

  function applyPresetTemplate(type: "standard" | "swarna" | "bahumulya") {
    if (type === "standard") {
      setMoqOptions(DEFAULT_STANDARD_MOQ.map((o) => ({ ...o, presets: [...o.presets] })));
      setMoqLabel("MOQ: 1 kg+ · No Limit");
      return;
    }
    if (type === "swarna") {
      setMoqOptions(SWARNA_YUKTA_MOQ.map((o) => ({ ...o, presets: [...o.presets] })));
      setMoqLabel("MOQ: 1,000 tablets / 100 gm");
      setHasGold(true);
      return;
    }
    const bahumulyaOption: MoqOption = {
      id: "bulk-gm",
      label: "Precious Bhasma (gm)",
      unit: "gm",
      unitLabel: "gm",
      minQty: 250,
      hasUpperLimit: false,
      presets: [250, 500, 1000],
      description: "Bahumulya precious item — adjust exact minimum grams above.",
    };
    setMoqOptions([bahumulyaOption]);
    setMoqLabel("MOQ: 250 gm+ · Precious Item");
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const effectiveId = isEdit ? initialProduct!.id : toSlug(productId || name);
    const effectiveSlug = toSlug(slug || effectiveId);

    if (!effectiveId || !effectiveSlug) {
      setError("Please enter a valid product name, ID, and slug.");
      return;
    }
    if (moqOptions.length === 0) {
      setError("At least one MOQ option is required.");
      return;
    }

    const matchedSub = subcategories.find((s) => s.slug === subcategory);

    const payload = {
      ...(isEdit ? {} : { id: effectiveId }),
      slug: effectiveSlug,
      name: name.trim(),
      category,
      categoryName: categoryName.trim(),
      subcategory: subcategory || null,
      subcategoryName: matchedSub?.name ?? null,
      description: description.trim(),
      image: imageUrl.trim() || null,
      secondaryImage: secondaryImageUrl.trim() || null,
      imageStoragePath: imageStoragePath || null,
      secondaryImageStoragePath: secondaryImageStoragePath || null,
      packSize: packSize.trim() || null,
      verifiedNote:
        verifiedNote.trim() ||
        `${categoryName.trim()} formulation · Ayurvedic B2B supply`,
      featured,
      hasGold,
      aliases,
      moqOptions: moqOptions.map((o) => ({
        ...o,
        minQty: Math.max(1, Number(o.minQty) || 1),
        presets:
          o.presets.length > 0
            ? o.presets.map((n) => Math.max(1, Number(n) || 1))
            : [Math.max(1, Number(o.minQty) || 1)],
      })),
      moqLabel: moqLabel.trim() || suggestMoqLabel(moqOptions),
      bottlePackaging: enableBottlePackaging ? bottlePackaging : null,
      status,
      seoTitle: seoTitle.trim() || null,
      seoDescription: seoDescription.trim() || null,
      imageAlt: imageAlt.trim() || null,
      ogImage: ogImage.trim() || null,
      canonicalUrlOverride: canonicalUrlOverride.trim() || null,
      indexable,
    };

    setSaving(true);
    try {
      const endpoint = isEdit
        ? `/api/admin/products/${encodeURIComponent(initialProduct!.id)}/`
        : "/api/admin/products/";
      const res = await fetch(endpoint, {
        method: isEdit ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        product?: Product;
      };

      if (!res.ok) {
        setError(data.error ?? "Failed to save product.");
        setSaving(false);
        return;
      }

      setSuccess(
        isEdit
          ? "Product updated and live cache revalidated."
          : "Product created and published to catalog."
      );
      setSaving(false);
      router.refresh();
      if (!isEdit && data.product) {
        router.push(`/admin/products/${encodeURIComponent(data.product.id)}/edit`);
      }
    } catch {
      setError("Network error while saving product.");
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 pb-12">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            href="/admin/products"
            className="mb-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#112f22]/65 hover:text-[#112f22]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Products</span>
          </Link>
          <h1 className="font-serif text-2xl font-semibold tracking-tight text-[#112f22] sm:text-3xl">
            {isEdit ? `Edit ${initialProduct!.name}` : "Add New Product"}
          </h1>
        </div>

        <div className="flex items-center gap-2.5">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as ProductStatus)}
            aria-label="Publication status"
            className="rounded-lg border border-[#112f22]/20 bg-white px-3 py-2 text-xs font-semibold text-[#112f22] outline-none focus:border-[#112f22]"
          >
            <option value="published">Published (Live)</option>
            <option value="draft">Draft (Hidden)</option>
          </select>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg bg-[#112f22] px-4 py-2 text-sm font-medium text-[#fbf9f3] transition hover:bg-[#1a4332] disabled:opacity-60"
          >
            <Save className="h-4 w-4 text-[#c9a24b]" />
            <span>{saving ? "Saving..." : isEdit ? "Save Changes" : "Create Product"}</span>
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
          <span>{success}</span>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left 2 Columns: Core Details, MOQ & Packaging */}
        <div className="space-y-6 lg:col-span-2">
          <section className="space-y-4 rounded-2xl border border-[#112f22]/10 bg-white p-5 sm:p-6">
            <h2 className="font-serif text-lg font-semibold text-[#112f22]">
              Product Information
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="product-name"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
                >
                  Product Name *
                </label>
                <input
                  id="product-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="e.g. Swarna Bhasma"
                  className="w-full rounded-lg border border-[#112f22]/20 bg-[#fbf9f3]/40 px-3.5 py-2.5 text-sm text-[#112f22] outline-none focus:border-[#112f22] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="product-id"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
                >
                  Product ID {isEdit ? "(Locked)" : "*"}
                </label>
                <input
                  id="product-id"
                  type="text"
                  required
                  disabled={isEdit}
                  value={productId}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setProductId(toSlug(e.target.value));
                  }}
                  placeholder="swarna-bhasma"
                  className="w-full rounded-lg border border-[#112f22]/20 bg-[#fbf9f3]/40 px-3.5 py-2 font-mono text-xs text-[#112f22] outline-none focus:border-[#112f22] focus:bg-white disabled:opacity-60"
                />
              </div>

              <div>
                <label
                  htmlFor="product-slug"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
                >
                  URL Slug *
                </label>
                <input
                  id="product-slug"
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setSlug(toSlug(e.target.value));
                  }}
                  placeholder="swarna-bhasma"
                  className="w-full rounded-lg border border-[#112f22]/20 bg-[#fbf9f3]/40 px-3.5 py-2 font-mono text-xs text-[#112f22] outline-none focus:border-[#112f22] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="product-category"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
                >
                  Category *
                </label>
                <select
                  id="product-category"
                  value={category}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3 py-2.5 text-sm text-[#112f22] outline-none focus:border-[#112f22]"
                >
                  {categories.map((cat) => (
                    <option key={cat.slug} value={cat.slug}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="product-subcategory"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
                >
                  Subcategory (Optional)
                </label>
                <select
                  id="product-subcategory"
                  value={subcategory}
                  onChange={(e) => setSubcategory(e.target.value)}
                  className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3 py-2.5 text-sm text-[#112f22] outline-none focus:border-[#112f22]"
                >
                  <option value="">None</option>
                  {availableSubcategories.map((sub) => (
                    <option key={sub.slug} value={sub.slug}>
                      {sub.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="product-packsize"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
                >
                  Pack Size (Optional)
                </label>
                <input
                  id="product-packsize"
                  type="text"
                  value={packSize}
                  onChange={(e) => setPackSize(e.target.value)}
                  placeholder="e.g. 10 g / 100 g / 1 kg bulk jar"
                  className="w-full rounded-lg border border-[#112f22]/20 bg-[#fbf9f3]/40 px-3.5 py-2 text-sm text-[#112f22] outline-none focus:border-[#112f22] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="product-verified-note"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
                >
                  Short Label / Verified Note *
                </label>
                <input
                  id="product-verified-note"
                  type="text"
                  required
                  value={verifiedNote}
                  onChange={(e) => setVerifiedNote(e.target.value)}
                  placeholder="e.g. Classical Ras Shastra · GMP Certified"
                  className="w-full rounded-lg border border-[#112f22]/20 bg-[#fbf9f3]/40 px-3.5 py-2 text-sm text-[#112f22] outline-none focus:border-[#112f22] focus:bg-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="product-description"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
                >
                  Description
                </label>
                <textarea
                  id="product-description"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Optional formulation overview, packaging notes, or classical reference details shown in the product modal."
                  className="w-full rounded-lg border border-[#112f22]/20 bg-[#fbf9f3]/40 px-3.5 py-2.5 text-sm text-[#112f22] outline-none focus:border-[#112f22] focus:bg-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#112f22]/75">
                  Search Aliases
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={aliasInput}
                    onChange={(e) => setAliasInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addAlias();
                      }
                    }}
                    placeholder="Add alternate spellings (comma-separated)"
                    className="flex-1 rounded-lg border border-[#112f22]/20 bg-[#fbf9f3]/40 px-3.5 py-2 text-sm text-[#112f22] outline-none focus:border-[#112f22] focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={addAlias}
                    className="rounded-lg border border-[#112f22]/20 bg-white px-3.5 py-2 text-xs font-medium text-[#112f22] hover:bg-[#112f22]/5"
                  >
                    Add
                  </button>
                </div>
                {aliases.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {aliases.map((alias) => (
                      <span
                        key={alias}
                        className="inline-flex items-center gap-1 rounded-md border border-[#112f22]/15 bg-[#fbf9f3] px-2 py-1 text-xs text-[#112f22]"
                      >
                        {alias}
                        <button
                          type="button"
                          onClick={() =>
                            setAliases((prev) => prev.filter((a) => a !== alias))
                          }
                          aria-label={`Remove alias ${alias}`}
                          className="text-[#112f22]/50 hover:text-red-700"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* MOQ Rules */}
          <section className="space-y-4 rounded-2xl border border-[#112f22]/10 bg-white p-5 sm:p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-serif text-lg font-semibold text-[#112f22]">
                  MOQ Rules
                </h2>
                <p className="text-xs text-[#112f22]/60">
                  Preserve exact Ayurco minimums (1 kg+ standard, Swarna Yukta, or
                  Bahumulya grams).
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => applyPresetTemplate("standard")}
                  className="rounded-md border border-[#112f22]/15 bg-[#fbf9f3] px-2.5 py-1 text-[11px] font-medium text-[#112f22] hover:bg-[#112f22]/10"
                >
                  Standard 1 kg+
                </button>
                <button
                  type="button"
                  onClick={() => applyPresetTemplate("swarna")}
                  className="rounded-md border border-[#112f22]/15 bg-[#fbf9f3] px-2.5 py-1 text-[11px] font-medium text-[#112f22] hover:bg-[#112f22]/10"
                >
                  Swarna Yukta
                </button>
                <button
                  type="button"
                  onClick={() => applyPresetTemplate("bahumulya")}
                  className="rounded-md border border-[#112f22]/15 bg-[#fbf9f3] px-2.5 py-1 text-[11px] font-medium text-[#112f22] hover:bg-[#112f22]/10"
                >
                  Bahumulya (gm)
                </button>
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="moq-label"
                  className="text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
                >
                  Display MOQ Label *
                </label>
                <button
                  type="button"
                  onClick={() => setMoqLabel(suggestMoqLabel(moqOptions))}
                  className="text-[11px] font-medium text-[#9b7b2f] hover:underline"
                >
                  Auto-generate from options
                </button>
              </div>
              <input
                id="moq-label"
                type="text"
                required
                value={moqLabel}
                onChange={(e) => setMoqLabel(e.target.value)}
                placeholder="MOQ: 1 kg+ · No Limit"
                className="w-full rounded-lg border border-[#112f22]/20 bg-[#fbf9f3]/40 px-3.5 py-2 text-sm text-[#112f22] outline-none focus:border-[#112f22] focus:bg-white"
              />
            </div>

            <div className="space-y-3">
              {moqOptions.map((opt, idx) => (
                <div
                  key={`${opt.id}-${idx}`}
                  className="space-y-3 rounded-xl border border-[#112f22]/15 bg-[#fbf9f3]/50 p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#112f22]/70">
                      Option {idx + 1}
                    </span>
                    {moqOptions.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setMoqOptions((prev) =>
                            prev.filter((_, i) => i !== idx)
                          )
                        }
                        className="inline-flex items-center gap-1 text-xs font-medium text-red-700 hover:underline"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-[11px] font-medium text-[#112f22]/70">
                        Label
                      </label>
                      <input
                        type="text"
                        value={opt.label}
                        onChange={(e) =>
                          updateMoqOption(idx, { label: e.target.value })
                        }
                        className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3 py-1.5 text-sm outline-none focus:border-[#112f22]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-[#112f22]/70">
                        Option ID
                      </label>
                      <input
                        type="text"
                        value={opt.id}
                        onChange={(e) =>
                          updateMoqOption(idx, { id: toSlug(e.target.value) || "option" })
                        }
                        className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3 py-1.5 font-mono text-xs outline-none focus:border-[#112f22]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-[#112f22]/70">
                        Unit
                      </label>
                      <select
                        value={opt.unit}
                        onChange={(e) => {
                          const unit = e.target.value as MoqUnit;
                          updateMoqOption(idx, { unit, unitLabel: unit });
                        }}
                        className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3 py-1.5 text-sm outline-none focus:border-[#112f22]"
                      >
                        <option value="kg">kg</option>
                        <option value="gm">gm</option>
                        <option value="tablets">tablets</option>
                        <option value="bottles">bottles</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-[#112f22]/70">
                        Minimum Qty
                      </label>
                      <input
                        type="number"
                        min={1}
                        value={opt.minQty}
                        onChange={(e) =>
                          updateMoqOption(idx, {
                            minQty: Math.max(1, Number(e.target.value) || 1),
                          })
                        }
                        className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3 py-1.5 text-sm tabular-nums outline-none focus:border-[#112f22]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-[#112f22]/70">
                        Quick Presets (comma-sep)
                      </label>
                      <input
                        type="text"
                        value={opt.presets.join(", ")}
                        onChange={(e) => {
                          const parsed = e.target.value
                            .split(",")
                            .map((v) => parseInt(v.trim(), 10))
                            .filter((n) => Number.isFinite(n) && n > 0)
                            .slice(0, 8);
                          updateMoqOption(idx, {
                            presets: parsed.length > 0 ? parsed : [opt.minQty],
                          });
                        }}
                        className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3 py-1.5 text-sm tabular-nums outline-none focus:border-[#112f22]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                setMoqOptions((prev) => [
                  ...prev,
                  {
                    id: `option-${prev.length + 1}`,
                    label: "Custom Bulk Option",
                    unit: "kg",
                    unitLabel: "kg",
                    minQty: 1,
                    hasUpperLimit: false,
                    presets: [1, 5, 25],
                  },
                ])
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#112f22]/20 bg-white px-3 py-1.5 text-xs font-medium text-[#112f22] hover:bg-[#112f22]/5"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add MOQ Option</span>
            </button>
          </section>

          {/* Bottle Packaging */}
          <section className="space-y-4 rounded-2xl border border-[#112f22]/10 bg-white p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-serif text-lg font-semibold text-[#112f22]">
                  Bottle Packaging Options
                </h2>
                <p className="text-xs text-[#112f22]/60">
                  Enable 30 &amp; 60 Tablets Bottle retail/private-label options
                  (minimum 100 bottles).
                </p>
              </div>
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#112f22]">
                <input
                  type="checkbox"
                  checked={enableBottlePackaging}
                  onChange={(e) => setEnableBottlePackaging(e.target.checked)}
                  className="h-4 w-4 rounded border-[#112f22]/30 accent-[#112f22]"
                />
                <span>Enabled</span>
              </label>
            </div>

            {enableBottlePackaging && (
              <div className="grid gap-3 sm:grid-cols-2">
                {bottlePackaging.map((pkg, idx) => (
                  <div
                    key={pkg.id}
                    className="space-y-2 rounded-xl border border-[#112f22]/15 bg-[#fbf9f3]/50 p-4"
                  >
                    <p className="text-xs font-semibold text-[#112f22]">
                      {pkg.tabletsPerBottle} Tablets Bottle
                    </p>
                    <div>
                      <label className="mb-1 block text-[11px] text-[#112f22]/70">
                        Label
                      </label>
                      <input
                        type="text"
                        value={pkg.label}
                        onChange={(e) =>
                          setBottlePackaging((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, label: e.target.value } : item
                            )
                          )
                        }
                        className="w-full rounded-lg border border-[#112f22]/20 bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[#112f22]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] text-[#112f22]/70">
                        Minimum Bottles
                      </label>
                      <input
                        type="number"
                        min={1}
                        value={pkg.minBottles}
                        onChange={(e) =>
                          setBottlePackaging((prev) =>
                            prev.map((item, i) =>
                              i === idx
                                ? {
                                    ...item,
                                    minBottles: Math.max(
                                      1,
                                      Number(e.target.value) || 100
                                    ),
                                  }
                                : item
                            )
                          )
                        }
                        className="w-full rounded-lg border border-[#112f22]/20 bg-white px-2.5 py-1.5 text-xs tabular-nums outline-none focus:border-[#112f22]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right Column: Flags & Images */}
        <div className="space-y-6">
          <section className="space-y-4 rounded-2xl border border-[#112f22]/10 bg-white p-5">
            <h2 className="font-serif text-lg font-semibold text-[#112f22]">
              Visibility &amp; Attributes
            </h2>

            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-[#112f22]/10 bg-[#fbf9f3]/50 px-3.5 py-3">
              <div>
                <p className="text-sm font-medium text-[#112f22]">
                  Featured Product
                </p>
                <p className="text-xs text-[#112f22]/60">
                  Prioritized on the homepage showcase
                </p>
              </div>
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="h-4 w-4 rounded border-[#112f22]/30 accent-[#112f22]"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-[#112f22]/10 bg-[#fbf9f3]/50 px-3.5 py-3">
              <div>
                <p className="text-sm font-medium text-[#112f22]">
                  Gold Preparation (Swarna)
                </p>
                <p className="text-xs text-[#112f22]/60">
                  Marks formulation as Swarna-enriched
                </p>
              </div>
              <input
                type="checkbox"
                checked={hasGold}
                onChange={(e) => setHasGold(e.target.checked)}
                className="h-4 w-4 rounded border-[#112f22]/30 accent-[#c9a24b]"
              />
            </label>
          </section>

          <section className="space-y-5 rounded-2xl border border-[#112f22]/10 bg-white p-5">
            <div>
              <h2 className="font-serif text-lg font-semibold text-[#112f22]">
                Product Imagery
              </h2>
              <p className="text-xs text-[#112f22]/60">
                Uploaded images are saved directly to Supabase Storage (
                <span className="font-mono">product-images</span>) with no
                redeployment required.
              </p>
            </div>

            <ImageUploadField
              label="Primary Image"
              helperText="Shown on catalogue cards, search results, and SEO previews."
              entityId={isEdit ? initialProduct!.id : productId || slug || name || "new-product"}
              slot="primary"
              imageUrl={imageUrl}
              storagePath={imageStoragePath}
              onChange={({ imageUrl: nextUrl, storagePath: nextPath }) => {
                setImageUrl(nextUrl);
                setImageStoragePath(nextPath);
              }}
            />

            <div className="border-t border-[#112f22]/10 pt-4">
              <ImageUploadField
                label="Secondary Image (Optional)"
                helperText="Alternate pack view or edition shown in the product detail modal."
                entityId={isEdit ? initialProduct!.id : productId || slug || name || "new-product"}
                slot="secondary"
                imageUrl={secondaryImageUrl}
                storagePath={secondaryImageStoragePath}
                onChange={({ imageUrl: nextUrl, storagePath: nextPath }) => {
                  setSecondaryImageUrl(nextUrl);
                  setSecondaryImageStoragePath(nextPath);
                }}
              />
            </div>
          </section>

          <section className="space-y-4 rounded-2xl border border-[#112f22]/10 bg-white p-5">
            <div>
              <h2 className="font-serif text-lg font-semibold text-[#112f22]">
                SEO &amp; Search Visibility
              </h2>
              <p className="text-xs text-[#112f22]/60">
                Leave optional fields blank to auto-generate clean defaults from
                the product name and category.
              </p>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#112f22]/75">
                SEO Title
              </label>
              <input
                type="text"
                maxLength={120}
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                placeholder={`${name || "Product"} Bulk Supplier | ${categoryName} — Ayurco Pharma`}
                className="w-full rounded-lg border border-[#112f22]/20 bg-[#fbf9f3]/40 px-3 py-2 text-xs outline-none focus:border-[#112f22] focus:bg-white"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#112f22]/75">
                Meta Description
              </label>
              <textarea
                rows={2}
                maxLength={320}
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
                placeholder="120–160 characters summarizing the product and MOQ..."
                className="w-full rounded-lg border border-[#112f22]/20 bg-[#fbf9f3]/40 px-3 py-2 text-xs outline-none focus:border-[#112f22] focus:bg-white"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#112f22]/75">
                Primary Image Alt Text
              </label>
              <input
                type="text"
                maxLength={240}
                value={imageAlt}
                onChange={(e) => setImageAlt(e.target.value)}
                placeholder={`${name || "Product"} — Ayurco Pharma ${categoryName}`}
                className="w-full rounded-lg border border-[#112f22]/20 bg-[#fbf9f3]/40 px-3 py-2 text-xs outline-none focus:border-[#112f22] focus:bg-white"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#112f22]/75">
                Social Share Image URL (Optional)
              </label>
              <input
                type="text"
                value={ogImage}
                onChange={(e) => setOgImage(e.target.value)}
                placeholder="Defaults to primary product image"
                className="w-full rounded-lg border border-[#112f22]/20 bg-[#fbf9f3]/40 px-3 py-2 font-mono text-[11px] outline-none focus:border-[#112f22] focus:bg-white"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#112f22]/75">
                Canonical URL Override (Rare)
              </label>
              <input
                type="text"
                value={canonicalUrlOverride}
                onChange={(e) => setCanonicalUrlOverride(e.target.value)}
                placeholder="Leave blank to use /products/[slug]/"
                className="w-full rounded-lg border border-[#112f22]/20 bg-[#fbf9f3]/40 px-3 py-2 font-mono text-[11px] outline-none focus:border-[#112f22] focus:bg-white"
              />
            </div>

            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-[#112f22]/10 bg-[#fbf9f3]/50 px-3.5 py-3">
              <div>
                <p className="text-xs font-semibold text-[#112f22]">
                  Allow Search Indexing
                </p>
                <p className="text-[11px] text-[#112f22]/60">
                  Include in sitemap.xml when published
                </p>
              </div>
              <input
                type="checkbox"
                checked={indexable}
                onChange={(e) => setIndexable(e.target.checked)}
                className="h-4 w-4 rounded border-[#112f22]/30 accent-[#112f22]"
              />
            </label>
          </section>
        </div>
      </div>
    </form>
  );
}
