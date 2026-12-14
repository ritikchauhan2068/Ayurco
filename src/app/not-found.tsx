import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-ivory-linen px-4 pt-28 pb-20">
      <div className="max-w-lg rounded-3xl border border-forest-800/12 bg-white p-8 text-center shadow-sm sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">
          Ayurco Pharma · Page Not Found
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold text-forest-950 sm:text-4xl">
          This Page Could Not Be Located
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-700">
          The page you are looking for may have moved or is unavailable.
          Explore our Shastrokt formulations, manufacturing desk, or Ayurvedic
          blog below.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-full bg-forest-800 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory-50 transition-colors hover:bg-forest-700"
          >
            Back to Home
          </Link>
          <Link
            href="/products"
            className="inline-flex min-h-[44px] items-center rounded-full border border-forest-800/20 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-forest-900 transition-colors hover:bg-ivory-100"
          >
            Explore Products
          </Link>
        </div>
      </div>
    </section>
  );
}
