"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Pencil,
  Plus,
  Star,
  Trash2,
  X,
} from "lucide-react";
import type { TestimonialItem } from "@/data/company";

interface ReviewsManagerProps {
  initialReviews: TestimonialItem[];
  tableMissing?: boolean;
}

interface ReviewFormState {
  author: string;
  label: string;
  quote: string;
  productMentioned: string;
  rating: number;
  sortOrder: number;
  status: "published" | "draft";
}

const EMPTY_FORM: ReviewFormState = {
  author: "",
  label: "",
  quote: "",
  productMentioned: "",
  rating: 5,
  sortOrder: 0,
  status: "published",
};

export default function ReviewsManager({
  initialReviews,
  tableMissing = false,
}: ReviewsManagerProps) {
  const [reviews, setReviews] = useState<TestimonialItem[]>(initialReviews);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ReviewFormState>({
    ...EMPTY_FORM,
    sortOrder: initialReviews.length + 1,
  });
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<TestimonialItem | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  function startEdit(review: TestimonialItem) {
    setError(null);
    setNotice(null);
    setEditingId(review.id ?? null);
    setForm({
      author: review.author,
      label: review.label,
      quote: review.quote,
      productMentioned: review.productMentioned ?? "",
      rating: review.rating ?? 5,
      sortOrder: review.sortOrder ?? 0,
      status: review.status ?? "published",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      sortOrder: reviews.length + 1,
    });
    setError(null);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setNotice(null);

    if (form.author.trim().length < 2) {
      setError("Author name must be at least 2 characters.");
      return;
    }
    if (form.label.trim().length < 2) {
      setError("Role / organisation label must be at least 2 characters.");
      return;
    }
    if (form.quote.trim().length < 5) {
      setError("Review quote must be at least 5 characters.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        author: form.author.trim(),
        label: form.label.trim(),
        quote: form.quote.trim(),
        productMentioned: form.productMentioned.trim() || null,
        rating: form.rating,
        sortOrder: Number.isFinite(form.sortOrder) ? form.sortOrder : 0,
        status: form.status,
      };

      const url = editingId
        ? `/api/admin/reviews/${encodeURIComponent(editingId)}/`
        : "/api/admin/reviews/";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json().catch(() => ({}))) as {
        review?: TestimonialItem;
        error?: string;
      };

      if (!res.ok || !data.review) {
        setError(data.error ?? "Failed to save review.");
        return;
      }

      const saved = data.review;
      setReviews((prev) => {
        const next = editingId
          ? prev.map((r) => (r.id === editingId ? saved : r))
          : [...prev, saved];
        return [...next].sort(
          (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
        );
      });

      setNotice(
        editingId
          ? "Review updated and published cache refreshed."
          : "New review added and published cache refreshed."
      );
      setEditingId(null);
      setForm({
        ...EMPTY_FORM,
        sortOrder: reviews.length + (editingId ? 1 : 2),
      });
    } catch {
      setError("Network error while saving review.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleStatus(review: TestimonialItem) {
    if (!review.id) return;
    const nextStatus =
      (review.status ?? "published") === "published" ? "draft" : "published";
    setBusyId(review.id);
    setError(null);
    setNotice(null);

    try {
      const res = await fetch(
        `/api/admin/reviews/${encodeURIComponent(review.id)}/`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: nextStatus }),
        }
      );
      const data = (await res.json().catch(() => ({}))) as {
        review?: TestimonialItem;
        error?: string;
      };
      if (!res.ok || !data.review) {
        setError(data.error ?? "Failed to update review status.");
        return;
      }
      setReviews((prev) =>
        prev.map((r) => (r.id === review.id ? data.review! : r))
      );
      setNotice(
        nextStatus === "published"
          ? "Review is now visible on the storefront."
          : "Review moved to draft."
      );
    } catch {
      setError("Network error while updating review status.");
    } finally {
      setBusyId(null);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget?.id) return;
    const targetId = deleteTarget.id;
    setBusyId(targetId);
    setError(null);
    setNotice(null);

    try {
      const res = await fetch(
        `/api/admin/reviews/${encodeURIComponent(targetId)}/`,
        { method: "DELETE" }
      );
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? "Failed to delete review.");
        return;
      }
      setReviews((prev) => prev.filter((r) => r.id !== targetId));
      if (editingId === targetId) {
        resetForm();
      }
      setDeleteTarget(null);
      setNotice("Review deleted.");
    } catch {
      setError("Network error while deleting review.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-6">
      {tableMissing && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <p>
            The <span className="font-mono text-xs">reviews</span> table has not
            been created in Supabase yet. Run{" "}
            <span className="font-mono text-xs">
              supabase/setup_reviews_and_blogs.sql
            </span>{" "}
            in your Supabase SQL Editor to enable saving reviews.
          </p>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {notice && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {/* Create / Edit Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-[#112f22]/12 bg-white p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#112f22]/10 pb-4">
          <h2 className="font-serif text-lg font-semibold text-[#112f22]">
            {editingId ? "Edit Client Review" : "Add New Client Review"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 rounded-lg border border-[#112f22]/15 px-3 py-1.5 text-xs font-medium text-[#112f22]/75 hover:bg-[#fbf9f3] hover:text-[#112f22]"
            >
              <X className="h-3.5 w-3.5" />
              <span>Cancel Edit</span>
            </button>
          )}
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="review-author"
              className="text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
            >
              Reviewer Name *
            </label>
            <input
              id="review-author"
              type="text"
              required
              value={form.author}
              onChange={(e) => setForm((f) => ({ ...f, author: e.target.value }))}
              placeholder="e.g. Dr. Rajesh Sharma"
              className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3.5 py-2.5 text-sm text-[#112f22] outline-none focus:border-[#112f22]"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="review-label"
              className="text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
            >
              Role / Clinic / Organisation *
            </label>
            <input
              id="review-label"
              type="text"
              required
              value={form.label}
              onChange={(e) => setForm((f) => ({ ...f, label: e.target.value }))}
              placeholder="e.g. Senior Vaidya · Ayurvedic Hospital, Jaipur"
              className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3.5 py-2.5 text-sm text-[#112f22] outline-none focus:border-[#112f22]"
            />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <label
              htmlFor="review-quote"
              className="text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
            >
              Review Quote *
            </label>
            <textarea
              id="review-quote"
              required
              rows={3}
              value={form.quote}
              onChange={(e) => setForm((f) => ({ ...f, quote: e.target.value }))}
              placeholder="Write the verified buyer, Vaidya, or institutional feedback..."
              className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3.5 py-2.5 text-sm text-[#112f22] outline-none focus:border-[#112f22]"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="review-product"
              className="text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
            >
              Product Mentioned (Optional)
            </label>
            <input
              id="review-product"
              type="text"
              value={form.productMentioned}
              onChange={(e) =>
                setForm((f) => ({ ...f, productMentioned: e.target.value }))
              }
              placeholder="e.g. Mahayograj Guggulu"
              className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3.5 py-2.5 text-sm text-[#112f22] outline-none focus:border-[#112f22]"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <label
                htmlFor="review-rating"
                className="text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
              >
                Rating
              </label>
              <select
                id="review-rating"
                value={form.rating}
                onChange={(e) =>
                  setForm((f) => ({ ...f, rating: Number(e.target.value) }))
                }
                className="w-full rounded-lg border border-[#112f22]/20 bg-white px-2.5 py-2.5 text-sm text-[#112f22] outline-none focus:border-[#112f22]"
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} Stars
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="review-sort"
                className="text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
              >
                Order
              </label>
              <input
                id="review-sort"
                type="number"
                min={0}
                max={9999}
                value={form.sortOrder}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    sortOrder: Number.parseInt(e.target.value, 10) || 0,
                  }))
                }
                className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3 py-2.5 text-sm tabular-nums text-[#112f22] outline-none focus:border-[#112f22]"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="review-status"
                className="text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
              >
                Status
              </label>
              <select
                id="review-status"
                value={form.status}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    status: e.target.value as "published" | "draft",
                  }))
                }
                className="w-full rounded-lg border border-[#112f22]/20 bg-white px-2.5 py-2.5 text-sm text-[#112f22] outline-none focus:border-[#112f22]"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="submit"
            disabled={saving || tableMissing}
            className="inline-flex items-center gap-2 rounded-lg bg-[#112f22] px-5 py-2.5 text-sm font-medium text-[#fbf9f3] transition hover:bg-[#1a4332] disabled:opacity-50"
          >
            <Plus className="h-4 w-4 text-[#c9a24b]" />
            <span>
              {saving
                ? "Saving..."
                : editingId
                  ? "Update Review"
                  : "Add Review"}
            </span>
          </button>
        </div>
      </form>

      {/* Existing Reviews List */}
      <section className="rounded-2xl border border-[#112f22]/12 bg-white">
        <div className="flex items-center justify-between border-b border-[#112f22]/10 px-5 py-4">
          <h2 className="font-serif text-lg font-semibold text-[#112f22]">
            All Reviews ({reviews.length})
          </h2>
          <p className="text-xs text-[#112f22]/55">
            {reviews.filter((r) => (r.status ?? "published") === "published").length}{" "}
            published
          </p>
        </div>

        {reviews.length === 0 ? (
          <div className="px-5 py-10 text-center text-sm text-[#112f22]/60">
            No reviews found in Supabase yet. Add your first review above or run{" "}
            <span className="font-mono text-xs">
              supabase/setup_reviews_and_blogs.sql
            </span>{" "}
            to seed the existing testimonials.
          </div>
        ) : (
          <div className="grid gap-4 p-5 md:grid-cols-2">
            {reviews.map((review) => {
              const rating = Math.min(5, Math.max(1, review.rating ?? 5));
              const isPublished = (review.status ?? "published") === "published";
              const isBusy = busyId === review.id;
              return (
                <article
                  key={review.id ?? review.author}
                  className="flex flex-col justify-between rounded-xl border border-[#112f22]/12 bg-[#fbf9f3]/50 p-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-0.5 text-[#c9a24b]"
                        aria-label={`${rating} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3.5 w-3.5 ${
                              i < rating
                                ? "fill-current"
                                : "text-[#112f22]/15"
                            }`}
                          />
                        ))}
                      </div>
                      <span
                        className={`text-[11px] font-semibold uppercase tracking-wider ${
                          isPublished ? "text-emerald-800" : "text-amber-800"
                        }`}
                      >
                        {isPublished ? "Published" : "Draft"} · #{review.sortOrder ?? 0}
                      </span>
                    </div>

                    <blockquote className="mt-3 font-serif text-base leading-relaxed text-[#112f22]">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>

                    <div className="mt-3 border-t border-[#112f22]/10 pt-2.5">
                      <p className="text-sm font-semibold text-[#112f22]">
                        {review.author}
                      </p>
                      <p className="text-xs text-[#112f22]/65">{review.label}</p>
                      {review.productMentioned && (
                        <p className="mt-1 text-[11px] font-medium text-[#9b7b2f]">
                          Product: {review.productMentioned}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#112f22]/10 pt-3">
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => startEdit(review)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#112f22]/20 bg-white px-3 py-1.5 text-xs font-medium text-[#112f22] transition hover:bg-[#112f22]/5 disabled:opacity-50"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => toggleStatus(review)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#112f22]/20 bg-white px-3 py-1.5 text-xs font-medium text-[#112f22] transition hover:bg-[#112f22]/5 disabled:opacity-50"
                    >
                      {isPublished ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" />
                          <span>Unpublish</span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" />
                          <span>Publish</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => setDeleteTarget(review)}
                      className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-medium text-red-700 transition hover:bg-red-50 disabled:opacity-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#112f22]/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-review-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#112f22]/15 bg-white p-6 shadow-xl">
            <h3
              id="delete-review-title"
              className="font-serif text-xl font-semibold text-[#112f22]"
            >
              Delete Review?
            </h3>
            <p className="mt-2 text-sm text-[#112f22]/70">
              This will permanently remove the review by{" "}
              <span className="font-semibold text-[#112f22]">
                {deleteTarget.author}
              </span>{" "}
              from Supabase and the public storefront.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-lg border border-[#112f22]/20 px-4 py-2 text-xs font-medium text-[#112f22] hover:bg-[#fbf9f3]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={busyId === deleteTarget.id}
                onClick={confirmDelete}
                className="rounded-lg bg-red-700 px-4 py-2 text-xs font-medium text-white hover:bg-red-800 disabled:opacity-50"
              >
                {busyId === deleteTarget.id ? "Deleting..." : "Delete Review"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
