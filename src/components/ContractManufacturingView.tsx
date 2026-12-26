"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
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
  CONTRACT_WORKFLOW,
  PACKAGING_STANDARDS,
  PRIVATE_LABEL_SHOWCASE,
  TABLET_PER_BOTTLE_CONDITION,
  TABLET_PER_BOTTLE_MAX,
  TABLET_PER_BOTTLE_MIN,
  TABLET_PER_BOTTLE_RULE,
} from "@/data/contractManufacturing";

const SCOPE_OPTIONS = [
  "Classical Shastrokt Private Label",
  "Custom / Proprietary Formulation",
  "Third-Party Capsule Filling",
  "Blister Packing (Client Requirement)",
  "Bulk Unpacked / Institutional Supply",
  "Both Classical & Custom Range",
];

const FMT_CUSTOM_BOTTLE = "Custom Bottle Fill (40–80 Tablets/Bottle* · MOQ 100)";
const FMT_BOTTLE_60 = "60 Tablets Bottle (MOQ 100 Bottles)";
const FMT_BOTTLE_30 = "30 Tablets Bottle (MOQ 100 Bottles)";
const FMT_GOLD_PET = "Gold-Cap PET Bottle + Carton (40–80 Tabs* · MOQ 100)";
const FMT_CAPSULE_FILLING = "Third-Party Capsule Filling (Bottles / Bulk)";
const FMT_BLISTER_PACKING = "Blister Packing (As Per Client Requirement)";
const FMT_BULK_1KG = "Bulk Supply — 1 kg+ (Foil Pouch / HDPE Drum)";
const FMT_BAHUMULYA = "Bahumulya Precious Bhasma (10–500 gm by product)";
const FMT_CLIENT_CUSTOM = "Custom Client-Supplied Container";

const BOTTLE_PACKAGING_FORMATS = new Set([
  FMT_CUSTOM_BOTTLE,
  FMT_BOTTLE_60,
  FMT_BOTTLE_30,
  FMT_GOLD_PET,
]);

