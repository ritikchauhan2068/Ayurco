"use client";

import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { useEffect, useRef } from "react";
import { COMPANY_INFO, buildWhatsAppUrl } from "@/data/company";

export function CinematicHero() {
  const prefersReducedMotion = useReducedMotion();
  const desktopVideoRef = useRef<HTMLVideoElement | null>(null);
  const mobileVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    [desktopVideoRef.current, mobileVideoRef.current].forEach((video) => {
      if (!video) return;
      if (prefersReducedMotion) {
        video.pause();
      } else {
        video.play().catch(() => undefined);
      }
    });
  }, [prefersReducedMotion]);

  return (
    <section
      aria-label="Ayurco Pharma Cinematic Brand Showcase"
      className="relative isolate flex min-h-[88vh] items-center overflow-hidden bg-ivory-100 pt-24 pb-12 sm:pt-28 sm:pb-20"
    >
      {/* Desktop Full-Bleed Sunlit Video Background (md+) */}
      <div className="pointer-events-none absolute inset-0 -z-20 hidden md:block">
        <Image
          src="/images/brand/hero-poster.webp"
          alt="Ayurco Pharma sunlit botanical mortar and pestle backdrop"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {!prefersReducedMotion && (
          <video
            ref={desktopVideoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/images/brand/hero-poster.webp"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center"
          >
            <source src="/videos/ayurco-hero.mp4" type="video/mp4" />
          </video>
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-ivory-50/92 via-ivory-50/65 to-transparent lg:via-ivory-50/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ivory-50/85 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Mobile Sunlit Botanical Backdrop (< md) */}
      <div className="pointer-events-none absolute inset-0 -z-20 md:hidden">
        <Image
          src="/images/brand/background-scene.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-ivory-50/90 via-ivory-50/85 to-ivory-100"
          aria-hidden="true"
        />
      </div>

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 px-4 sm:px-6 md:gap-10 lg:grid-cols-12 lg:px-8">
        {/* Mobile Dedicated 16:9 Cinema Frame so full video & AP logo reveal show cleanly without cropping */}
        <div className="md:hidden">
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-gold-500/35 bg-ivory-50 shadow-lg">
            <Image
              src="/images/brand/hero-poster.webp"
              alt="Ayurco Pharma brand showcase"
              fill
              priority
              sizes="(max-width: 767px) 95vw, 1px"
              className="object-cover"
            />
            {!prefersReducedMotion && (
              <video
                ref={mobileVideoRef}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster="/images/brand/hero-poster.webp"
                aria-hidden="true"
                className="relative z-10 h-full w-full object-cover"
              >
                <source src="/videos/ayurco-hero.mp4" type="video/mp4" />
              </video>
            )}
          </div>
        </div>

        {/* Left Editorial Brand Card */}
        <div className="lg:col-span-6">
          <div className="max-w-xl space-y-5 rounded-3xl border border-forest-800/12 bg-ivory-50/92 p-5 shadow-xl backdrop-blur-md sm:space-y-6 sm:p-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-ivory-100 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest-900 sm:text-xs">
              <Sparkles className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
              <span>Since 1995 · Shastrokt Ayurveda</span>
            </div>

            <h1 className="font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-forest-950 sm:text-5xl">
              Ancient Vedic Wisdom,{" "}
              <span className="text-botanical-600 italic font-normal">
                Crafted With Modern Precision.
              </span>
            </h1>

            <p className="text-sm leading-relaxed text-ink-700 sm:text-base">
              Rooted in 5,000+ years of classical Ayurvedic tradition, Ayurco
              Pharma prepares pure Bhasma, Vati-Gutika, Guggul, Parpati, Churna,
              Kupipakva, and Swarna-enriched Rasayanas under experienced Vaidya
              supervision.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/products"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-forest-800 px-7 py-3 text-sm font-semibold uppercase tracking-wider text-ivory-50 shadow-md transition-all hover:bg-forest-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <span>Explore Products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={buildWhatsAppUrl({ topic: "general" })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-forest-800/25 bg-white px-7 py-3 text-sm font-semibold uppercase tracking-wider text-forest-900 shadow-sm transition-colors hover:bg-ivory-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <MessageCircle
                  className="h-4 w-4 text-forest-800"
                  aria-hidden="true"
                />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>

            <dl className="grid grid-cols-3 gap-3 border-t border-forest-800/12 pt-4 sm:gap-4 sm:pt-5">
              {COMPANY_INFO.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-[10px] uppercase tracking-wider text-ink-500 sm:text-[11px]">
                    {stat.label}
                  </dt>
                  <dd className="mt-0.5 font-serif text-xl font-semibold text-forest-900 sm:text-3xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Right Side: Open Window for Desktop Video Logo Animation */}
        <div className="hidden lg:block lg:col-span-6 lg:min-h-[420px]" aria-hidden="true" />
      </div>
    </section>
  );
}
