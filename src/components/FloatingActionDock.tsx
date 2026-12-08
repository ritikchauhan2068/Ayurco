"use client";

import dynamic from "next/dynamic";
import { MessageCircle, Sparkles } from "lucide-react";
import { useState } from "react";
import { buildWhatsAppUrl } from "@/data/company";

// Lazy-load the assistant bundle only when the user opens the chat
const LazyAssistantPanel = dynamic(
  () =>
    import("@/components/AyurcoAssistantPanel").then(
      (mod) => mod.AyurcoAssistantPanel
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-80 items-center justify-center rounded-3xl border border-gold-500/35 bg-ivory-50 text-xs font-medium text-forest-900 shadow-2xl">
        Opening Ayurco Pharma AI...
      </div>
    ),
  }
);

export function FloatingActionDock() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {chatOpen && (
        <LazyAssistantPanel onClose={() => setChatOpen(false)} />
      )}

      {/* Cohesive non-overlapping action dock */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          aria-expanded={chatOpen}
          aria-label={
            chatOpen ? "Close Ayurco Pharma AI" : "Open Ayurco Pharma AI"
          }
          className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-gold-400/60 bg-forest-950 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory-50 shadow-xl transition-transform hover:-translate-y-0.5 hover:bg-forest-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold-400" />
          </span>
          <Sparkles className="h-4 w-4 text-gold-300" aria-hidden="true" />
          <span>Ayurco AI</span>
        </button>

        <a
          href={buildWhatsAppUrl({ topic: "general" })}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Enquiry (+91 8433494225)"
          className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-gold-500 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-forest-950 shadow-xl transition-transform hover:-translate-y-0.5 hover:bg-gold-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-800"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
