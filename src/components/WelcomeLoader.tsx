"use client";

import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export function WelcomeLoader() {
  const prefersReducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setProgress(100);
      const fastFade = window.setTimeout(() => setFadingOut(true), 250);
      const fastDone = window.setTimeout(() => setDone(true), 550);
      return () => {
        window.clearTimeout(fastFade);
        window.clearTimeout(fastDone);
      };
    }

    const durationMs = 1500;
    const start = performance.now();
    let rafId = 0;
    let fadeTimer = 0;
    let doneTimer = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / durationMs, 1);
      // Smooth ease-out curve so progress feels responsive and natural
      const eased = 1 - Math.pow(1 - ratio, 2.4);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        fadeTimer = window.setTimeout(() => {
          setFadingOut(true);
          doneTimer = window.setTimeout(() => setDone(true), 450);
        }, 180);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [prefersReducedMotion]);

  if (done) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Ayurco Pharma"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-forest-950 px-6 text-ivory-50 antialiased transition-opacity duration-500 ease-out ${
        fadingOut ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Subtle warm radial botanical glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,rgba(212,178,99,0.12),transparent_70%)]"
      />

      <div className="relative z-10 flex w-full max-w-sm flex-col items-center text-center">
        {/* Brand Logo Medallion */}
        <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-gold-400/75 bg-ivory-50 p-1 shadow-2xl sm:h-28 sm:w-28">
          <Image
            src="/images/brand/logo.webp"
            alt="Ayurco Pharma Logo"
            fill
            priority
            sizes="224px"
            className="rounded-full object-cover"
          />
        </div>

        {/* Welcome Heading */}
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.28em] text-gold-300">
          Welcome to
        </p>
        <h2 className="mt-1.5 font-serif text-3xl font-semibold tracking-wide text-ivory-50 sm:text-4xl">
          Ayurco Pharma
        </h2>
        <p className="mt-2 text-xs font-medium tracking-[0.16em] text-ivory-200/75 uppercase">
          Authentic Shastrokt Ayurveda · Since 1995
        </p>

        {/* Loading Progress Bar */}
        <div className="mt-8 w-full max-w-xs space-y-2.5">
          <div className="h-1.5 w-full overflow-hidden rounded-full border border-gold-400/25 bg-forest-900">
            <div
              className="h-full origin-left rounded-full bg-gradient-to-r from-gold-600 via-gold-300 to-gold-500 transition-transform duration-75 ease-out"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] font-medium tracking-wider text-gold-300/90">
            <span>Preparing Heritage Catalogue</span>
            <span className="tabular-nums">{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
