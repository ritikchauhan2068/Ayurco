"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Edit3,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import type { ProductCategory, ProductSubcategory } from "@/data/products";
import ImageUploadField from "@/components/admin/ImageUploadField";

interface CategoriesManagerProps {
  initialCategories: ProductCategory[];
  subcategories: ProductSubcategory[];
}

function toSlug(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

interface CategoryFormState {
  slug: string;
  name: string;
  hindiName: string;
  description: string;
  moqSummary: string;
  sortOrder: number;
  imageUrl: string;
  imageStoragePath: string | null;
  seoTitle: string;
  seoDescription: string;
  imageAlt: string;
  ogImage: string;
  canonicalUrlOverride: string;
  indexable: boolean;
}

const EMPTY_FORM: CategoryFormState = {
  slug: "",
  name: "",
  hindiName: "",
  description: "",
  moqSummary: "MOQ: 1 kg+ Bulk",
  sortOrder: 0,
  imageUrl: "",
  imageStoragePath: null,
  seoTitle: "",
  seoDescription: "",
  imageAlt: "",
  ogImage: "",
  canonicalUrlOverride: "",
  indexable: true,
};

export default function CategoriesManager({
  initialCategories,
  subcategories,
}: CategoriesManagerProps) {
  const router = useRouter();
  const [categories, setCategories] =
    useState<ProductCategory[]>(initialCategories);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<CategoryFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deletingSlug, setDeletingSlug] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  function openCreate() {
    setError(null);
    setSuccess(null);
    setEditingSlug(null);
    setForm({
      ...EMPTY_FORM,
      sortOrder: categories.length + 1,
    });
    setShowForm(true);
  }

  function openEdit(cat: ProductCategory) {
    setError(null);
    setSuccess(null);
    setEditingSlug(cat.slug);
    setForm({
      slug: cat.slug,
      name: cat.name,
      hindiName: cat.hindiName,
      description: cat.description,
      moqSummary: cat.moqSummary,
      sortOrder: cat.sortOrder ?? 0,
      imageUrl: cat.image,
      imageStoragePath: cat.imageStoragePath ?? null,
      seoTitle: cat.seoTitle ?? "",
      seoDescription: cat.seoDescription ?? "",
      imageAlt: cat.imageAlt ?? "",
      ogImage: cat.ogImage ?? "",
      canonicalUrlOverride: cat.canonicalUrlOverride ?? "",
      indexable: cat.indexable !== false,
    });
    setShowForm(true);
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setSaving(true);

    const slugToUse = editingSlug ?? toSlug(form.slug || form.name);
    if (!slugToUse) {
      setError("Please provide a valid category slug.");
      setSaving(false);
      return;
    }

    try {
      const endpoint = editingSlug
        ? `/api/admin/categories/${encodeURIComponent(editingSlug)}/`
        : "/api/admin/categories/";
      const res = await fetch(endpoint, {
        method: editingSlug ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...(editingSlug ? {} : { slug: slugToUse }),
          name: form.name.trim(),
          hindiName: form.hindiName.trim(),
          description: form.description.trim(),
          moqSummary: form.moqSummary.trim() || "MOQ: 1 kg+ Bulk",
          sortOrder: Number(form.sortOrder) || 0,
          image: form.imageUrl.trim() || null,
          imageStoragePath: form.imageStoragePath,
          seoTitle: form.seoTitle.trim() || null,
          seoDescription: form.seoDescription.trim() || null,
          imageAlt: form.imageAlt.trim() || null,
          ogImage: form.ogImage.trim() || null,
          canonicalUrlOverride: form.canonicalUrlOverride.trim() || null,
          indexable: form.indexable,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        category?: ProductCategory;
      };

      if (!res.ok || !data.category) {
        setError(data.error ?? "Failed to save category.");
        setSaving(false);
        return;
      }

      if (editingSlug) {
        setCategories((prev) =>
          prev
            .map((c) => (c.slug === editingSlug ? data.category! : c))
            .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
        );
        setSuccess("Category updated and linked products synced.");
      } else {
        setCategories((prev) =>
          [...prev, data.category!].sort(
            (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
          )
        );
        setSuccess("Category created.");
      }

      setShowForm(false);
      setEditingSlug(null);
      setSaving(false);
      router.refresh();
    } catch {
      setError("Network error while saving category.");
      setSaving(false);
    }
  }

  async function handleDelete(slug: string) {
    setError(null);
    setSuccess(null);
    setDeletingSlug(slug);
    try {
      const res = await fetch(
        `/api/admin/categories/${encodeURIComponent(slug)}/`,
        { method: "DELETE" }
      );
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? "Could not delete category.");
      } else {
        setCategories((prev) => prev.filter((c) => c.slug !== slug));
        setSuccess("Category deleted.");
        router.refresh();
      }
    } catch {
      setError("Network error while deleting category.");
    } finally {
      setDeletingSlug(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold tracking-tight text-[#112f22] sm:text-3xl">
            Categories
          </h1>
          <p className="mt-1 text-sm tabular-nums text-[#112f22]/65">
            {categories.length} main categories · {subcategories.length}{" "}
            subcategories
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#112f22] px-4 py-2.5 text-sm font-medium text-[#fbf9f3] transition hover:bg-[#1a4332]"
        >
          <Plus className="h-4 w-4 text-[#c9a24b]" />
          <span>Add Category</span>
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div
          role="status"
          className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
          <span>{success}</span>
        </div>
      )}

      {showForm && (
        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-2xl border border-[#112f22]/15 bg-white p-5 sm:p-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg font-semibold text-[#112f22]">
              {editingSlug ? `Edit Category: ${editingSlug}` : "New Category"}
            </h2>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-md p-1 text-[#112f22]/60 hover:bg-[#112f22]/5"
              aria-label="Close form"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#112f22]/75">
                Name *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => {
                  const val = e.target.value;
                  setForm((prev) => ({
                    ...prev,
                    name: val,
                    slug: editingSlug ? prev.slug : toSlug(val),
                  }));
                }}
                className="w-full rounded-lg border border-[#112f22]/20 bg-[#fbf9f3]/40 px-3 py-2 text-sm outline-none focus:border-[#112f22] focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#112f22]/75">
                Slug {editingSlug ? "(Locked)" : "*"}
              </label>
              <input
                type="text"
                required
                disabled={Boolean(editingSlug)}
                value={form.slug}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, slug: toSlug(e.target.value) }))
                }
                className="w-full rounded-lg border border-[#112f22]/20 bg-[#fbf9f3]/40 px-3 py-2 font-mono text-xs outline-none focus:border-[#112f22] focus:bg-white disabled:opacity-60"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#112f22]/75">
                Hindi Name
              </label>
              <input
                type="text"
                value={form.hindiName}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, hindiName: e.target.value }))
                }
                placeholder="e.g. भस्म"
                className="w-full rounded-lg border border-[#112f22]/20 bg-[#fbf9f3]/40 px-3 py-2 text-sm outline-none focus:border-[#112f22] focus:bg-white"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#112f22]/75">
                  MOQ Summary *
                </label>
                <input
                  type="text"
                  required
                  value={form.moqSummary}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, moqSummary: e.target.value }))
                  }
                  className="w-full rounded-lg border border-[#112f22]/20 bg-[#fbf9f3]/40 px-3 py-2 text-sm outline-none focus:border-[#112f22] focus:bg-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#112f22]/75">
                  Order
                </label>
                <input
                  type="number"
                  min={0}
                  value={form.sortOrder}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      sortOrder: Number(e.target.value) || 0,
                    }))
                  }
                  className="w-full rounded-lg border border-[#112f22]/20 bg-[#fbf9f3]/40 px-3 py-2 text-sm tabular-nums outline-none focus:border-[#112f22] focus:bg-white"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#112f22]/75">
                Description
              </label>
              <textarea
                rows={2}
                value={form.description}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, description: e.target.value }))
                }
                className="w-full rounded-lg border border-[#112f22]/20 bg-[#fbf9f3]/40 px-3 py-2 text-sm outline-none focus:border-[#112f22] focus:bg-white"
              />
            </div>

            <div className="sm:col-span-2">
              <ImageUploadField
                label="Category Image"
                entityId={editingSlug || form.slug || "category"}
                slot="category"
                imageUrl={form.imageUrl}
                storagePath={form.imageStoragePath}
                onChange={({ imageUrl, storagePath }) =>
                  setForm((prev) => ({
                    ...prev,
                    imageUrl,
                    imageStoragePath: storagePath,
                  }))
                }
              />
            </div>

            <div className="sm:col-span-2 grid gap-4 rounded-xl border border-[#112f22]/10 bg-[#fbf9f3]/50 p-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9b7b2f]">
                  SEO &amp; Search Visibility (Optional)
                </p>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#112f22]/75">
                  SEO Title
                </label>
                <input
                  type="text"
                  maxLength={120}
                  value={form.seoTitle}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, seoTitle: e.target.value }))
                  }
                  placeholder={`${form.name || "Category"} Wholesale & Bulk Supplier | Ayurco Pharma`}
                  className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3 py-2 text-xs outline-none focus:border-[#112f22]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#112f22]/75">
                  Image Alt Text
                </label>
                <input
                  type="text"
                  maxLength={240}
                  value={form.imageAlt}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, imageAlt: e.target.value }))
                  }
                  placeholder={`${form.name || "Category"} — Ayurco Pharma`}
                  className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3 py-2 text-xs outline-none focus:border-[#112f22]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#112f22]/75">
                  Meta Description
                </label>
                <textarea
                  rows={2}
                  maxLength={320}
                  value={form.seoDescription}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      seoDescription: e.target.value,
                    }))
                  }
                  placeholder="Optional custom meta description (120–160 characters)..."
                  className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3 py-2 text-xs outline-none focus:border-[#112f22]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#112f22]/75">
                  Social Share Image URL
                </label>
                <input
                  type="text"
                  value={form.ogImage}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, ogImage: e.target.value }))
                  }
                  placeholder="Defaults to category image"
                  className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3 py-2 font-mono text-[11px] outline-none focus:border-[#112f22]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#112f22]/75">
                  Canonical Override (Rare)
                </label>
                <input
                  type="text"
                  value={form.canonicalUrlOverride}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      canonicalUrlOverride: e.target.value,
                    }))
                  }
                  placeholder="Defaults to /categories/[slug]/"
                  className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3 py-2 font-mono text-[11px] outline-none focus:border-[#112f22]"
                />
              </div>
              <label className="sm:col-span-2 flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-[#112f22]/10 bg-white px-3.5 py-2.5">
                <span className="text-xs font-medium text-[#112f22]">
                  Allow search engines to index this category page
                </span>
                <input
                  type="checkbox"
                  checked={form.indexable}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, indexable: e.target.checked }))
                  }
                  className="h-4 w-4 rounded border-[#112f22]/30 accent-[#112f22]"
                />
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg border border-[#112f22]/20 bg-white px-4 py-2 text-sm font-medium text-[#112f22] hover:bg-[#112f22]/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-[#112f22] px-4 py-2 text-sm font-medium text-[#fbf9f3] hover:bg-[#1a4332] disabled:opacity-60"
            >
              {saving ? "Saving..." : editingSlug ? "Save Category" : "Create Category"}
            </button>
          </div>
        </form>
      )}

      {/* Category grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <div
            key={cat.slug}
            className="flex flex-col rounded-2xl border border-[#112f22]/10 bg-white p-4"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#112f22]/10 bg-[#fbf9f3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="truncate font-serif text-base font-semibold text-[#112f22]">
                  {cat.name}
                </h3>
                <p className="text-xs text-[#112f22]/55">
                  {cat.hindiName ? `${cat.hindiName} · ` : ""}
                  <span className="tabular-nums">{cat.count} products</span>
                </p>
                <p className="mt-0.5 text-xs text-[#9b7b2f]">
                  {cat.moqSummary}
                </p>
              </div>
            </div>

            {cat.description && (
              <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#112f22]/70">
                {cat.description}
              </p>
            )}

            <div className="mt-auto flex items-center justify-between border-t border-[#112f22]/10 pt-3 text-xs">
              <span className="font-mono text-[11px] text-[#112f22]/45">
                #{cat.sortOrder ?? 0} · {cat.slug}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => openEdit(cat)}
                  className="inline-flex items-center gap-1 rounded-md border border-[#112f22]/15 bg-white px-2.5 py-1 text-xs font-medium text-[#112f22] hover:bg-[#112f22]/5"
                >
                  <Edit3 className="h-3 w-3" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  disabled={deletingSlug === cat.slug}
                  onClick={() => handleDelete(cat.slug)}
                  className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-white px-2 py-1 text-xs font-medium text-red-700 hover:bg-red-50 disabled:opacity-50"
                  title="Delete category"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Subcategories overview */}
      {subcategories.length > 0 && (
        <section className="rounded-2xl border border-[#112f22]/10 bg-white p-5">
          <h2 className="font-serif text-lg font-semibold text-[#112f22]">
            Subcategories
          </h2>
          <p className="mt-0.5 text-xs text-[#112f22]/60">
            Assigned under parent categories (e.g. Others Classical).
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {subcategories.map((sub) => (
              <div
                key={sub.slug}
                className="rounded-xl border border-[#112f22]/10 bg-[#fbf9f3]/55 p-3.5"
              >
                <p className="font-medium text-[#112f22]">
                  {sub.name}{" "}
                  {sub.hindiName ? (
                    <span className="text-xs font-normal text-[#112f22]/55">
                      · {sub.hindiName}
                    </span>
                  ) : null}
                </p>
                <p className="mt-0.5 text-xs text-[#112f22]/65">
                  Parent: <span className="font-mono">{sub.categorySlug ?? "others"}</span>{" "}
                  · Slug: <span className="font-mono">{sub.slug}</span>
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
