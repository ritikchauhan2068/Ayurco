"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Edit3,
  Eye,
  EyeOff,
  Plus,
  Search,
  Star,
  Trash2,
} from "lucide-react";
import type { Product, ProductCategory } from "@/data/products";

interface ProductsTableProps {
  initialProducts: Product[];
  categories: ProductCategory[];
}

export default function ProductsTable({
  initialProducts,
  categories,
}: ProductsTableProps) {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">(
    "all"
  );
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (categoryFilter !== "all" && p.category !== categoryFilter) {
        return false;
      }
      if (statusFilter !== "all" && (p.status ?? "published") !== statusFilter) {
        return false;
      }
      if (q) {
        const hay = `${p.name} ${p.id} ${p.categoryName} ${p.subcategoryName ?? ""} ${(p.aliases ?? []).join(" ")}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [products, query, categoryFilter, statusFilter]);

  function getThumbnail(product: Product): string {
    if (product.image) return product.image;
    const cat = categories.find((c) => c.slug === product.category);
    return cat?.image ?? "/images/brand/background-scene.webp";
  }

  async function togglePublish(product: Product) {
    setError(null);
    setBusyId(product.id);
    const nextStatus =
      (product.status ?? "published") === "published" ? "draft" : "published";
    try {
      const res = await fetch(
        `/api/admin/products/${encodeURIComponent(product.id)}/`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: nextStatus }),
        }
      );
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        product?: Product;
      };
      if (!res.ok || !data.product) {
        setError(data.error ?? "Could not update publication status.");
      } else {
        setProducts((prev) =>
          prev.map((item) => (item.id === product.id ? data.product! : item))
        );
        router.refresh();
      }
    } catch {
      setError("Network error while updating status.");
    } finally {
      setBusyId(null);
    }
  }

  async function toggleFeatured(product: Product) {
    setError(null);
    setBusyId(product.id);
    try {
      const res = await fetch(
        `/api/admin/products/${encodeURIComponent(product.id)}/`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ featured: !product.featured }),
        }
      );
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        product?: Product;
      };
      if (!res.ok || !data.product) {
        setError(data.error ?? "Could not update featured state.");
      } else {
        setProducts((prev) =>
          prev.map((item) => (item.id === product.id ? data.product! : item))
        );
        router.refresh();
      }
    } catch {
      setError("Network error while updating featured state.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleConfirmDelete() {
    if (!confirmDelete) return;
    setError(null);
    setBusyId(confirmDelete.id);
    try {
      const res = await fetch(
        `/api/admin/products/${encodeURIComponent(confirmDelete.id)}/`,
        { method: "DELETE" }
      );
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? "Could not delete product.");
      } else {
        setProducts((prev) => prev.filter((item) => item.id !== confirmDelete.id));
        router.refresh();
      }
    } catch {
      setError("Network error while deleting product.");
    } finally {
      setBusyId(null);
      setConfirmDelete(null);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold tracking-tight text-[#112f22] sm:text-3xl">
            Products
          </h1>
          <p className="mt-1 text-sm tabular-nums text-[#112f22]/65">
            Showing {filtered.length} of {products.length} formulations
          </p>
        </div>

        <Link
          href="/admin/products/new"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#112f22] px-4 py-2.5 text-sm font-medium text-[#fbf9f3] transition hover:bg-[#1a4332]"
        >
          <Plus className="h-4 w-4 text-[#c9a24b]" />
          <span>Add Product</span>
        </Link>
      </div>

      {/* Filters */}
      <div className="grid gap-3 rounded-2xl border border-[#112f22]/10 bg-white p-4 sm:grid-cols-12">
        <div className="relative sm:col-span-6">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#112f22]/45" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, ID, category, or alias..."
            className="w-full rounded-lg border border-[#112f22]/15 bg-[#fbf9f3]/50 py-2 pl-9 pr-3 text-sm text-[#112f22] outline-none focus:border-[#112f22] focus:bg-white"
          />
        </div>

        <div className="sm:col-span-3">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter by category"
            className="w-full rounded-lg border border-[#112f22]/15 bg-white px-3 py-2 text-sm text-[#112f22] outline-none focus:border-[#112f22]"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-3">
          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as "all" | "published" | "draft")
            }
            aria-label="Filter by status"
            className="w-full rounded-lg border border-[#112f22]/15 bg-white px-3 py-2 text-sm text-[#112f22] outline-none focus:border-[#112f22]"
          >
            <option value="all">All Statuses</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>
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

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-[#112f22]/10 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#112f22]/10 bg-[#fbf9f3] text-[11px] font-semibold uppercase tracking-wider text-[#112f22]/65">
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">MOQ</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#112f22]/10">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-12 text-center text-sm text-[#112f22]/55"
                  >
                    No products match the selected filters.
                  </td>
                </tr>
              ) : (
                filtered.map((product) => {
                  const isPublished = (product.status ?? "published") === "published";
                  const busy = busyId === product.id;

                  return (
                    <tr
                      key={product.id}
                      className="transition hover:bg-[#fbf9f3]/55"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#112f22]/10 bg-[#fbf9f3]">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={getThumbnail(product)}
                              alt={product.name}
                              className="h-full w-full object-contain p-0.5"
                            />
                          </div>
                          <div className="min-w-0">
                            <Link
                              href={`/admin/products/${encodeURIComponent(product.id)}/edit`}
                              className="block truncate font-medium text-[#112f22] hover:underline"
                            >
                              {product.name}
                            </Link>
                            <p className="truncate text-xs text-[#112f22]/55">
                              <span className="font-mono">{product.id}</span>
                              {product.hasGold ? " · Swarna Yukta" : ""}
                              {product.featured ? " · Featured" : ""}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-3 text-xs text-[#112f22]/80">
                        <p className="font-medium text-[#112f22]">
                          {product.categoryName}
                        </p>
                        {product.subcategoryName && (
                          <p className="text-[#112f22]/55">
                            {product.subcategoryName}
                          </p>
                        )}
                      </td>

                      <td className="px-4 py-3 text-xs tabular-nums text-[#112f22]/80">
                        {product.moqLabel}
                      </td>

                      <td className="px-4 py-3 text-xs font-medium">
                        <span
                          className={
                            isPublished ? "text-emerald-800" : "text-amber-800"
                          }
                        >
                          {isPublished ? "Published" : "Draft"}
                        </span>
                      </td>

                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => toggleFeatured(product)}
                            title={
                              product.featured
                                ? "Remove from featured"
                                : "Mark as featured"
                            }
                            className={`rounded-lg border p-1.5 transition disabled:opacity-40 ${
                              product.featured
                                ? "border-[#c9a24b]/60 bg-[#fbf6e9] text-[#9b7b2f]"
                                : "border-[#112f22]/15 bg-white text-[#112f22]/55 hover:text-[#112f22]"
                            }`}
                          >
                            <Star
                              className="h-3.5 w-3.5"
                              fill={product.featured ? "currentColor" : "none"}
                            />
                          </button>

                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => togglePublish(product)}
                            title={
                              isPublished ? "Move to draft" : "Publish live"
                            }
                            className="rounded-lg border border-[#112f22]/15 bg-white p-1.5 text-[#112f22]/70 transition hover:bg-[#112f22]/5 hover:text-[#112f22] disabled:opacity-40"
                          >
                            {isPublished ? (
                              <Eye className="h-3.5 w-3.5" />
                            ) : (
                              <EyeOff className="h-3.5 w-3.5" />
                            )}
                          </button>

                          <Link
                            href={`/admin/products/${encodeURIComponent(product.id)}/edit`}
                            title="Edit product"
                            className="rounded-lg border border-[#112f22]/15 bg-white p-1.5 text-[#112f22]/70 transition hover:bg-[#112f22]/5 hover:text-[#112f22]"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </Link>

                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => setConfirmDelete(product)}
                            title="Delete product"
                            className="rounded-lg border border-red-200 bg-white p-1.5 text-red-700 transition hover:bg-red-50 disabled:opacity-40"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete confirmation modal */}
      {confirmDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#112f22]/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#112f22]/15 bg-white p-6 shadow-xl">
            <h2
              id="delete-modal-title"
              className="font-serif text-xl font-semibold text-[#112f22]"
            >
              Delete Product?
            </h2>
            <p className="mt-2 text-sm text-[#112f22]/75">
              This will permanently remove{" "}
              <span className="font-semibold text-[#112f22]">
                {confirmDelete.name}
              </span>{" "}
              and any uploaded images stored in Supabase Storage.
            </p>
            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                disabled={busyId === confirmDelete.id}
                className="rounded-lg border border-[#112f22]/20 bg-white px-4 py-2 text-sm font-medium text-[#112f22] hover:bg-[#112f22]/5"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={busyId === confirmDelete.id}
                className="rounded-lg bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bg-red-800 disabled:opacity-60"
              >
                {busyId === confirmDelete.id ? "Deleting..." : "Delete Product"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
