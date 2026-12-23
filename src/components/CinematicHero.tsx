"use client";

import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { useEffect, useRef } from "react";
import { COMPANY_INFO } from "@/data/company";

const HERO_VIDEO_SRC =
  "/assets/aistudio/WhatsApp_Video_2026-12-06_at_8.53.06_PM-BetterVideoAI_c22f4d3e.mp4";
const HERO_POSTER_SRC = "/images/brand/background-scene.webp";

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
      className="relative isolate flex items-center overflow-hidden bg-ivory-100 pt-24 pb-12 md:mt-20 md:aspect-video md:w-full md:py-6"
    >
      {/* Desktop Full 16:9 2K Video Background (md+) — single video only, zero duplicate backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-20 hidden md:block">
        {prefersReducedMotion ? (
          <Image
            src={HERO_POSTER_SRC}
            alt="Ayurco Pharma sunlit botanical mortar and pestle backdrop"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        ) : (
          <video
            ref={desktopVideoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={HERO_POSTER_SRC}
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center"
          >
            <source src={HERO_VIDEO_SRC} type="video/mp4" />
          </video>
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-ivory-50/65 via-ivory-50/10 via-30% to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ivory-50/50 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Mobile Sunlit Botanical Backdrop (< md) */}
      <div className="pointer-events-none absolute inset-0 -z-20 md:hidden">
        <Image
          src={HERO_POSTER_SRC}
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

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 px-4 sm:px-6 md:grid-cols-12 md:gap-8 lg:px-8">
        {/* Mobile Dedicated 16:9 Cinema Frame so full video & AP logo reveal show cleanly without cropping */}
        <div className="md:hidden">
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-gold-500/35 bg-ivory-50 shadow-lg">
            {prefersReducedMotion ? (
              <Image
                src={HERO_POSTER_SRC}
                alt="Ayurco Pharma brand showcase"
                fill
                priority
                sizes="(max-width: 767px) 95vw, 1px"
                className="object-cover"
              />
            ) : (
              <video
                ref={mobileVideoRef}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster={HERO_POSTER_SRC}
                aria-hidden="true"
                className="relative z-10 h-full w-full object-cover"
              >
                <source src={HERO_VIDEO_SRC} type="video/mp4" />
              </video>
            )}
          </div>
        </div>

        {/* Left Editorial Brand Card — compact on laptop/desktop so the whole 16:9 video shines */}
        <div className="md:col-span-5 lg:col-span-4">
          <div className="max-w-xl space-y-5 rounded-3xl border border-forest-800/12 bg-ivory-50/95 p-5 shadow-xl sm:space-y-6 sm:p-8 md:max-w-[360px] md:space-y-2.5 md:rounded-2xl md:p-4 lg:max-w-[385px] lg:space-y-3 lg:p-5">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/40 bg-ivory-100 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest-900 md:px-2.5 md:py-1 md:text-[10px]">
              <Sparkles className="h-3 w-3 text-gold-600" aria-hidden="true" />
              <span>B2B Bulk Ayurveda · MOQ 5 kg+</span>
            </div>

            <h1 className="font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-forest-950 sm:text-5xl md:text-2xl lg:text-[27px] text-balance">
              Bulk Shastrokt Ayurveda,{" "}
              <span className="text-botanical-600 italic font-normal">
                From 5 kg to Unlimited Scale.
              </span>
            </h1>

            <p className="text-sm leading-relaxed text-ink-700 sm:text-base md:text-xs lg:text-[13px] md:leading-snug">
              Direct factory B2B wholesale &amp; contract supply of 350+
              classical Ayurvedic formulations (30+ years since 1995). Minimum
              order 5 kg bulk, with product-wise MOQs for Swarna Yukta &amp;
              Bahumulya.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center md:grid md:grid-cols-2 md:gap-2">
              <a
                href="#b2b-bulk-quote"
                className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-full bg-forest-800 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-ivory-50 shadow-md transition-all hover:bg-forest-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 md:min-h-[38px] md:px-3 md:py-2 md:text-[10px] lg:text-[11px] whitespace-nowrap"
              >
                <span>Get B2B Quote</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
              <Link
                href="/products"
                className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-full border border-forest-800/25 bg-white px-6 py-3 text-sm font-semibold uppercase tracking-wider text-forest-900 shadow-sm transition-colors hover:bg-ivory-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 md:min-h-[38px] md:px-3 md:py-2 md:text-[10px] lg:text-[11px] whitespace-nowrap"
              >
                <MessageCircle
                  className="h-3.5 w-3.5 shrink-0 text-forest-800"
                  aria-hidden="true"
                />
                <span>Bulk Catalogue</span>
              </Link>
            </div>

            <dl className="grid grid-cols-3 gap-3 border-t border-forest-800/12 pt-4 sm:gap-4 sm:pt-5 md:gap-2 md:pt-2.5">
              {COMPANY_INFO.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-[10px] uppercase tracking-wider text-ink-500 md:text-[9px] md:leading-tight">
                    {stat.label}
                  </dt>
                  <dd className="mt-0.5 font-serif text-xl font-semibold text-forest-900 sm:text-3xl md:text-lg lg:text-xl tabular-nums">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Right Side: Open Window for Desktop Video Logo Animation */}
        <div className="hidden md:block md:col-span-7 lg:col-span-8" aria-hidden="true" />
      </div>
    </section>
  );
}
