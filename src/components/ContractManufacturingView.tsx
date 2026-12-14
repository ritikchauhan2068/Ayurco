"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Factory,
  FlaskConical,
  Layers,
  MessageCircle,
  PackageCheck,
  Phone,
  Send,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { type FormEvent, useState } from "react";
import { ImpactMilestones } from "@/components/ImpactMilestones";
import { COMPANY_INFO, buildWhatsAppUrl } from "@/data/company";
import {
  CONTRACT_CAPABILITIES,
  CONTRACT_FAQS,
  CONTRACT_PILLARS,
  CONTRACT_WORKFLOW,
  PACKAGING_STANDARDS,
} from "@/data/contractManufacturing";

const SCOPE_OPTIONS = [
  "Classical Shastrokt Private Label",
  "Custom / Proprietary Formulation",
  "Bulk Unpacked / Institutional Supply",
  "Both Classical & Custom Range",
];

const WORKFLOW_ICONS = [ClipboardCheck, FlaskConical, PackageCheck, Truck];

export function ContractManufacturingView() {
  const [brandName, setBrandName] = useState("");
  const [contactName, setContactName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(
    CONTRACT_CAPABILITIES[0].title
  );
  const [scope, setScope] = useState(SCOPE_OPTIONS[0]);
  const [batchSize, setBatchSize] = useState("");
  const [notes, setNotes] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState<
    string | null
  >(null);

  const prefillCategoryAndScroll = (categoryTitle: string) => {
    setSelectedCategory(categoryTitle);
    setSubmittedWhatsAppUrl(null);
    const el = document.getElementById("contract-quote-desk");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const cleanBrand = brandName.trim();
    const cleanContact = contactName.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();
    const cleanBatch = batchSize.trim();
    const cleanNotes = notes.trim();

    if (!cleanBrand || !cleanContact || !cleanPhone) {
      setErrorMsg(
        "Brand / Company Name, Contact Person, and Phone / WhatsApp number are required."
      );
      return;
    }

    if (cleanEmail) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(cleanEmail)) {
        setErrorMsg("Please enter a valid email address or leave it blank.");
        return;
      }
    }

    const messageLines = [
      "Namaste Ayurco Pharma! Contract Manufacturing / Private-Label Enquiry:",
      `Brand / Company: ${cleanBrand}`,
      `Contact Person: ${cleanContact}`,
      `Phone / WhatsApp: ${cleanPhone}`,
      cleanEmail ? `Email: ${cleanEmail}` : null,
      `Dosage Category: ${selectedCategory}`,
      `Manufacturing Scope: ${scope}`,
      cleanBatch ? `Target Batch / Quantity: ${cleanBatch}` : null,
      cleanNotes ? `Formula & Packaging Notes: ${cleanNotes}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    setSubmittedWhatsAppUrl(
      buildWhatsAppUrl({
        customMessage: messageLines,
      })
    );
  };

  return (
    <>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-forest-950 pt-32 pb-16 text-ivory-50 sm:pt-36 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_80%_20%,rgba(196,154,69,0.14),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">
                Third-Party &amp; Private-Label Manufacturing · Hathras, UP
              </p>
              <h1 className="font-serif text-4xl font-semibold leading-tight text-ivory-50 text-balance sm:text-5xl">
                Authentic Shastrokt Ayurveda,{" "}
                <span className="italic text-gold-300">
                  Crafted Under Your Brand.
                </span>
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-ivory-200/85 sm:text-base">
                Partner with Ayurco Pharma — established in 1995 by Founder &amp;
                Chief Vaidya Atalveer Singh — for end-to-end contract
                manufacturing across Bhasma, Vati-Gutika, Guggulu, Parpati,
                Churna, Kupipakva Rasayan, and Swarna-yukta preparations.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#contract-quote-desk"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-forest-950 shadow-sm transition-colors hover:bg-gold-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
                >
                  <span>Request Quote &amp; Sample</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={buildWhatsAppUrl({
                    customMessage:
                      "Namaste Ayurco Pharma! I would like to discuss Third-Party / Contract Manufacturing under our brand label.",
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-gold-400/40 bg-forest-900/70 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-ivory-50 transition-colors hover:border-gold-300 hover:bg-forest-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
                >
                  <MessageCircle
                    className="h-4 w-4 text-gold-300"
                    aria-hidden="true"
                  />
                  <span>WhatsApp B2B Desk</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-gold-400/25 bg-forest-900/75 p-6 shadow-xl sm:p-7">
                <div className="flex items-center gap-3 border-b border-gold-400/20 pb-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-500/15 text-gold-300">
                    <Factory className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-serif text-lg font-semibold text-ivory-50">
                      Turnkey Partner Snapshot
                    </p>
                    <p className="text-xs text-ivory-200/70">
                      Direct from our Hathras manufacturing unit
                    </p>
                  </div>
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-ivory-100/10 bg-forest-950/60 p-4">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-ivory-200/70">
                      Established
                    </dt>
                    <dd className="mt-1 font-serif text-2xl font-semibold text-gold-300 tabular-nums">
                      1995
                    </dd>
                  </div>
                  <div className="rounded-2xl border border-ivory-100/10 bg-forest-950/60 p-4">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-ivory-200/70">
                      Shastrokt Library
                    </dt>
                    <dd className="mt-1 font-serif text-2xl font-semibold text-gold-300 tabular-nums">
                      200+ Formulas
                    </dd>
                  </div>
                  <div className="rounded-2xl border border-ivory-100/10 bg-forest-950/60 p-4">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-ivory-200/70">
                      Dosage Lines
                    </dt>
                    <dd className="mt-1 font-serif text-2xl font-semibold text-ivory-50 tabular-nums">
                      6 Core Types
                    </dd>
                  </div>
                  <div className="rounded-2xl border border-ivory-100/10 bg-forest-950/60 p-4">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-ivory-200/70">
                      Finishing
                    </dt>
                    <dd className="mt-1 font-serif text-2xl font-semibold text-ivory-50">
                      In-House
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-gold-400/20 bg-forest-950/80 px-4 py-3 text-xs text-ivory-200/85">
                  <span className="truncate">
                    Direct Desk: {COMPANY_INFO.primaryPhone}
                  </span>
                  <a
                    href={`tel:${COMPANY_INFO.primaryPhoneRaw}`}
                    className="inline-flex shrink-0 items-center gap-1 font-semibold text-gold-300 hover:text-gold-200"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Call</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Legacy & B2B Collaborations Milestones */}
      <ImpactMilestones
        eyebrow="B2B Track Record"
        heading="Backed by Legacy, Formulations & Brand Partnerships"
      />

      {/* Why Partner With Ayurco Pharma */}
      <section className="bg-ivory-linen py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
              Manufacturing Standards
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-950 sm:text-4xl">
              Why Brands &amp; Clinics Manufacture With Us
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-700 sm:text-base">
              Modern wellness brands need classical accuracy without fragmented
              suppliers. From raw herb screening to sealed retail packs, your
              products stay grounded in authentic Vaidya oversight.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {CONTRACT_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="flex flex-col justify-between rounded-3xl border border-forest-800/12 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-forest-800/10 pb-3">
                    <span className="font-serif text-2xl font-semibold text-gold-600 tabular-nums">
                      {pillar.number}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-botanical-600">
                      {pillar.subtitle}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-forest-950">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-700">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dosage Forms & Capabilities */}
      <section className="border-y border-forest-800/10 bg-ivory-100/70 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                Production Capabilities
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-950 sm:text-4xl">
                Classical &amp; Custom Dosage Lines
              </h2>
              <p className="mt-2 text-sm text-ink-700 sm:text-base">
                Manufacture any of our classical formulations under your private
                label or collaborate with us on custom blends across six dosage
                formats.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest-800 underline decoration-gold-500/60 underline-offset-4 hover:text-gold-600"
            >
              <span>Inspect All 200+ Formulations</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CONTRACT_CAPABILITIES.map((cap) => (
              <article
                key={cap.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-forest-800/12 bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-ivory-100">
                  <Image
                    src={cap.image}
                    alt={`${cap.title} contract manufacturing capability`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-forest-950/15 to-transparent" />
                  <div className="absolute inset-x-4 bottom-3.5 flex items-end justify-between text-ivory-50">
                    <div>
                      <p className="text-[11px] font-medium tracking-wide text-gold-300">
                        {cap.sanskritLabel}
                      </p>
                      <h3 className="font-serif text-xl font-semibold">
                        {cap.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-4">
                    <p className="text-sm leading-relaxed text-ink-700">
                      {cap.summary}
                    </p>

                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-500">
                        Reference Formulations
                      </p>
                      <p className="mt-1 text-xs font-medium text-forest-900">
                        {cap.examples.join(" · ")}
                      </p>
                    </div>

                    <div className="rounded-xl bg-ivory-50 px-3.5 py-2.5 text-xs text-ink-700">
                      <span className="font-semibold text-forest-950">
                        Formats:{" "}
                      </span>
                      {cap.packagingFormats}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-forest-800/10 pt-4">
                    <button
                      type="button"
                      onClick={() => prefillCategoryAndScroll(cap.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest-800 hover:text-gold-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                    >
                      <span>Request Quote</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <Link
                      href={cap.catalogueHref}
                      className="text-xs font-medium text-ink-500 underline decoration-forest-800/25 underline-offset-4 hover:text-forest-900"
                    >
                      View Range
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Contract Manufacturing Workflow */}
      <section className="bg-forest-velvet py-16 text-ivory-50 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
              How It Works
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ivory-50 sm:text-4xl">
              Four Steps From Brief to Branded Dispatch
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ivory-200/80 sm:text-base">
              A predictable, transparent workflow engineered for brand owners,
              hospital pharmacies, and wholesale distributors.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {CONTRACT_WORKFLOW.map((item, idx) => {
              const Icon = WORKFLOW_ICONS[idx] ?? Layers;
              return (
                <div
                  key={item.step}
                  className="flex flex-col justify-between rounded-3xl border border-gold-400/25 bg-forest-950/65 p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-3xl font-semibold text-gold-300 tabular-nums">
                        {item.step}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500/15 text-gold-300">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>
                    <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-gold-300/85">
                      {item.sanskritLabel}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-ivory-50">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ivory-200/80">
                      {item.description}
                    </p>
                  </div>

                  <p className="mt-5 border-t border-ivory-100/10 pt-3.5 text-xs font-medium text-gold-300">
                    {item.deliverable}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Packaging, Labelling & Quality Documentation */}
      <section className="bg-ivory-linen py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                Packaging &amp; Traceability
              </p>
              <h2 className="font-serif text-3xl font-semibold text-forest-950 sm:text-4xl">
                In-House Finishing Built For Shelf Readiness
              </h2>
              <p className="text-sm leading-relaxed text-ink-700 sm:text-base">
                Every stage from filling to secondary carton labeling is handled
                inside our Hathras unit — eliminating transit damage and keeping
                batch documentation synchronized with every container.
              </p>

              <div className="rounded-2xl border border-forest-800/15 bg-white p-5 space-y-3">
                <div className="flex items-center gap-2.5 text-forest-900">
                  <ShieldCheck
                    className="h-5 w-5 shrink-0 text-gold-600"
                    aria-hidden="true"
                  />
                  <span className="font-serif text-base font-semibold">
                    Swarna &amp; Precious Rasayana Policy
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-ink-700">
                  Evaluation samples are supplied for standard herbal Churnas,
                  Vatis, and Guggulus. High-value Swarna-yukta preparations
                  (such as Vasant Kusumakar Ras or Swarna Makaradhwaj) are
                  quoted transparently and sampled on billed pilot terms.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:col-span-7">
              {PACKAGING_STANDARDS.map((item, idx) => (
                <div
                  key={item.title}
                  className="flex flex-col justify-between gap-3 rounded-3xl border border-forest-800/12 bg-white p-6 shadow-sm sm:flex-row sm:items-center"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <Award
                        className="h-4 w-4 text-gold-600"
                        aria-hidden="true"
                      />
                      <span className="text-xs font-semibold uppercase tracking-wider text-botanical-600 tabular-nums">
                        Standard 0{idx + 1}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-forest-950">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-700">
                      {item.description}
                    </p>
                    <p className="pt-1 text-xs font-semibold text-forest-800">
                      {item.formats}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quote & Sample Desk + FAQ */}
      <section
        id="contract-quote-desk"
        className="scroll-mt-24 border-t border-forest-800/10 bg-ivory-100/80 py-16 sm:py-24"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* FAQ Left */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                Partner Questions
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-950">
                Frequently Asked Questions
              </h2>
              <p className="mt-2 text-sm text-ink-700">
                Answers on MOQs, private labeling, sample evaluation, and pan-India
                dispatch from our Hathras unit.
              </p>
            </div>

            <div className="space-y-3">
              {CONTRACT_FAQS.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={faq.question}
                    className="overflow-hidden rounded-2xl border border-forest-800/12 bg-white shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-forest-950 transition-colors hover:bg-ivory-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-gold-600 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-forest-800/10 px-5 py-4 text-sm leading-relaxed text-ink-700">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Quote Form Right */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-forest-800/12 bg-white p-6 shadow-sm sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                B2B Manufacturing Desk
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-forest-950 sm:text-3xl">
                Request a Contract Manufacturing Quote
              </h2>
              <p className="mt-2 text-sm text-ink-500">
                Share your brand requirements below to prepare a structured
                manufacturing &amp; sampling brief directly for our Hathras team.
              </p>

              {submittedWhatsAppUrl ? (
                <div className="mt-6 space-y-4 rounded-2xl border border-botanical-500/30 bg-ivory-100/80 p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-forest-800"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-forest-950">
                        Manufacturing Brief Ready
                      </h3>
                      <p className="mt-1 text-sm text-ink-700">
                        Your contract manufacturing request has been formatted.
                        Tap below to send it directly to Ayurco Pharma&apos;s
                        B2B WhatsApp desk ({COMPANY_INFO.primaryPhone}) for
                        quotation, MOQ confirmation, and sample dispatch steps.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={submittedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-forest-800 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-ivory-50 hover:bg-forest-700"
                    >
                      <MessageCircle
                        className="h-4 w-4 text-gold-300"
                        aria-hidden="true"
                      />
                      <span>Send Brief on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedWhatsAppUrl(null)}
                      className="inline-flex min-h-[46px] items-center rounded-full border border-forest-800/20 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-forest-900 hover:bg-white"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="cm-brand"
                        className="block text-xs font-semibold uppercase tracking-wider text-forest-900"
                      >
                        Brand / Company Name{" "}
                        <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="cm-brand"
                        type="text"
                        required
                        value={brandName}
                        onChange={(e) => setBrandName(e.target.value)}
                        placeholder="e.g. Veda Wellness Pvt. Ltd."
                        className="mt-1.5 w-full rounded-xl border border-forest-800/20 bg-ivory-50 px-4 py-3 text-sm text-ink-900 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="cm-contact"
                        className="block text-xs font-semibold uppercase tracking-wider text-forest-900"
                      >
                        Contact Person <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="cm-contact"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-xl border border-forest-800/20 bg-ivory-50 px-4 py-3 text-sm text-ink-900 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="cm-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-forest-900"
                      >
                        Phone / WhatsApp{" "}
                        <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="cm-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 ..."
                        className="mt-1.5 w-full rounded-xl border border-forest-800/20 bg-ivory-50 px-4 py-3 text-sm text-ink-900 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="cm-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-forest-900"
                      >
                        Business Email
                      </label>
                      <input
                        id="cm-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="founders@yourbrand.com"
                        className="mt-1.5 w-full rounded-xl border border-forest-800/20 bg-ivory-50 px-4 py-3 text-sm text-ink-900 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="cm-category"
                        className="block text-xs font-semibold uppercase tracking-wider text-forest-900"
                      >
                        Primary Dosage Line
                      </label>
                      <select
                        id="cm-category"
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-forest-800/20 bg-ivory-50 px-4 py-3 text-sm text-ink-900 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                      >
                        {CONTRACT_CAPABILITIES.map((cap) => (
                          <option key={cap.id} value={cap.title}>
                            {cap.title}
                          </option>
                        ))}
                        <option value="Multiple Categories">
                          Multiple Categories
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="cm-scope"
                        className="block text-xs font-semibold uppercase tracking-wider text-forest-900"
                      >
                        Manufacturing Model
                      </label>
                      <select
                        id="cm-scope"
                        value={scope}
                        onChange={(e) => setScope(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-forest-800/20 bg-ivory-50 px-4 py-3 text-sm text-ink-900 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                      >
                        {SCOPE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cm-batch"
                      className="block text-xs font-semibold uppercase tracking-wider text-forest-900"
                    >
                      Estimated Batch Quantity / Pack Size
                    </label>
                    <input
                      id="cm-batch"
                      type="text"
                      value={batchSize}
                      onChange={(e) => setBatchSize(e.target.value)}
                      placeholder="e.g. 500 bottles of 60 tabs, or 25 kg bulk"
                      className="mt-1.5 w-full rounded-xl border border-forest-800/20 bg-ivory-50 px-4 py-3 text-sm text-ink-900 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cm-notes"
                      className="block text-xs font-semibold uppercase tracking-wider text-forest-900"
                    >
                      Formulation List, Packaging &amp; Sample Notes
                    </label>
                    <textarea
                      id="cm-notes"
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="List specific classical formulations (e.g. Yograj Guggul, Triphala Churna) or custom blend goals, bottle type, and label readiness..."
                      className="mt-1.5 w-full rounded-xl border border-forest-800/20 bg-ivory-50 px-4 py-3 text-sm text-ink-900 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                    />
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-forest-800 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-ivory-50 transition-colors hover:bg-forest-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Prepare Contract Quote</span>
                    </button>
                    <a
                      href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                        "Contract Manufacturing Enquiry — Ayurco Pharma"
                      )}`}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-forest-800/25 bg-ivory-100 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-forest-900 transition-colors hover:bg-ivory-200"
                    >
                      <span>Email Brief</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
