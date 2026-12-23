"use client";

import Image from "next/image";
import Link from "next/link";
import { m } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  ExternalLink,
  Factory,
  HeartHandshake,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { BotanicalDivider } from "@/components/BotanicalDivider";
import { ImpactMilestones } from "@/components/ImpactMilestones";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import {
  DIRECTORS,
  FOUNDER,
  MANUFACTURING_STAGES,
  TIMELINE,
  buildWhatsAppUrl,
} from "@/data/company";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function AboutStory() {
  const [activeStage, setActiveStage] = useState(0);
  const currentStage = MANUFACTURING_STAGES[activeStage];

  return (
    <>
      {/* A. Opening Story Hero */}
      <section className="relative overflow-hidden bg-forest-950 pt-32 pb-20 text-ivory-50 sm:pt-36 sm:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/brand/background-scene.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-950/90 via-forest-950/85 to-forest-950" />
        </div>

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-forest-900/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Our Story · Since 1995</span>
          </span>

          <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.18] tracking-tight text-ivory-50 sm:text-5xl lg:text-6xl">
            Preserving Ancient Wisdom,{" "}
            <span className="text-gold-300 italic font-normal">
              Nurturing Modern Wellness
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-ivory-200/85 sm:text-lg">
            Founded on the principles of Shastrokt Ayurveda, Ayurco Pharma is a
            Hathras-based partnership firm dedicated to producing authentic
            Ayurvedic medicines. Every formulation honors classical Vaidya
            lineage while adhering to disciplined quality verification from raw
            botanicals to finished packaging.
          </p>

          <BotanicalDivider dark className="mt-8" />
        </div>
      </section>

      <ImpactMilestones />

      {/* B. Our Journey — Animated Timeline */}
      <section
        aria-labelledby="journey-heading"
        className="bg-ivory-linen py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">
              Our Journey
            </span>
            <h2
              id="journey-heading"
              className="mt-2 font-serif text-3xl font-semibold text-forest-950 sm:text-4xl"
            >
              Three Decades of Ayurvedic Stewardship
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-700 sm:text-base">
              From a single Vaidya&rsquo;s vision in 1995 to second-generation
              stewardship today, every milestone reflects patience, purity, and
              trust.
            </p>
          </div>

          <div className="relative mt-14 space-y-8 before:absolute before:left-5 before:top-2 before:bottom-2 before:w-px before:bg-gold-500/40 md:before:left-1/2 md:before:-translate-x-1/2">
            {TIMELINE.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <m.div
                  key={item.year}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.1 }}
                  variants={fadeUp}
                  className={`relative flex flex-col gap-4 pl-14 md:w-1/2 md:pl-0 ${
                    isEven
                      ? "md:pr-12 md:text-right"
                      : "md:ml-auto md:pl-12 md:text-left"
                  }`}
                >
                  <span
                    className={`absolute left-2.5 top-2 flex h-5 w-5 items-center justify-center rounded-full border-2 border-gold-500 bg-ivory-50 md:top-5 ${
                      isEven
                        ? "md:left-auto md:-right-2.5"
                        : "md:-left-2.5"
                    }`}
                    aria-hidden="true"
                  >
                    <span className="h-2 w-2 rounded-full bg-forest-800" />
                  </span>

                  <div className="rounded-2xl border border-forest-800/12 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                    <span className="inline-block rounded-full bg-forest-800 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-gold-300">
                      {item.year}
                    </span>
                    <h3 className="mt-3 font-serif text-2xl font-semibold text-forest-950">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-700">
                      {item.description}
                    </p>
                  </div>
                </m.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* C. Ayurvedic Manufacturing Process */}
      <section
        aria-labelledby="manufacturing-heading"
        className="border-y border-gold-400/20 bg-forest-velvet py-20 text-ivory-50 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">
              <Factory className="h-4 w-4" aria-hidden="true" />
              <span>Shastrokt Manufacturing Process</span>
            </span>
            <h2
              id="manufacturing-heading"
              className="mt-2 font-serif text-3xl font-semibold text-ivory-50 sm:text-4xl"
            >
              From Raw Botanicals to Finished Formulations
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ivory-200/80 sm:text-base">
              Explore each stage of how Ayurco Pharma prepares classical
              Ayurvedic medicines under Vaidya supervision.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Step Selector List */}
            <div className="space-y-3 lg:col-span-5">
              {MANUFACTURING_STAGES.map((stage, idx) => {
                const active = idx === activeStage;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all ${
                      active
                        ? "border-gold-400/70 bg-forest-800/90 shadow-lg"
                        : "border-gold-400/15 bg-forest-950/50 hover:border-gold-400/35 hover:bg-forest-900/70"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-serif text-sm font-semibold ${
                        active
                          ? "bg-gold-500 text-forest-950"
                          : "bg-forest-900 text-gold-300"
                      }`}
                    >
                      {stage.step}
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-300">
                        {stage.sanskritLabel}
                      </p>
                      <h3 className="mt-0.5 font-serif text-lg font-semibold text-ivory-50">
                        {stage.title}
                      </h3>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Stage Spotlight */}
            <div className="overflow-hidden rounded-3xl border border-gold-400/35 bg-forest-950/80 shadow-2xl lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={currentStage.image}
                  alt={currentStage.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/30 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute left-5 top-5 rounded-full border border-gold-400/40 bg-forest-950/85 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-gold-300">
                  Stage {currentStage.step} · {currentStage.sanskritLabel}
                </div>
              </div>
              <div className="space-y-3 p-6 sm:p-8">
                <h3 className="font-serif text-2xl font-semibold text-ivory-50 sm:text-3xl">
                  {currentStage.title}
                </h3>
                <p className="text-sm leading-relaxed text-ivory-200/85 sm:text-base">
                  {currentStage.description}
                </p>
                <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/25 bg-forest-900/75 px-4 py-1.5 text-xs font-medium text-gold-300">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{currentStage.detail}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. Founder's Story */}
      <section
        aria-labelledby="founder-heading"
        className="bg-ivory-linen py-20 sm:py-28"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="lg:col-span-5"
          >
            {/* Clean museum-style ivory frame so studio portrait background blends gracefully */}
            <Tilt3DCard maxTilt={6} className="mx-auto max-w-sm rounded-3xl">
              <div className="rounded-3xl border border-gold-500/35 bg-white p-4 shadow-xl">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-forest-800/10 bg-ivory-50">
                  <Image
                    src={FOUNDER.image}
                    alt={`${FOUNDER.name} — ${FOUNDER.role}`}
                    fill
                    sizes="(max-width: 1024px) 90vw, 360px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="pt-4 text-center">
                  <p className="font-serif text-xl font-semibold text-forest-950">
                    {FOUNDER.name}
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
                    {FOUNDER.role} · {FOUNDER.since}
                  </p>
                </div>
              </div>
            </Tilt3DCard>
          </m.div>

          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="space-y-6 lg:col-span-7"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">
              Founder&rsquo;s Story
            </span>
            <h2
              id="founder-heading"
              className="font-serif text-3xl font-semibold text-forest-950 sm:text-4xl"
            >
              The Visionary Behind Ayurco Pharma
            </h2>
            <p className="text-base leading-relaxed text-ink-700 sm:text-lg">
              {FOUNDER.bio}
            </p>
            <blockquote className="rounded-2xl border-l-4 border-gold-500 bg-white px-6 py-5 shadow-sm">
              <p className="font-serif text-xl italic text-forest-900">
                &ldquo;{FOUNDER.quote}&rdquo;
              </p>
              <footer className="mt-2 text-xs font-semibold uppercase tracking-wider text-gold-600">
                — {FOUNDER.name}
              </footer>
            </blockquote>
          </m.div>
        </div>
      </section>

      {/* E. Working Directors */}
      <section
        aria-labelledby="directors-heading"
        className="border-t border-forest-800/10 bg-ivory-100/70 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">
              Leadership
            </span>
            <h2
              id="directors-heading"
              className="mt-2 font-serif text-3xl font-semibold text-forest-950 sm:text-4xl"
            >
              Working Directors Carrying the Legacy Forward
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-700 sm:text-base">
              Today, Ayurco Pharma operates as a dedicated partnership firm led
              by Atalveer Singh&rsquo;s sons, blending Shastrokt authenticity with
              modern pharmaceutical standards.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {DIRECTORS.map((director) => (
              <Tilt3DCard key={director.name} maxTilt={6} className="rounded-3xl">
                <m.article
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeUp}
                  className="flex h-full flex-col overflow-hidden rounded-3xl border border-forest-800/12 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:gap-6"
                >
                  <div className="relative mx-auto h-56 w-48 shrink-0 overflow-hidden rounded-2xl border border-gold-400/35 bg-ivory-50 sm:mx-0 sm:h-52 sm:w-44">
                    <Image
                      src={director.image}
                      alt={`${director.name} — ${director.role}`}
                      fill
                      sizes="200px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="mt-5 space-y-3 text-center sm:mt-0 sm:text-left">
                    <div>
                      <span className="inline-block rounded-full bg-forest-800/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-forest-800">
                        {director.role}
                      </span>
                      <h3 className="mt-2 font-serif text-2xl font-semibold text-forest-950">
                        {director.name}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-ink-700">
                      {director.bio}
                    </p>
                    {director.linkedIn && (
                      <a
                        href={director.linkedIn}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest-800 underline decoration-gold-500/60 underline-offset-4 hover:text-gold-600"
                      >
                        <span>LinkedIn Profile</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </m.article>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      {/* F. Our Vision and Mission */}
      <section
        aria-labelledby="vision-heading"
        className="bg-ivory-linen py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <m.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="rounded-3xl border border-forest-800/12 bg-white p-7 shadow-sm"
            >
              <Compass className="h-8 w-8 text-gold-600" aria-hidden="true" />
              <h2
                id="vision-heading"
                className="mt-4 font-serif text-2xl font-semibold text-forest-950"
              >
                Our Vision
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-700">
                To keep classical Shastrokt Ayurveda trusted, accessible, and
                uncompromised for future generations by uniting ancestral Vaidya
                wisdom with disciplined modern manufacturing.
              </p>
            </m.div>

            <m.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="rounded-3xl border border-forest-800/12 bg-white p-7 shadow-sm"
            >
              <ShieldCheck
                className="h-8 w-8 text-gold-600"
                aria-hidden="true"
              />
              <h3 className="mt-4 font-serif text-2xl font-semibold text-forest-950">
                Our Mission
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-700">
                To deliver pure, safe, and consistent Ayurvedic formulations
                through verified botanical sourcing, traditional preparation
                methods, and multi-stage quality verification.
              </p>
            </m.div>

            <m.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="rounded-3xl border border-gold-400/35 bg-forest-900 p-7 text-ivory-50 shadow-sm"
            >
              <HeartHandshake
                className="h-8 w-8 text-gold-300"
                aria-hidden="true"
              />
              <h3 className="mt-4 font-serif text-2xl font-semibold text-ivory-50">
                Our Commitment
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory-200/85">
                Every product we prepare is a tribute to the ancient Vaidyas —
                upholding trust, integrity, and human well-being across every
                batch we dispatch.
              </p>
            </m.div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/products"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-forest-800 px-7 py-3 text-sm font-semibold uppercase tracking-wider text-ivory-50 transition-colors hover:bg-forest-700"
            >
              <span>Explore Our 350+ Products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={buildWhatsAppUrl({ topic: "general" })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-forest-800/25 bg-white px-7 py-3 text-sm font-semibold uppercase tracking-wider text-forest-900 transition-colors hover:bg-ivory-100"
            >
              <MessageCircle
                className="h-4 w-4 text-forest-800"
                aria-hidden="true"
              />
              <span>Connect on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
