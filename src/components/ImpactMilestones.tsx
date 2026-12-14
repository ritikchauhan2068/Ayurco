"use client";

import { m } from "framer-motion";

export interface MilestoneStat {
  value: string;
  label: string;
}

export const IMPACT_MILESTONES: MilestoneStat[] = [
  { value: "45+", label: "Years of Legacy" },
  { value: "200+", label: "Products" },
  { value: "30+", label: "Company Collaborations" },
  { value: "150+", label: "Doctors & Vaidyas" },
  { value: "20+", label: "Startup Collaborations" },
];

export function ImpactMilestones({
  heading = "Trusted Across Generations, Practitioners & Wellness Brands",
  eyebrow = "Ayurco Pharma Track Record",
}: {
  heading?: string;
  eyebrow?: string;
}) {

  return (
    <section
      aria-label="Ayurco Pharma Legacy and Collaborations"
      className="border-y border-forest-800/10 bg-[#ebf4ee] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-forest-800/80">
            {eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-forest-950 sm:text-3xl">
            {heading}
          </h2>
        </div>

        <m.dl
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-6"
        >
          {IMPACT_MILESTONES.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center rounded-2xl border border-botanical-600/12 bg-white/55 px-4 py-6 text-center shadow-xs transition-colors hover:bg-white/90"
            >
              <dd className="font-serif text-5xl font-bold tracking-tight text-[#3c8d2f] tabular-nums sm:text-[52px]">
                {stat.value}
              </dd>
              <dt className="mt-2.5 font-serif text-base font-semibold leading-snug text-ink-900 sm:text-lg">
                {stat.label}
              </dt>
            </div>
          ))}
        </m.dl>
      </div>
    </section>
  );
}
