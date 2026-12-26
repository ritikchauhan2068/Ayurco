"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { buildWhatsAppUrl } from "@/data/company";
import { useCatalog } from "@/components/CatalogProvider";
import { type AssistantReply, generateGroundedReply } from "@/lib/assistant";

interface ChatMessage {
  id: string;
  sender: "assistant" | "user";
  text: string;
  replyMeta?: AssistantReply;
}

const QUICK_PROMPTS = [
  "View Products",
  "About Us",
  "Get Consultation",
  "Tell me about Abhrak Bhasma",
  "Gold (Swarna) Range",
  "Bulk & Pricing",
];

export function AyurcoAssistantPanel({ onClose }: { onClose: () => void }) {
  const catalog = useCatalog();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "assistant",
      text: "Namaste! Welcome to Ayurco Pharma AI. Tap a quick option below or ask about any of our 350+ classical formulations (such as Abhrak Bhasma, Swarna Bhasma, or Rasraj Ras).",
      replyMeta: {
        title: "Ayurco Pharma · Official Assistant",
        text: "",
        highlights: [
          "350+ Classical Shastrokt Formulations",
          "11 Main Categories · 30+ Years Legacy (Est. 1995)",
          "Product-specific MOQs & 100-Bottle Packaging",
        ],
        followUpChips: [
          "View Products",
          "About Us",
          "Get Consultation",
          "Tell me about Rasraj Ras",
        ],
        pageLink: { label: "Browse All 350+ Products", href: "/products" },
        whatsappLabel: "WhatsApp Enquiry",
        whatsappUrl: buildWhatsAppUrl({ topic: "general" }),
      },
    },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const submitQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: trimmed,
    };

    const reply = generateGroundedReply(trimmed, catalog);
    const botMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      sender: "assistant",
      text: reply.text,
      replyMeta: reply,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    submitQuery(input);
  };

  return (
    <div
      role="dialog"
      aria-label="Ayurco Pharma AI Assistant"
      className="flex h-[min(580px,80vh)] w-[min(400px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-gold-500/45 bg-ivory-50 text-ink-900 shadow-2xl"
    >
      {/* Premium Branded Header */}
      <div className="flex items-center justify-between border-b border-gold-400/25 bg-forest-950 px-4 py-3.5 text-ivory-50">
        <div className="flex items-center gap-3">
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-gold-400/70 bg-ivory-50 p-0.5">
            <Image
              src="/images/brand/logo.webp"
              alt="Ayurco Pharma"
              fill
              sizes="36px"
              className="rounded-full object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className="font-serif text-base font-semibold leading-none text-ivory-50">
                Ayurco Pharma AI
              </p>
              <span className="inline-flex items-center gap-1 rounded-full bg-gold-500/20 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-gold-300">
                <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                Live
              </span>
            </div>
            <p className="mt-1 text-[11px] text-ivory-200/75">
              Catalogue, Heritage &amp; Enquiry Assistant
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Ayurco Pharma AI"
          className="rounded-full p-1.5 text-ivory-200/80 transition-colors hover:bg-forest-800 hover:text-ivory-50"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-3.5 overflow-y-auto bg-ivory-linen p-4 text-sm">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${
              msg.sender === "user" ? "items-end" : "items-start"
            }`}
          >
            <div
              className={`max-w-[92%] rounded-2xl px-4 py-3 leading-relaxed ${
                msg.sender === "user"
                  ? "bg-forest-800 text-ivory-50 shadow-sm"
                  : "border border-forest-800/12 bg-white text-ink-900 shadow-sm"
              }`}
            >
              {msg.replyMeta?.title && (
                <p className="mb-1 font-serif text-sm font-semibold text-forest-900">
                  {msg.replyMeta.title}
                </p>
              )}

              <p className="text-[13px]">{msg.text}</p>

              {/* Verified Bullet Highlights */}
              {msg.replyMeta?.highlights &&
                msg.replyMeta.highlights.length > 0 && (
                  <ul className="mt-2.5 space-y-1 rounded-xl bg-ivory-50 p-2.5 text-xs text-ink-700 border border-forest-800/8">
                    {msg.replyMeta.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-1.5">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-botanical-600"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

              {/* Grounded Product Cards with Thumbnails */}
              {msg.replyMeta?.matchedProducts &&
                msg.replyMeta.matchedProducts.length > 0 && (
                  <div className="mt-3 space-y-2 border-t border-forest-800/10 pt-2.5">
                    {msg.replyMeta.matchedProducts.map((prod) => (
                      <div
                        key={prod.id}
                        className="flex items-center justify-between gap-2.5 rounded-xl border border-forest-800/10 bg-ivory-50/90 p-2 text-xs"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-forest-800/10 bg-white">
                            <Image
                              src={prod.thumbnail}
                              alt={prod.name}
                              fill
                              sizes="40px"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <button
                              type="button"
                              onClick={() => submitQuery(prod.name)}
                              className="block truncate text-left font-semibold text-forest-950 hover:text-gold-600"
                            >
                              {prod.name}
                            </button>
                            <p className="truncate text-[10px] text-ink-500">
                              {prod.subcategoryName ?? prod.categoryName}
                              {prod.packSize ? ` · ${prod.packSize}` : ""}
                            </p>
                          </div>
                        </div>
                        <a
                          href={buildWhatsAppUrl({
                            topic: "product",
                            productName: prod.name,
                            categoryName:
                              prod.subcategoryName ?? prod.categoryName,
                          })}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 rounded-full bg-forest-800 px-2.5 py-1.5 text-[10px] font-semibold uppercase text-ivory-50 hover:bg-forest-700"
                        >
                          WhatsApp
                        </a>
                      </div>
                    ))}
                  </div>
                )}

              {/* Clickable Follow-Up Chips */}
              {msg.replyMeta?.followUpChips &&
                msg.replyMeta.followUpChips.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {msg.replyMeta.followUpChips.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => submitQuery(chip)}
                        className="rounded-full border border-gold-500/35 bg-ivory-100/80 px-2.5 py-1 text-[10px] font-semibold text-forest-900 hover:bg-gold-400/25"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                )}

              {/* Action Buttons */}
              {(msg.replyMeta?.whatsappUrl || msg.replyMeta?.pageLink) && (
                <div className="mt-3 flex flex-wrap gap-1.5 border-t border-forest-800/8 pt-2.5">
                  {msg.replyMeta.whatsappUrl && (
                    <a
                      href={msg.replyMeta.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-forest-800 px-3 py-1.5 text-[11px] font-semibold text-ivory-50 hover:bg-forest-700"
                    >
                      <MessageCircle
                        className="h-3 w-3 text-gold-300"
                        aria-hidden="true"
                      />
                      <span>
                        {msg.replyMeta.whatsappLabel ?? "Enquire on WhatsApp"}
                      </span>
                    </a>
                  )}
                  {msg.replyMeta.pageLink && (
                    <Link
                      href={msg.replyMeta.pageLink.href}
                      onClick={onClose}
                      className="inline-flex items-center gap-1 rounded-full border border-forest-800/20 bg-ivory-100 px-3 py-1.5 text-[11px] font-semibold text-forest-900 hover:bg-ivory-200"
                    >
                      <span>{msg.replyMeta.pageLink.label}</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Quick Prompts */}
      <div className="flex gap-1.5 overflow-x-auto border-t border-forest-800/10 bg-ivory-100/80 px-3 py-2">
        {QUICK_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => submitQuery(prompt)}
            className="shrink-0 rounded-full border border-forest-800/15 bg-white px-3 py-1 text-[11px] font-semibold text-forest-900 transition-colors hover:bg-forest-800 hover:text-ivory-50"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input */}
      <form
        onSubmit={handleFormSubmit}
        className="flex items-center gap-2 border-t border-forest-800/10 bg-white p-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about any product, category, or enquiry..."
          aria-label="Ask Ayurco Pharma AI"
          className="flex-1 rounded-full border border-forest-800/20 bg-ivory-50 px-3.5 py-2 text-xs text-ink-900 focus:border-forest-800 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Send message"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest-800 text-ivory-50 transition-colors hover:bg-forest-700"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
