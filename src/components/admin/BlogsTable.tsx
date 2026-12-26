"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { BLOG_CATEGORIES, type BlogArticle } from "@/data/blog";

interface BlogsTableProps {
  initialBlogs: BlogArticle[];
  tableMissing?: boolean;
}

export default function BlogsTable({
  initialBlogs,
  tableMissing = false,
}: BlogsTableProps) {
  const [blogs, setBlogs] = useState<BlogArticle[]>(initialBlogs);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [busySlug, setBusySlug] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<BlogArticle | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return blogs.filter((blog) => {
      const catOk =
        categoryFilter === "all" || blog.category === categoryFilter;
      const status = blog.status ?? "published";
      const statusOk = statusFilter === "all" || status === statusFilter;
      if (!catOk || !statusOk) return false;
      if (!q) return true;
      return `${blog.title} ${blog.slug} ${blog.summary} ${blog.author}`
        .toLowerCase()
        .includes(q);
    });
  }, [blogs, search, categoryFilter, statusFilter]);

  async function toggleStatus(blog: BlogArticle) {
    const nextStatus =
      (blog.status ?? "published") === "published" ? "draft" : "published";
    setBusySlug(blog.slug);
    setError(null);
    setNotice(null);

    try {
      const res = await fetch(
        `/api/admin/blogs/${encodeURIComponent(blog.slug)}/`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: nextStatus }),
        }
      );
      const data = (await res.json().catch(() => ({}))) as {
        blog?: BlogArticle;
        error?: string;
      };
      if (!res.ok || !data.blog) {
        setError(data.error ?? "Failed to update blog status.");
        return;
      }
      setBlogs((prev) =>
        prev.map((b) => (b.slug === blog.slug ? data.blog! : b))
      );
      setNotice(
        nextStatus === "published"
          ? `"${blog.title}" is now published.`
          : `"${blog.title}" moved to draft.`
      );
    } catch {
      setError("Network error while updating blog status.");
    } finally {
      setBusySlug(null);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    const slug = deleteTarget.slug;
    setBusySlug(slug);
    setError(null);
    setNotice(null);

    try {
      const res = await fetch(
        `/api/admin/blogs/${encodeURIComponent(slug)}/`,
        { method: "DELETE" }
      );
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? "Failed to delete blog article.");
        return;
      }
      setBlogs((prev) => prev.filter((b) => b.slug !== slug));
      setDeleteTarget(null);
      setNotice("Blog article deleted.");
    } catch {
      setError("Network error while deleting blog article.");
    } finally {
      setBusySlug(null);
    }
  }

  return (
    <div className="space-y-5">
      {tableMissing && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <p>
            The <span className="font-mono text-xs">blogs</span> table has not
            been created in Supabase yet. Run{" "}
            <span className="font-mono text-xs">
              supabase/setup_reviews_and_blogs.sql
            </span>{" "}
            in your Supabase SQL Editor to manage blog articles live.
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

      {/* Search & Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#112f22]/12 bg-white p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#112f22]/45" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, slug, or author..."
            className="w-full rounded-lg border border-[#112f22]/15 bg-[#fbf9f3]/50 py-2 pr-3 pl-9 text-sm text-[#112f22] outline-none focus:border-[#112f22]"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          aria-label="Filter by blog category"
          className="rounded-lg border border-[#112f22]/15 bg-white px-3 py-2 text-sm text-[#112f22] outline-none focus:border-[#112f22]"
        >
          <option value="all">All Categories</option>
          {BLOG_CATEGORIES.filter((c) => c !== "All Articles").map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter by publication status"
          className="rounded-lg border border-[#112f22]/15 bg-white px-3 py-2 text-sm text-[#112f22] outline-none focus:border-[#112f22]"
        >
          <option value="all">All Status</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-[#112f22]/12 bg-white">
        {filtered.length === 0 ? (
          <div className="px-5 py-12 text-center text-sm text-[#112f22]/60">
            <p>
              {blogs.length === 0
                ? "No blog articles found in Supabase yet."
                : "No blog articles match your current search or filters."}
            </p>
            {blogs.length === 0 && (
              <Link
                href="/admin/blogs/new"
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#112f22] px-4 py-2 text-xs font-medium text-[#fbf9f3] hover:bg-[#1a4332]"
              >
                <Plus className="h-3.5 w-3.5 text-[#c9a24b]" />
                <span>Create First Article</span>
              </Link>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-b border-[#112f22]/10 bg-[#fbf9f3]/70 text-[11px] font-semibold uppercase tracking-wider text-[#112f22]/60">
                <tr>
                  <th className="px-5 py-3">Article</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#112f22]/10">
                {filtered.map((blog) => {
                  const isPublished = (blog.status ?? "published") === "published";
                  const isBusy = busySlug === blog.slug;
                  return (
                    <tr
                      key={blog.slug}
                      className="transition hover:bg-[#fbf9f3]/50"
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-12 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#112f22]/10 bg-[#fbf9f3]">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={
                                blog.coverImage ||
                                "/images/brand/background-scene.webp"
                              }
                              alt={blog.coverAlt || blog.title}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="line-clamp-1 font-medium text-[#112f22]">
                              {blog.title}
                            </p>
                            <p className="truncate font-mono text-[11px] text-[#112f22]/50">
                              /{blog.slug} · {blog.readTime}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-[#112f22]/75">
                        {blog.category}
                      </td>
                      <td className="px-4 py-3.5 text-xs tabular-nums text-[#112f22]/65">
                        {blog.publishedDate || "—"}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`text-xs font-semibold ${
                            isPublished ? "text-emerald-800" : "text-amber-800"
                          }`}
                        >
                          {isPublished ? "Published" : "Draft"}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-end gap-1.5">
                          <Link
                            href={`/blog/${encodeURIComponent(blog.slug)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="View live article"
                            className="rounded-lg border border-[#112f22]/15 bg-white p-2 text-[#112f22]/70 transition hover:bg-[#112f22]/5 hover:text-[#112f22]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </Link>
                          <Link
                            href={`/admin/blogs/${encodeURIComponent(blog.slug)}/edit`}
                            title="Edit article"
                            className="rounded-lg border border-[#112f22]/15 bg-white p-2 text-[#112f22] transition hover:bg-[#112f22]/5"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </Link>
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => toggleStatus(blog)}
                            title={isPublished ? "Unpublish" : "Publish"}
                            className="rounded-lg border border-[#112f22]/15 bg-white p-2 text-[#112f22] transition hover:bg-[#112f22]/5 disabled:opacity-50"
                          >
                            {isPublished ? (
                              <EyeOff className="h-3.5 w-3.5" />
                            ) : (
                              <Eye className="h-3.5 w-3.5" />
                            )}
                          </button>
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => setDeleteTarget(blog)}
                            title="Delete article"
                            className="rounded-lg border border-red-200 bg-white p-2 text-red-700 transition hover:bg-red-50 disabled:opacity-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#112f22]/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-blog-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#112f22]/15 bg-white p-6 shadow-xl">
            <h3
              id="delete-blog-title"
              className="font-serif text-xl font-semibold text-[#112f22]"
            >
              Delete Blog Article?
            </h3>
            <p className="mt-2 text-sm text-[#112f22]/70">
              This will permanently remove{" "}
              <span className="font-semibold text-[#112f22]">
                {deleteTarget.title}
              </span>{" "}
              and any uploaded cover image from Supabase Storage.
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
                disabled={busySlug === deleteTarget.slug}
                onClick={confirmDelete}
                className="rounded-lg bg-red-700 px-4 py-2 text-xs font-medium text-white hover:bg-red-800 disabled:opacity-50"
              >
                {busySlug === deleteTarget.slug
                  ? "Deleting..."
                  : "Delete Article"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
