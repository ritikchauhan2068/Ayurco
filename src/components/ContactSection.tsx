"use client";

import {
  CheckCircle2,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { type FormEvent, useState } from "react";
import { COMPANY_INFO, buildWhatsAppUrl } from "@/data/company";

const ENQUIRY_TOPICS = [
  "Bulk Order (5 kg – 50 kg)",
  "Commercial Wholesale (100 kg – Ton+)",
  "Contract / Private Label Manufacturing",
  "Distributorship & Institutional Supply",
  "Wholesale Rate Card & Catalogue",
  "Product Specification & COA",
];

export function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(ENQUIRY_TOPICS[0]);
  const [quantityKg, setQuantityKg] = useState("25");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState<
    string | null
  >(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();
    const qtyNum = Number(quantityKg);

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setErrorMsg("Name, Email, and Message are required fields.");
      return;
    }

    if (!Number.isFinite(qtyNum) || qtyNum < 5) {
      setErrorMsg("Minimum B2B bulk quantity is 5 kg (no maximum limit).");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      setErrorMsg("Please provide a valid email address.");
      return;
    }

    setSubmitting(true);
    const formattedWhatsApp = [
      "Namaste Ayurco Pharma! (B2B Bulk Enquiry)",
      `Enquiry Type: ${topic}`,
      `Estimated Quantity: ${qtyNum} kg (MOQ 5 kg+, No Limit)`,
      `Name / Company: ${cleanName}`,
      cleanPhone ? `Phone: ${cleanPhone}` : null,
      `Email: ${cleanEmail}`,
      cleanSubject ? `Product / Subject: ${cleanSubject}` : null,
      `Message: ${cleanMessage}`,
    ]
      .filter(Boolean)
      .join("\n");

    setSubmittedWhatsAppUrl(
      buildWhatsAppUrl({
        customMessage: formattedWhatsApp,
      })
    );
    setSubmitting(false);
  };

  const directWhatsAppPreview = buildWhatsAppUrl({
    customMessage: [
      "Namaste Ayurco Pharma! (B2B Bulk Enquiry)",
      `Enquiry Type: ${topic}`,
      quantityKg ? `Estimated Quantity: ${quantityKg} kg` : null,
      name ? `Name / Company: ${name}` : null,
      phone ? `Phone: ${phone}` : null,
      email ? `Email: ${email}` : null,
      subject ? `Product / Subject: ${subject}` : null,
      message ? `Message: ${message}` : null,
    ]
      .filter(Boolean)
      .join("\n"),
  });

  const mapsEmbedSrc = `https://maps.google.com/maps?q=${COMPANY_INFO.coordinates.lat},${COMPANY_INFO.coordinates.lng}&z=15&output=embed`;
  const mapsExternalUrl = `https://www.google.com/maps/search/?api=1&query=${COMPANY_INFO.coordinates.lat},${COMPANY_INFO.coordinates.lng}`;

  return (
    <>
      {/* Hero */}
      <section className="bg-forest-950 pt-32 pb-16 text-ivory-50 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-4">
            <span className="inline-block rounded-full border border-gold-400/35 bg-forest-900/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
              B2B Trade &amp; Bulk Supply Desk · MOQ 5 kg+
            </span>
            <h1 className="font-serif text-4xl font-semibold text-ivory-50 sm:text-5xl">
              Connect With Our B2B Wholesale Desk
            </h1>
            <p className="text-sm leading-relaxed text-ivory-200/85 sm:text-base">
              Request wholesale rate sheets, 5 kg+ trial bulk orders, multi-ton
              commercial manufacturing, or institutional hospital supply directly
              from our Hathras facility.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="bg-ivory-linen py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left: Verified Contact Cards */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-forest-800/12 bg-white p-6 shadow-sm sm:p-8 space-y-6">
              <h2 className="font-serif text-2xl font-semibold text-forest-950">
                Verified Contact Details
              </h2>

              <div className="space-y-5 text-sm">
                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-800/10 text-forest-800">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-forest-950">
                      Registered Address
                    </p>
                    <p className="mt-1 leading-relaxed text-ink-700">
                      {COMPANY_INFO.address}
                    </p>
                    <a
                      href={mapsExternalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-forest-800 underline decoration-gold-500/60 underline-offset-4 hover:text-gold-600"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Phones */}
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-800/10 text-forest-800">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-forest-950">
                      Phone &amp; Business Lines
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-2">
                      {COMPANY_INFO.phones.map((num) => (
                        <a
                          key={num}
                          href={`tel:${num.replace(/[^0-9+]/g, "")}`}
                          className="rounded-lg border border-forest-800/15 bg-ivory-50 px-2.5 py-1 text-xs font-semibold text-forest-900 transition-colors hover:border-gold-500 hover:bg-ivory-100"
                        >
                          {num}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-800/10 text-forest-800">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-forest-950">Email</p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="mt-1 inline-block font-medium text-forest-800 underline decoration-gold-500/50 underline-offset-4 hover:text-gold-600"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                {/* WhatsApp & Social */}
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-800/10 text-forest-800">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <p className="font-semibold text-forest-950">
                      Official WhatsApp Desk
                    </p>
                    <p className="text-xs text-ink-500">
                      Primary WhatsApp: {COMPANY_INFO.primaryPhone}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-0.5">
                      <a
                        href={buildWhatsAppUrl({ topic: "general" })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-forest-800 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ivory-50 hover:bg-forest-700"
                      >
                        <MessageCircle
                          className="h-3.5 w-3.5 text-gold-300"
                          aria-hidden="true"
                        />
                        <span>Chat on WhatsApp</span>
                      </a>
                      <a
                        href={COMPANY_INFO.social.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-forest-800/20 px-3.5 py-2 text-xs font-semibold text-forest-900 hover:bg-ivory-100"
                      >
                        <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{COMPANY_INFO.social.instagramHandle}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Enquiry Quick Links */}
            <div className="rounded-3xl border border-gold-400/35 bg-forest-900 p-6 text-ivory-50 shadow-sm">
              <h3 className="font-serif text-xl font-semibold text-gold-300">
                Quick WhatsApp Business Desks
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ivory-200/80">
                Start an instant pre-filled enquiry based on what you need:
              </p>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href={buildWhatsAppUrl({ topic: "bulk" })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-gold-400/30 bg-forest-950/60 px-3.5 py-2.5 text-xs font-semibold text-ivory-50 transition-colors hover:border-gold-300"
                >
                  Bulk &amp; Wholesale Orders →
                </a>
                <a
                  href={buildWhatsAppUrl({ topic: "distributorship" })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-gold-400/30 bg-forest-950/60 px-3.5 py-2.5 text-xs font-semibold text-ivory-50 transition-colors hover:border-gold-300"
                >
                  Distributorship Enquiry →
                </a>
                <a
                  href={buildWhatsAppUrl({ topic: "pricing" })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-gold-400/30 bg-forest-950/60 px-3.5 py-2.5 text-xs font-semibold text-ivory-50 transition-colors hover:border-gold-300"
                >
                  Catalogue &amp; Pricing →
                </a>
                <a
                  href={COMPANY_INFO.social.whatsappChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-gold-400/30 bg-forest-950/60 px-3.5 py-2.5 text-xs font-semibold text-ivory-50 transition-colors hover:border-gold-300"
                >
                  Follow WhatsApp Channel →
                </a>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-forest-800/12 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-forest-950 sm:text-3xl">
                Send an Enquiry
              </h2>
              <p className="mt-2 text-sm text-ink-500">
                Fill in your enquiry details below. Submitting prepares a
                structured WhatsApp handoff to our Hathras desk for prompt
                assistance.
              </p>

              {submittedWhatsAppUrl ? (
                <div className="mt-6 rounded-2xl border border-botanical-500/30 bg-ivory-100/80 p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-forest-800"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-forest-950">
                        Enquiry Ready for WhatsApp Delivery
                      </h3>
                      <p className="mt-1 text-sm text-ink-700">
                        Your enquiry details have been validated. Tap below to
                        send your message directly to Ayurco Pharma on WhatsApp (
                        {COMPANY_INFO.primaryPhone}). Note: no order or payment
                        is finalized until confirmed directly with our team.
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
                      <span>Send via WhatsApp Now</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedWhatsAppUrl(null)}
                      className="inline-flex min-h-[46px] items-center rounded-full border border-forest-800/20 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-forest-900 hover:bg-white"
                    >
                      Edit Enquiry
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
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-forest-900"
                      >
                        Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-xl border border-forest-800/20 bg-ivory-50 px-4 py-3 text-sm text-ink-900 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-forest-900"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 ..."
                        className="mt-1.5 w-full rounded-xl border border-forest-800/20 bg-ivory-50 px-4 py-3 text-sm text-ink-900 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-forest-900"
                      >
                        Email <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl border border-forest-800/20 bg-ivory-50 px-4 py-3 text-sm text-ink-900 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-semibold uppercase tracking-wider text-forest-900"
                      >
                        Enquiry Type
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-forest-800/20 bg-ivory-50 px-4 py-3 text-sm text-ink-900 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                      >
                        {ENQUIRY_TOPICS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-qty"
                        className="block text-xs font-semibold uppercase tracking-wider text-forest-900"
                      >
                        Estimated Quantity (kg · Min 5 kg, No Limit){" "}
                        <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-qty"
                        type="number"
                        min={5}
                        step="1"
                        required
                        value={quantityKg}
                        onChange={(e) => setQuantityKg(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-forest-800/20 bg-ivory-50 px-4 py-3 text-sm font-semibold text-ink-900 tabular-nums focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-semibold uppercase tracking-wider text-forest-900"
                      >
                        Formulation / Product Name
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="e.g. Triphala Churna, Rasraj Ras"
                        className="mt-1.5 w-full rounded-xl border border-forest-800/20 bg-ivory-50 px-4 py-3 text-sm text-ink-900 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-forest-900"
                    >
                      Message <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your product requirements, quantity, or business enquiry..."
                      className="mt-1.5 w-full rounded-xl border border-forest-800/20 bg-ivory-50 px-4 py-3 text-sm text-ink-900 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                    />
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-forest-800 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-ivory-50 transition-colors hover:bg-forest-700 disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {submitting ? "Preparing Enquiry..." : "Submit Enquiry"}
                      </span>
                    </button>
                    <a
                      href={directWhatsAppPreview}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-forest-800/25 bg-ivory-100 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-forest-900 transition-colors hover:bg-ivory-200"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Open in WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Google Maps Integration */}
        <div className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-forest-800/12 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-2 border-b border-forest-800/10 px-6 py-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-serif text-xl font-semibold text-forest-950">
                  Ayurco Pharma Location — Hathras, Uttar Pradesh
                </h2>
                <p className="text-xs text-ink-500">
                  {COMPANY_INFO.address} · Coordinates:{" "}
                  {COMPANY_INFO.coordinates.dms}
                </p>
              </div>
              <a
                href={mapsExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest-800 hover:text-gold-600"
              >
                <span>Directions on Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="aspect-[16/9] max-h-[420px] w-full bg-ivory-100">
              <iframe
                title="Ayurco Pharma Location"
                src={mapsEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