const PACKAGING_FORMAT_OPTIONS = [
  FMT_CUSTOM_BOTTLE,
  FMT_BOTTLE_60,
  FMT_BOTTLE_30,
  FMT_GOLD_PET,
  FMT_CAPSULE_FILLING,
  FMT_BLISTER_PACKING,
  FMT_BULK_1KG,
  FMT_BAHUMULYA,
  FMT_CLIENT_CUSTOM,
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
  const [packagingFormat, setPackagingFormat] = useState(FMT_CUSTOM_BOTTLE);
  const [tabletsPerBottle, setTabletsPerBottle] = useState("60");
  const [scope, setScope] = useState(SCOPE_OPTIONS[0]);
  const [batchSize, setBatchSize] = useState("");
  const [notes, setNotes] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState<
    string | null
  >(null);

  const isBottleFormat = BOTTLE_PACKAGING_FORMATS.has(packagingFormat);
  const parsedTabletsPerBottle = Number(tabletsPerBottle);
  const isTabletCountValid =
    tabletsPerBottle.trim() !== "" &&
    Number.isInteger(parsedTabletsPerBottle) &&
    parsedTabletsPerBottle >= TABLET_PER_BOTTLE_MIN &&
    parsedTabletsPerBottle <= TABLET_PER_BOTTLE_MAX;

  const scrollToQuoteDesk = () => {
    setSubmittedWhatsAppUrl(null);
    const el = document.getElementById("contract-quote-desk");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const prefillCategoryAndScroll = (categoryTitle: string) => {
    setSelectedCategory(categoryTitle);
    if (categoryTitle === "Capsule Filling (Third-Party)") {
      setPackagingFormat(FMT_CAPSULE_FILLING);
      setScope("Third-Party Capsule Filling");
    } else if (categoryTitle === "Blister Packing (Client Requirement)") {
      setPackagingFormat(FMT_BLISTER_PACKING);
      setScope("Blister Packing (Client Requirement)");
    }
    scrollToQuoteDesk();
  };

  const prefillBottleFormatAndScroll = (
    categoryTitle: string,
    bottleId: string
  ) => {
    setSelectedCategory(categoryTitle);
    if (bottleId === "pet-30-swarna") {
      setPackagingFormat(FMT_GOLD_PET);
      setTabletsPerBottle("40");
    } else {
      setPackagingFormat(FMT_BOTTLE_60);
      setTabletsPerBottle("60");
    }
    setBatchSize("100 bottles");
    scrollToQuoteDesk();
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

    if (isBottleFormat && !isTabletCountValid) {
      setErrorMsg(
        `Tablets per bottle must be a whole number between ${TABLET_PER_BOTTLE_MIN} and ${TABLET_PER_BOTTLE_MAX}* (*Conditions apply).`
      );
      return;
    }

    const messageLines = [
      "Namaste Ayurco Pharma! Contract Manufacturing / Private-Label Enquiry:",
      `Brand / Company: ${cleanBrand}`,
      `Contact Person: ${cleanContact}`,
      `Phone / WhatsApp: ${cleanPhone}`,
      cleanEmail ? `Email: ${cleanEmail}` : null,
      `Dosage Category: ${selectedCategory}`,
      `Packaging Format: ${packagingFormat}`,
      isBottleFormat
        ? `Tablets Per Bottle: ${parsedTabletsPerBottle}* (*Conditions apply — 40 to 80 range)`
        : null,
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
      {/* 1. Clean Editorial Hero with White-Label Bottle Lineup */}
      <section className="border-b border-forest-800/10 bg-ivory-50 pt-28 pb-14 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.14em] text-gold-600 uppercase">
                Third-Party &amp; Private-Label Manufacturing · Hathras, UP
              </p>
              <h1 className="font-serif text-[clamp(2.2rem,3.6vw,3.35rem)] leading-[1.12] font-semibold text-forest-950 text-balance">
                Classical Ayurveda,{" "}
                <span className="italic font-normal text-botanical-600">
                  Packaged Under Your Brand.
                </span>
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-ink-700 sm:text-base">
                Clean, turnkey contract manufacturing from Ayurco Pharma —
                formulation, bottle filling ({TABLET_PER_BOTTLE_RULE}),
                third-party capsule filling, custom blister packing, and
                labeling across 350+ Shastrokt preparations with your brand
                name.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#contract-quote-desk"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-forest-800 px-6 py-3 text-xs font-semibold tracking-wider text-ivory-50 uppercase transition-colors hover:bg-forest-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 whitespace-nowrap"
                >
                  <span>Request Manufacturing Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={buildWhatsAppUrl({
                    customMessage:
                      "Namaste Ayurco Pharma! I would like to discuss Third-Party / Contract Manufacturing under our brand label.",
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-forest-800/20 bg-white px-5 py-3 text-xs font-semibold tracking-wider text-forest-900 uppercase transition-colors hover:bg-ivory-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 whitespace-nowrap"
                >
                  <MessageCircle
                    className="h-4 w-4 text-botanical-600"
                    aria-hidden="true"
                  />
                  <span>WhatsApp Desk</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-3xl border border-forest-800/12 bg-white shadow-sm">
                <div className="relative aspect-[16/9] w-full bg-ivory-100">
                  <Image
                    src="/images/private-label/lineup-hero.jpg"
                    alt="Private-label Ayurvedic tablet bottles and carton box lineup labeled Your Brand Name"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 720px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-forest-800/10 px-5 py-3 text-xs text-ink-600">
                  <span>
                    Capsule filling &amp; custom blister packing also available
                  </span>
                  <span className="font-semibold text-forest-900 tabular-nums">
                    {TABLET_PER_BOTTLE_RULE} · MOQ 100 Bottles
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Clean Full-Width Key Specs Row */}
          <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-forest-800/12 pt-8 md:grid-cols-4">
            <div>
              <dd className="font-serif text-3xl font-semibold text-forest-950 tabular-nums">
                1995
              </dd>
              <dt className="mt-1 text-xs text-ink-600">
                Established in Hathras · 30+ Years
              </dt>
            </div>
            <div>
              <dd className="font-serif text-3xl font-semibold text-forest-950 tabular-nums">
                350+
              </dd>
              <dt className="mt-1 text-xs text-ink-600">
                Classical Shastrokt Formulations
              </dt>
            </div>
            <div>
              <dd className="font-serif text-3xl font-semibold text-forest-950 tabular-nums">
                40–80*
              </dd>
              <dt className="mt-1 text-xs text-ink-600">
                Tablets / Bottle (*Conditions Apply)
              </dt>
            </div>
            <div>
              <dd className="font-serif text-3xl font-semibold text-forest-950 tabular-nums">
                100 Min
              </dd>
              <dt className="mt-1 text-xs text-ink-600">
                Bottles MOQ · Capsules &amp; Blisters
              </dt>
            </div>
          </dl>
        </div>
      </section>

      {/* 2. Private-Label Bottle Showcase — "Your Brand Name" */}
      <section
        id="private-label-showcase"
        aria-labelledby="showcase-heading"
        className="bg-white py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-forest-800/10 pb-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.16em] text-gold-600 uppercase">
                Private-Label Packaging Showcase
              </p>
              <h2
                id="showcase-heading"
                className="mt-2 font-serif text-3xl font-semibold text-forest-950 text-balance sm:text-4xl"
              >
                How Your Brand Looks on Our Bottles
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-700 sm:text-base">
                Each container is filled, sealed, labeled with your brand name
                and artwork, and batch-coded in-house at our Hathras unit.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold tracking-wider text-forest-800 uppercase underline decoration-gold-500/60 underline-offset-4 hover:text-gold-600 whitespace-nowrap"
            >
              <span>Explore 350+ Formulations</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {PRIVATE_LABEL_SHOWCASE.map((bottle) => (
              <article
                key={bottle.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-forest-800/12 bg-ivory-50/60 transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-ivory-100">
                  <Image
                    src={bottle.image}
                    alt={bottle.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs text-ink-500">
                      <span>{bottle.subtitle}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="font-semibold text-gold-600 tabular-nums">
                        {bottle.moq}
                      </span>
                    </p>
                    <h3 className="mt-2 font-serif text-xl font-semibold text-forest-950">
                      {bottle.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-700">
                      {bottle.idealFor}
                    </p>
                    <p className="mt-3 border-t border-forest-800/10 pt-3 text-xs text-ink-600">
                      {bottle.finish}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      prefillBottleFormatAndScroll(
                        bottle.prefillCategory,
                        bottle.id
                      )
                    }
                    className="mt-5 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-forest-800 px-5 py-2.5 text-xs font-semibold tracking-wider text-ivory-50 uppercase transition-colors hover:bg-forest-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 whitespace-nowrap"
                  >
                    <span>Order With Your Brand</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Clean Hairline MOQ & Condition Reference Line */}
          <div className="mt-10 flex flex-col justify-between gap-3 border-t border-forest-800/10 pt-5 text-xs text-ink-600 sm:flex-row sm:items-end">
            <div className="space-y-1">
              <p>
                <strong className="text-forest-950">Bulk MOQ:</strong> 1 kg+
                standard ·{" "}
                <strong className="text-forest-950">Swarna Yukta:</strong> 1,000
                tablets / 100 gm ·{" "}
                <strong className="text-forest-950">Bahumulya:</strong> 10–500 gm
                product-wise ·{" "}
                <strong className="text-forest-950">Bottles:</strong> 100 min (
                {TABLET_PER_BOTTLE_RULE}) ·{" "}
                <strong className="text-forest-950">Services:</strong> Third-Party
                Capsule Filling &amp; Custom Blister Packing
              </p>
              <p className="text-[11px] text-ink-500">
                {TABLET_PER_BOTTLE_CONDITION}
              </p>
            </div>
            <a
              href={`tel:${COMPANY_INFO.primaryPhoneRaw}`}
              className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-forest-900 hover:text-gold-600 whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{COMPANY_INFO.primaryPhone}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 3. Dosage Forms & Production Capabilities */}
      <section className="border-y border-forest-800/10 bg-ivory-linen py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.16em] text-gold-600 uppercase">
                Production Capabilities
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-950 sm:text-4xl">
                Classical &amp; Custom Dosage Lines
              </h2>
              <p className="mt-2 text-sm text-ink-700 sm:text-base">
                Manufacture any of our classical formulations under your private
                label — including third-party capsule filling and custom blister
                packing as per client requirement — across eight lines.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold tracking-wider text-forest-800 uppercase underline decoration-gold-500/60 underline-offset-4 hover:text-gold-600 whitespace-nowrap"
            >
              <span>Inspect All 350+ Formulations</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {CONTRACT_CAPABILITIES.map((cap) => (
              <article
                key={cap.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-forest-800/12 bg-white shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-ivory-100">
                  <Image
                    src={cap.image}
                    alt={`${cap.title} contract manufacturing capability`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/75 via-forest-950/20 to-transparent" />
                  <div className="absolute inset-x-5 bottom-4 text-ivory-50">
                    <p className="text-[11px] font-medium tracking-wide text-gold-300">
                      {cap.sanskritLabel}
                    </p>
                    <h3 className="font-serif text-xl font-semibold">
                      {cap.title}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-3">
                    <p className="text-sm leading-relaxed text-ink-700">
                      {cap.summary}
                    </p>
                    <p className="text-xs font-medium text-forest-900">
                      {cap.examples.join(" · ")}
                    </p>
                    <p className="text-xs text-ink-500">
                      <span className="font-semibold text-forest-950">
                        Formats:{" "}
                      </span>
                      {cap.packagingFormats}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-forest-800/10 pt-4">
                    <button
                      type="button"
                      onClick={() => prefillCategoryAndScroll(cap.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-forest-800 uppercase hover:text-gold-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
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

      {/* 4. 4-Step Workflow */}
      <section className="bg-forest-velvet py-16 text-ivory-50 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] text-gold-300 uppercase">
              How It Works
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ivory-50 sm:text-4xl">
              Four Steps From Brief to Branded Dispatch
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {CONTRACT_WORKFLOW.map((item, idx) => {
              const Icon = WORKFLOW_ICONS[idx] ?? Layers;
              return (
                <div
                  key={item.step}
                  className="flex flex-col justify-between border-t border-gold-400/35 pt-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-3xl font-semibold text-gold-300 tabular-nums">
                        {item.step}
                      </span>
                      <Icon
                        className="h-5 w-5 text-gold-300/80"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-4 font-serif text-xl font-semibold text-ivory-50">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ivory-200/80">
                      {item.description}
                    </p>
                  </div>

                  <p className="mt-5 text-xs font-medium text-gold-300">
                    {item.deliverable}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. In-House Finishing & Milestones */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-4 lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.16em] text-gold-600 uppercase">
              Quality &amp; Finishing
            </p>
            <h2 className="font-serif text-3xl font-semibold text-forest-950 sm:text-4xl">
              In-House Finishing Built For Shelf Readiness
            </h2>
            <p className="text-sm leading-relaxed text-ink-700 sm:text-base">
              Filling, sealing, label application, batch coding, and carton
              packing all happen inside our Hathras unit under Vaidya
              supervision.
            </p>
            <div className="flex items-start gap-2.5 pt-2 text-xs leading-relaxed text-ink-700">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
                aria-hidden="true"
              />
              <span>
                Evaluation samples are supplied for standard herbal lines;
                high-value Swarna-yukta and Bahumulya preparations are quoted
                transparently on billed pilot terms.
              </span>
            </div>
          </div>

          <div className="divide-y divide-forest-800/12 border-t border-b border-forest-800/12 lg:col-span-7">
            {PACKAGING_STANDARDS.map((item, idx) => (
              <div key={item.title} className="py-5">
                <p className="text-xs font-semibold text-gold-600 tabular-nums">
                  0{idx + 1}. {item.formats}
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-forest-950">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-700">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ImpactMilestones
        eyebrow="B2B Track Record"
        heading="Backed by 30+ Years, 350+ Formulations & Brand Partnerships"
      />

      {/* 6. Quote & Sample Desk + FAQ */}
      <section
        id="contract-quote-desk"
        className="scroll-mt-24 bg-ivory-linen py-16 sm:py-24"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* FAQ Left */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-gold-600 uppercase">
                Partner Questions
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-950">
                Frequently Asked Questions
              </h2>
              <p className="mt-2 text-sm text-ink-700">
                MOQs, private labeling, sample evaluation, and pan-India
                dispatch from our Hathras unit.
              </p>
            </div>

            <div className="divide-y divide-forest-800/12 border-y border-forest-800/12">
              {CONTRACT_FAQS.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-forest-950 transition-colors hover:text-botanical-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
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
                      <p className="pb-4 text-sm leading-relaxed text-ink-700">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Quote Form Right */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-forest-800/12 bg-white p-6 shadow-xs sm:p-8">
              <p className="text-xs font-medium tracking-[0.16em] text-gold-600 uppercase">
                B2B Manufacturing Desk
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-forest-950 sm:text-3xl">
                Request a Contract Manufacturing Quote
              </h2>
              <p className="mt-2 text-sm text-ink-500">
                Share your brand details below to prepare a structured brief for
                our Hathras manufacturing team.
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
                        Tap below to send your brief directly to Ayurco
                        Pharma&apos;s B2B WhatsApp desk (
                        {COMPANY_INFO.primaryPhone}) for quotation, MOQ
                        confirmation, and sample dispatch.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={submittedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-forest-800 px-6 py-3 text-xs font-semibold tracking-wider text-ivory-50 uppercase hover:bg-forest-700"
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
                      className="inline-flex min-h-[46px] items-center rounded-full border border-forest-800/20 px-5 py-3 text-xs font-semibold tracking-wider text-forest-900 uppercase hover:bg-white"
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
                        className="block text-xs font-semibold tracking-wider text-forest-900 uppercase"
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
                        placeholder="Your Brand Name"
                        className="mt-1.5 w-full rounded-xl border border-forest-800/20 bg-ivory-50 px-4 py-3 text-sm text-ink-900 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="cm-contact"
                        className="block text-xs font-semibold tracking-wider text-forest-900 uppercase"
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
                        className="block text-xs font-semibold tracking-wider text-forest-900 uppercase"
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
                        className="block text-xs font-semibold tracking-wider text-forest-900 uppercase"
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
                        className="block text-xs font-semibold tracking-wider text-forest-900 uppercase"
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
                        htmlFor="cm-packaging"
                        className="block text-xs font-semibold tracking-wider text-forest-900 uppercase"
                      >
                        Bottle / Packaging Format
                      </label>
                      <select
                        id="cm-packaging"
                        value={packagingFormat}
                        onChange={(e) => {
                          const next = e.target.value;
                          setPackagingFormat(next);
                          if (next === FMT_BOTTLE_30) {
                            setTabletsPerBottle("40");
                          } else if (next === FMT_BOTTLE_60) {
                            setTabletsPerBottle("60");
                          }
                        }}
                        className="mt-1.5 w-full rounded-xl border border-forest-800/20 bg-ivory-50 px-4 py-3 text-sm text-ink-900 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                      >
                        {PACKAGING_FORMAT_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {isBottleFormat && (
                    <div className="rounded-2xl border border-gold-500/40 bg-ivory-50 p-4">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <label
                            htmlFor="cm-tabs-per-bottle"
                            className="block text-xs font-semibold tracking-wider text-forest-900 uppercase"
                          >
                            Tablets Per Bottle (Min {TABLET_PER_BOTTLE_MIN} – Max{" "}
                            {TABLET_PER_BOTTLE_MAX})*
                          </label>
                          <p className="mt-0.5 text-[11px] text-ink-600">
                            {TABLET_PER_BOTTLE_CONDITION}
                          </p>
                        </div>
                        <input
                          id="cm-tabs-per-bottle"
                          type="number"
                          min={TABLET_PER_BOTTLE_MIN}
                          max={TABLET_PER_BOTTLE_MAX}
                          step={1}
                          inputMode="numeric"
                          value={tabletsPerBottle}
                          onChange={(e) => setTabletsPerBottle(e.target.value)}
                          aria-invalid={!isTabletCountValid}
                          className={`w-full shrink-0 rounded-xl border bg-white px-4 py-2.5 text-sm font-semibold text-forest-950 tabular-nums focus:outline-none focus:ring-2 sm:w-28 ${
                            isTabletCountValid
                              ? "border-forest-800/20 focus:border-forest-800 focus:ring-gold-400/50"
                              : "border-red-400 focus:border-red-500 focus:ring-red-200"
                          }`}
                        />
                      </div>
                      {!isTabletCountValid && (
                        <p
                          role="alert"
                          className="mt-2 text-xs font-medium text-red-700"
                        >
                          Please enter a whole number between{" "}
                          {TABLET_PER_BOTTLE_MIN} and {TABLET_PER_BOTTLE_MAX}{" "}
                          tablets per bottle* (*Conditions apply).
                        </p>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="cm-scope"
                        className="block text-xs font-semibold tracking-wider text-forest-900 uppercase"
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

                    <div>
                      <label
                        htmlFor="cm-batch"
                        className="block text-xs font-semibold tracking-wider text-forest-900 uppercase"
                      >
                        Target Quantity
                      </label>
                      <input
                        id="cm-batch"
                        type="text"
                        value={batchSize}
                        onChange={(e) => setBatchSize(e.target.value)}
                        placeholder="e.g. 100 bottles of 60 tabs, or 25 kg"
                        className="mt-1.5 w-full rounded-xl border border-forest-800/20 bg-ivory-50 px-4 py-3 text-sm text-ink-900 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cm-notes"
                      className="block text-xs font-semibold tracking-wider text-forest-900 uppercase"
                    >
                      Formulation &amp; Label Notes
                    </label>
                    <textarea
                      id="cm-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="List formulations (e.g. Yograj Guggul, Rasraj Ras), label artwork readiness, or sample request..."
                      className="mt-1.5 w-full rounded-xl border border-forest-800/20 bg-ivory-50 px-4 py-3 text-sm text-ink-900 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                    />
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-forest-800 px-6 py-3 text-sm font-semibold tracking-wider text-ivory-50 uppercase transition-colors hover:bg-forest-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Prepare Contract Quote</span>
                    </button>
                    <a
                      href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                        "Contract Manufacturing Enquiry — Ayurco Pharma"
                      )}`}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-forest-800/25 bg-ivory-100 px-6 py-3 text-sm font-semibold tracking-wider text-forest-900 uppercase transition-colors hover:bg-ivory-200"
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
