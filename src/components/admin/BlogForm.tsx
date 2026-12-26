"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, Plus, Save, Trash2 } from "lucide-react";
import {
  BLOG_CATEGORIES,
  type BlogArticle,
  type BlogSection,
} from "@/data/blog";
import ImageUploadField from "@/components/admin/ImageUploadField";

interface BlogFormProps {
  mode: "create" | "edit";
  initialBlog?: BlogArticle;
}

const EDITABLE_CATEGORIES = BLOG_CATEGORIES.filter(
  (c): c is BlogArticle["category"] => c !== "All Articles"
);

function slugifyTitle(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]+/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 120);
}

interface EditableSection {
  heading: string;
  paragraphsText: string;
  highlightNote: string;
}

function toEditableSections(sections?: BlogSection[]): EditableSection[] {
  if (!sections || sections.length === 0) {
    return [{ heading: "", paragraphsText: "", highlightNote: "" }];
  }
  return sections.map((s) => ({
    heading: s.heading,
    paragraphsText: (s.paragraphs ?? []).join("\n\n"),
    highlightNote: s.highlightNote ?? "",
  }));
}

export default function BlogForm({ mode, initialBlog }: BlogFormProps) {
  const router = useRouter();
  const [title, setTitle] = useState(initialBlog?.title ?? "");
  const [slug, setSlug] = useState(initialBlog?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(mode === "edit");
  const [subtitle, setSubtitle] = useState(initialBlog?.subtitle ?? "");
  const [category, setCategory] = useState<BlogArticle["category"]>(
    initialBlog?.category ?? "Rasa Shastra & Formulations"
  );
  const [author, setAuthor] = useState(
    initialBlog?.author ?? "Ayurco Editorial Desk"
  );
  const [publishedDate, setPublishedDate] = useState(
    initialBlog?.publishedDate ??
      new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
  );
  const [readTime, setReadTime] = useState(
    initialBlog?.readTime ?? "5 min read"
  );
  const [coverImage, setCoverImage] = useState(initialBlog?.coverImage ?? "");
  const [coverStoragePath, setCoverStoragePath] = useState<string | null>(
    initialBlog?.coverImageStoragePath ?? null
  );
  const [coverAlt, setCoverAlt] = useState(initialBlog?.coverAlt ?? "");
  const [summary, setSummary] = useState(initialBlog?.summary ?? "");
  const [keyTakeawaysText, setKeyTakeawaysText] = useState(
    (initialBlog?.keyTakeaways ?? []).join("\n")
  );
  const [sections, setSections] = useState<EditableSection[]>(
    toEditableSections(initialBlog?.sections)
  );
  const [relatedCategorySlug, setRelatedCategorySlug] = useState(
    initialBlog?.relatedCategorySlug ?? ""
  );
  const [relatedProductName, setRelatedProductName] = useState(
    initialBlog?.relatedProductName ?? ""
  );
  const [sortOrder, setSortOrder] = useState(initialBlog?.sortOrder ?? 0);
  const [status, setStatus] = useState<"published" | "draft">(
    initialBlog?.status ?? "published"
  );

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleTitleChange(next: string) {
    setTitle(next);
    if (mode === "create" && !slugTouched) {
      setSlug(slugifyTitle(next));
    }
  }

  function updateSection(idx: number, patch: Partial<EditableSection>) {
    setSections((prev) =>
      prev.map((sec, i) => (i === idx ? { ...sec, ...patch } : sec))
    );
  }

  function addSection() {
    setSections((prev) => [
      ...prev,
      { heading: "", paragraphsText: "", highlightNote: "" },
    ]);
  }

  function removeSection(idx: number) {
    setSections((prev) =>
      prev.length <= 1 ? prev : prev.filter((_, i) => i !== idx)
    );
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const parsedSections: BlogSection[] = sections
      .map((sec) => ({
        heading: sec.heading.trim(),
        paragraphs: sec.paragraphsText
          .split(/\n{2,}/)
          .map((p) => p.trim())
          .filter(Boolean),
        ...(sec.highlightNote.trim()
          ? { highlightNote: sec.highlightNote.trim() }
          : {}),
      }))
      .filter((sec) => sec.heading.length > 0 && sec.paragraphs.length > 0);

    if (parsedSections.length === 0) {
      setError(
        "Add at least one content section with a heading and a paragraph."
      );
      return;
    }

    const keyTakeaways = keyTakeawaysText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const payload = {
      ...(mode === "create" ? { slug: slug.trim() } : {}),
      title: title.trim(),
      subtitle: subtitle.trim(),
      category,
      publishedDate: publishedDate.trim(),
      readTime: readTime.trim() || "5 min read",
      author: author.trim() || "Ayurco Editorial Desk",
      coverImage: coverImage.trim() || "/images/brand/background-scene.webp",
      coverImageStoragePath: coverStoragePath,
      coverAlt: coverAlt.trim() || title.trim(),
      summary: summary.trim(),
      keyTakeaways,
      sections: parsedSections,
      // Preserve any existing comparison table when editing seeded articles.
      ...(mode === "edit" && initialBlog?.comparisonTable
        ? { comparisonTable: initialBlog.comparisonTable }
        : {}),
      relatedCategorySlug: relatedCategorySlug.trim() || null,
      relatedProductName: relatedProductName.trim() || null,
      sortOrder: Number.isFinite(sortOrder) ? sortOrder : 0,
      status,
    };

    setSaving(true);
    try {
      const url =
        mode === "create"
          ? "/api/admin/blogs/"
          : `/api/admin/blogs/${encodeURIComponent(initialBlog!.slug)}/`;
      const method = mode === "create" ? "POST" : "PATCH";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json().catch(() => ({}))) as {
        blog?: BlogArticle;
        error?: string;
      };

      if (!res.ok) {
        setError(data.error ?? "Failed to save blog article.");
        return;
      }

      router.push("/admin/blogs");
      router.refresh();
    } catch {
      setError("Network error while saving blog article.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/admin/blogs"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#112f22]/70 hover:text-[#112f22]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Blogs</span>
        </Link>

        <div className="flex items-center gap-2">
          {mode === "edit" && initialBlog && (
            <Link
              href={`/blog/${encodeURIComponent(initialBlog.slug)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-[#112f22]/20 bg-white px-3.5 py-2 text-xs font-medium text-[#112f22] hover:bg-[#fbf9f3]"
            >
              Preview Live
            </Link>
          )}
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg bg-[#112f22] px-5 py-2 text-sm font-medium text-[#fbf9f3] transition hover:bg-[#1a4332] disabled:opacity-50"
          >
            <Save className="h-4 w-4 text-[#c9a24b]" />
            <span>
              {saving
                ? "Saving..."
                : mode === "create"
                  ? "Publish / Save Article"
                  : "Save Changes"}
            </span>
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Core Metadata */}
      <section className="space-y-4 rounded-2xl border border-[#112f22]/12 bg-white p-5 sm:p-6">
        <h2 className="font-serif text-lg font-semibold text-[#112f22]">
          Article Details
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5 sm:col-span-2">
            <label
              htmlFor="blog-title"
              className="text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
            >
              Title *
            </label>
            <input
              id="blog-title"
              type="text"
              required
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="e.g. Shuddha Guggulu Purification Standards for Bulk Buyers"
              className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3.5 py-2.5 text-sm text-[#112f22] outline-none focus:border-[#112f22]"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="blog-slug"
              className="text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
            >
              URL Slug *
            </label>
            <input
              id="blog-slug"
              type="text"
              required
              disabled={mode === "edit"}
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(e.target.value);
              }}
              placeholder="shuddha-guggulu-purification-guide"
              className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3.5 py-2.5 font-mono text-xs text-[#112f22] outline-none focus:border-[#112f22] disabled:bg-[#fbf9f3] disabled:text-[#112f22]/60"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="blog-category"
              className="text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
            >
              Category *
            </label>
            <select
              id="blog-category"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as BlogArticle["category"])
              }
              className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3 py-2.5 text-sm text-[#112f22] outline-none focus:border-[#112f22]"
            >
              {EDITABLE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <label
              htmlFor="blog-subtitle"
              className="text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
            >
              Subtitle
            </label>
            <input
              id="blog-subtitle"
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Short technical subtitle shown beneath the article title"
              className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3.5 py-2.5 text-sm text-[#112f22] outline-none focus:border-[#112f22]"
            />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <label
              htmlFor="blog-summary"
              className="text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
            >
              Summary / Meta Description *
            </label>
            <textarea
              id="blog-summary"
              required
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Brief summary used on blog cards and search engine descriptions..."
              className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3.5 py-2.5 text-sm text-[#112f22] outline-none focus:border-[#112f22]"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="blog-author"
              className="text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
            >
              Author
            </label>
            <input
              id="blog-author"
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3.5 py-2.5 text-sm text-[#112f22] outline-none focus:border-[#112f22]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label
                htmlFor="blog-date"
                className="text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
              >
                Published Date
              </label>
              <input
                id="blog-date"
                type="text"
                required
                value={publishedDate}
                onChange={(e) => setPublishedDate(e.target.value)}
                placeholder="Apr 2026"
                className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3 py-2.5 text-sm text-[#112f22] outline-none focus:border-[#112f22]"
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="blog-readtime"
                className="text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
              >
                Read Time
              </label>
              <input
                id="blog-readtime"
                type="text"
                value={readTime}
                onChange={(e) => setReadTime(e.target.value)}
                placeholder="5 min read"
                className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3 py-2.5 text-sm text-[#112f22] outline-none focus:border-[#112f22]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label
                htmlFor="blog-status"
                className="text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
              >
                Status
              </label>
              <select
                id="blog-status"
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as "published" | "draft")
                }
                className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3 py-2.5 text-sm text-[#112f22] outline-none focus:border-[#112f22]"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="blog-sort"
                className="text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
              >
                Display Order
              </label>
              <input
                id="blog-sort"
                type="number"
                min={0}
                max={9999}
                value={sortOrder}
                onChange={(e) =>
                  setSortOrder(Number.parseInt(e.target.value, 10) || 0)
                }
                className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3 py-2.5 text-sm tabular-nums text-[#112f22] outline-none focus:border-[#112f22]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label
                htmlFor="blog-rel-cat"
                className="text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
              >
                Related Category Slug
              </label>
              <input
                id="blog-rel-cat"
                type="text"
                value={relatedCategorySlug}
                onChange={(e) => setRelatedCategorySlug(e.target.value)}
                placeholder="e.g. ras-rasayan"
                className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3 py-2.5 font-mono text-xs text-[#112f22] outline-none focus:border-[#112f22]"
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="blog-rel-prod"
                className="text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
              >
                Related Product Name
              </label>
              <input
                id="blog-rel-prod"
                type="text"
                value={relatedProductName}
                onChange={(e) => setRelatedProductName(e.target.value)}
                placeholder="e.g. Arogyavardhini Vati"
                className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3 py-2.5 text-sm text-[#112f22] outline-none focus:border-[#112f22]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Cover Image */}
      <section className="space-y-4 rounded-2xl border border-[#112f22]/12 bg-white p-5 sm:p-6">
        <ImageUploadField
          label="Cover Image"
          helperText="Recommended 16:9 image. Uploaded securely to Supabase Storage."
          entityId={slug || "blog-cover"}
          slot="blog"
          imageUrl={coverImage}
          storagePath={coverStoragePath}
          onChange={({ imageUrl, storagePath }) => {
            setCoverImage(imageUrl);
            setCoverStoragePath(storagePath);
          }}
        />

        <div className="space-y-1.5">
          <label
            htmlFor="blog-cover-alt"
            className="text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
          >
            Cover Image Alt Text
          </label>
          <input
            id="blog-cover-alt"
            type="text"
            value={coverAlt}
            onChange={(e) => setCoverAlt(e.target.value)}
            placeholder="Describe the cover image for accessibility and SEO"
            className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3.5 py-2.5 text-sm text-[#112f22] outline-none focus:border-[#112f22]"
          />
        </div>
      </section>

      {/* Key Takeaways */}
      <section className="space-y-2 rounded-2xl border border-[#112f22]/12 bg-white p-5 sm:p-6">
        <label
          htmlFor="blog-takeaways"
          className="text-xs font-semibold uppercase tracking-wider text-[#112f22]/75"
        >
          Key Takeaways (One bullet per line)
        </label>
        <textarea
          id="blog-takeaways"
          rows={4}
          value={keyTakeawaysText}
          onChange={(e) => setKeyTakeawaysText(e.target.value)}
          placeholder="Enter each takeaway on a new line..."
          className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3.5 py-2.5 text-sm text-[#112f22] outline-none focus:border-[#112f22]"
        />
      </section>

      {/* Article Sections */}
      <section className="space-y-4 rounded-2xl border border-[#112f22]/12 bg-white p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-serif text-lg font-semibold text-[#112f22]">
              Content Sections
            </h2>
            <p className="text-xs text-[#112f22]/60">
              Separate multiple paragraphs inside a section with a blank line.
            </p>
          </div>
          <button
            type="button"
            onClick={addSection}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#112f22]/20 bg-[#fbf9f3] px-3 py-1.5 text-xs font-medium text-[#112f22] hover:bg-[#112f22]/5"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Section</span>
          </button>
        </div>

        <div className="space-y-4">
          {sections.map((sec, idx) => (
            <div
              key={idx}
              className="space-y-3 rounded-xl border border-[#112f22]/12 bg-[#fbf9f3]/50 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#9b7b2f]">
                  Section {idx + 1}
                </span>
                {sections.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeSection(idx)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-red-700 hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Remove</span>
                  </button>
                )}
              </div>

              <input
                type="text"
                required
                value={sec.heading}
                onChange={(e) =>
                  updateSection(idx, { heading: e.target.value })
                }
                placeholder="Section heading"
                className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3.5 py-2 text-sm font-medium text-[#112f22] outline-none focus:border-[#112f22]"
              />

              <textarea
                required
                rows={4}
                value={sec.paragraphsText}
                onChange={(e) =>
                  updateSection(idx, { paragraphsText: e.target.value })
                }
                placeholder="Write paragraphs here (leave a blank line between paragraphs)..."
                className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3.5 py-2 text-sm text-[#112f22] outline-none focus:border-[#112f22]"
              />

              <input
                type="text"
                value={sec.highlightNote}
                onChange={(e) =>
                  updateSection(idx, { highlightNote: e.target.value })
                }
                placeholder="Optional highlighted note or callout"
                className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3.5 py-2 text-xs text-[#112f22] outline-none focus:border-[#112f22]"
              />
            </div>
          ))}
        </div>

        {mode === "edit" && initialBlog?.comparisonTable && (
          <p className="rounded-lg border border-[#112f22]/10 bg-[#fbf9f3] px-3.5 py-2 text-xs text-[#112f22]/70">
            This article includes a structured comparison table (
            <span className="font-medium text-[#112f22]">
              {initialBlog.comparisonTable.title}
            </span>
            ), which will be preserved automatically when you save.
          </p>
        )}
      </section>
    </form>
  );
}
