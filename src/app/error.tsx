"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error boundary caught:", error);
  }, [error]);

  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-ivory-linen px-4 pt-28 pb-20">
      <div className="max-w-lg rounded-3xl border border-forest-800/12 bg-white p-8 text-center shadow-sm sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">
          Ayurco Pharma
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold text-forest-950 sm:text-4xl">
          Something Went Wrong
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-700">
          We encountered a temporary loading interruption. Please try reloading
          this view or return to the homepage.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex min-h-[44px] items-center rounded-full bg-forest-800 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory-50 transition-colors hover:bg-forest-700"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-full border border-forest-800/20 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-forest-900 transition-colors hover:bg-ivory-100"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
