"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, FileDown, Layers3, ScanFace, Sparkles } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getCopy } from "@/lib/copy";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { LivePreviewWidget } from "./LivePreviewWidget";

export function HeroLanding() {
  const { locale, dir, setView, dna } = useApp();
  const t = getCopy(locale);
  const DirectionalArrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  const pillarIcons = [ScanFace, Layers3, FileDown];

  return (
    <main className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24 pt-12 sm:pt-20">
      {/* Hero section */}
      <section className="mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--fg-secondary)] shadow-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" />
          <span>{t.hero.badge}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT_EXPO }}
          className="mt-6 font-display text-4xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-6xl lg:text-[64px] leading-[1.12] sm:leading-[1.08]"
        >
          <span className="block">{t.hero.titleLine1}</span>
          <span className="mt-1 block accent-gradient-text">{t.hero.titleLine2}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: EASE_OUT_EXPO }}
          className="mx-auto mt-6 max-w-2xl text-sm sm:text-base lg:text-[17px] leading-relaxed text-[var(--fg-secondary)]"
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18, ease: EASE_OUT_EXPO }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <button
            type="button"
            onClick={() => setView("onboarding")}
            className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-2xl accent-gradient px-6 text-sm font-semibold text-white shadow-[0_8px_32px_rgba(99,102,241,0.35)] hover:opacity-95 active:scale-[0.98]"
          >
            <span>{t.hero.ctaPrimary}</span>
            <DirectionalArrow className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setView("dashboard")}
            className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 text-sm font-semibold text-[var(--fg-primary)] hover:border-[var(--border-strong)] active:scale-[0.98]"
          >
            <span>{dna ? t.nav.dashboard : t.hero.ctaSecondary}</span>
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-4 text-xs text-[var(--fg-muted)]"
        >
          {t.hero.trustLine}
        </motion.p>
      </section>

      {/* Interactive live preview */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.22, ease: EASE_OUT_EXPO }}
        className="mt-14 sm:mt-20"
      >
        <div className="mb-6 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
            {t.preview.eyebrow}
          </p>
          <h2 className="mt-1.5 font-display text-xl sm:text-2xl font-semibold text-[var(--fg-primary)]">
            {t.preview.title}
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-[var(--fg-secondary)]">
            {t.preview.subtitle}
          </p>
        </div>

        <LivePreviewWidget />
      </motion.section>

      {/* Metrics strip */}
      <section className="mt-16 sm:mt-24">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {t.hero.metrics.map((metric, idx) => (
            <div
              key={idx}
              className="surface-card rounded-2xl p-5 sm:p-6 text-center"
            >
              <div className="font-display text-2xl sm:text-3xl font-bold text-[var(--fg-primary)] tabular-nums">
                {metric.value}
              </div>
              <div className="mt-1 text-xs text-[var(--fg-secondary)]">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pillars */}
      <section className="mt-20 sm:mt-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
            {t.pillars.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-[var(--fg-primary)]">
            {t.pillars.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--fg-secondary)]">
            {t.pillars.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {t.pillars.items.map((item, idx) => {
            const Icon = pillarIcons[idx];
            return (
              <div
                key={idx}
                className="surface-card group rounded-3xl p-6 sm:p-7 hover:border-[var(--border-strong)] transition-colors"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-indigo-500 dark:text-indigo-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-[var(--fg-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--fg-secondary)]">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
