"use client";

import dynamic from "next/dynamic";
import { MessageCircle, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";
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
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const isAnyOpen = menuOpen || chatOpen;

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleToggle = () => {
    if (chatOpen) {
      setChatOpen(false);
      setMenuOpen(false);
      return;
    }
    setMenuOpen((prev) => !prev);
  };

  const handleOpenChat = () => {
    setMenuOpen(false);
    setChatOpen(true);
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      {chatOpen && (
        <LazyAssistantPanel onClose={() => setChatOpen(false)} />
      )}

      {menuOpen && !chatOpen && (
        <div
          role="menu"
          aria-label="Quick help options"
          className="flex flex-col items-end gap-2"
        >
          <button
            type="button"
            role="menuitem"
            onClick={handleOpenChat}
            className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-gold-400/60 bg-forest-950 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory-50 shadow-xl transition-transform hover:-translate-y-0.5 hover:bg-forest-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
          >
            <Sparkles className="h-4 w-4 text-gold-300" aria-hidden="true" />
            <span>Ayurco AI</span>
          </button>

          <a
            href={buildWhatsAppUrl({ topic: "general" })}
            target="_blank"
            rel="noopener noreferrer"
            role="menuitem"
            onClick={() => setMenuOpen(false)}
            aria-label="WhatsApp Enquiry (+91 8433494225)"
            className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-gold-500 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-forest-950 shadow-xl transition-transform hover:-translate-y-0.5 hover:bg-gold-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-800"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      )}

      {/* Single combined floating action button */}
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={isAnyOpen}
        aria-label={
          isAnyOpen
            ? "Close quick help menu"
            : "Open Ayurco AI & WhatsApp options"
        }
        className="inline-flex h-13 w-13 items-center justify-center rounded-full border border-gold-400/70 bg-forest-950 text-gold-300 shadow-xl transition-all hover:-translate-y-0.5 hover:bg-forest-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 sm:h-14 sm:w-14"
      >
        {isAnyOpen ? (
          <X className="h-5 w-5 text-ivory-50" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
