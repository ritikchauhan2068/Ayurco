import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Factory, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/company";
import { BLOG_ARTICLES, type BlogArticle } from "@/data/blog";

interface BlogArticleViewProps {
  article: BlogArticle;
  allArticles?: BlogArticle[];
}

export function BlogArticleView({
  article,
  allArticles,
}: BlogArticleViewProps) {
  const sourceArticles = allArticles ?? BLOG_ARTICLES;
  const relatedArticles = sourceArticles
    .filter((item) => item.slug !== article.slug)
    .slice(0, 2);

  return (
    <article className="bg-ivory-linen pt-28 pb-20 sm:pt-32">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest-800 hover:text-gold-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Ayurvedic Blog</span>
        </Link>

        {/* Article Header */}
        <header className="mt-6 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 tabular-nums">
            {article.category} · {article.publishedDate} · {article.readTime}
          </p>
          <h1 className="font-serif text-3xl font-semibold leading-tight text-forest-950 text-balance sm:text-4xl lg:text-5xl">
            {article.title}
          </h1>
          <p className="text-base leading-relaxed text-ink-700 sm:text-lg">
            {article.subtitle}
          </p>
          <p className="pt-1 text-xs font-medium text-ink-500">
            By {article.author}
          </p>
        </header>

        {/* Hero Cover */}
        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-forest-800/12 bg-ivory-100 shadow-sm">
          <Image
            src={article.coverImage}
            alt={article.coverAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
            priority
          />
        </div>

        {/* Key Takeaways */}
        <div className="mt-8 rounded-3xl border border-forest-800/12 bg-white p-6 shadow-sm sm:p-7">
          <h2 className="font-serif text-xl font-semibold text-forest-950">
            Key Technical &amp; Classical Takeaways
          </h2>
          <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-ink-700">
            {article.keyTakeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Comparison Table when applicable */}
        {article.comparisonTable && (
          <div className="mt-8 overflow-hidden rounded-3xl border border-forest-800/12 bg-white shadow-sm">
            <div className="border-b border-forest-800/10 bg-forest-950 px-6 py-4 text-ivory-50">
              <h2 className="font-serif text-xl font-semibold text-gold-300">
                {article.comparisonTable.title}
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-forest-800/10 bg-ivory-100/80 text-xs font-semibold uppercase tracking-wider text-forest-900">
                    <th className="px-5 py-3.5">Parameter</th>
                    <th className="px-5 py-3.5">
                      {article.comparisonTable.colALabel}
                    </th>
                    <th className="px-5 py-3.5">
                      {article.comparisonTable.colBLabel}
                    </th>
                    {article.comparisonTable.colCLabel && (
                      <th className="px-5 py-3.5">
                        {article.comparisonTable.colCLabel}
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-forest-800/10 text-ink-700">
                  {article.comparisonTable.rows.map((row) => (
                    <tr key={row.parameter}>
                      <td className="px-5 py-3.5 font-semibold text-forest-950">
                        {row.parameter}
                      </td>
                      <td className="px-5 py-3.5 leading-relaxed">
                        {row.optionA}
                      </td>
                      <td className="px-5 py-3.5 leading-relaxed">
                        {row.optionB}
                      </td>
                      {article.comparisonTable?.colCLabel && (
                        <td className="px-5 py-3.5 leading-relaxed">
                          {row.optionC ?? "—"}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Article Body Sections */}
        <div className="mt-10 space-y-9">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-forest-950 sm:text-3xl">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="text-base leading-[1.8] text-ink-700">
                  {paragraph}
                </p>
              ))}
              {sec.highlightNote && (
                <div className="rounded-2xl border border-gold-500/35 bg-ivory-100/80 px-5 py-4 text-sm leading-relaxed text-forest-950">
                  <span className="font-semibold text-forest-900">
                    Ayurco Manufacturing Note:{" "}
                  </span>
                  {sec.highlightNote}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* High-Intent B2B & Catalogue Conversion Box */}
        <div className="mt-12 rounded-3xl border border-gold-400/35 bg-forest-950 p-6 text-ivory-50 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
            Wholesale Supply &amp; Private-Label Manufacturing
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ivory-200/85">
            Interested in bulk supply, evaluation samples, or launching this
            category under your own brand label from our Hathras unit? Connect
            directly with Ayurco Pharma. For clinical use, always consult a
            qualified Ayurvedic Vaidya.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            {article.relatedCategorySlug && (
              <Link
                href={`/products?category=${article.relatedCategorySlug}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gold-500 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-forest-950 transition-colors hover:bg-gold-400"
              >
                <span>
                  Explore {article.relatedProductName ?? "Related Formulations"}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
            <Link
              href="/contract-manufacturing"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-gold-400/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory-50 transition-colors hover:border-gold-300 hover:bg-forest-900"
            >
              <Factory className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
              <span>Manufacturing Desk</span>
            </Link>
            <a
              href={buildWhatsAppUrl({
                topic: "bulk",
                customMessage: `Namaste Ayurco Pharma! I read "${article.title}" and would like bulk pricing / sample details.`,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-gold-400/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory-50 transition-colors hover:border-gold-300 hover:bg-forest-900"
            >
              <MessageCircle
                className="h-3.5 w-3.5 text-gold-300"
                aria-hidden="true"
              />
              <span>WhatsApp Bulk Desk</span>
            </a>
          </div>
        </div>

        {/* Continue Reading */}
        <div className="mt-14 border-t border-forest-800/12 pt-10">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl font-semibold text-forest-950">
              Related Technical Guides
            </h2>
            <Link
              href="/blog"
              className="text-xs font-semibold uppercase tracking-wider text-forest-800 hover:text-gold-600"
            >
              All Articles →
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-forest-800/12 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-600 tabular-nums">
                    {rel.category} · {rel.readTime}
                  </p>
                  <h3 className="font-serif text-lg font-semibold leading-snug text-forest-950 group-hover:text-forest-700">
                    {rel.title}
                  </h3>
                  <p className="line-clamp-2 text-xs leading-relaxed text-ink-700">
                    {rel.summary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-forest-800 group-hover:text-gold-600">
                  <span>Read Guide</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
