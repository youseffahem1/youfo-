"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  GraduationCap,
  Layers,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { useSystem } from "@/context/SystemContext";
import { getDict } from "@/lib/i18n";

export function LandingView() {
  const { locale, dir, navigate, loginDemo } = useSystem();
  const t = getDict(locale);
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  const stepIcons = [GraduationCap, Layers, TrendingUp];

  return (
    <main className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20 pt-12 sm:pt-20 space-y-20">
      <section className="mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 rounded-full card-surface px-4 py-1.5 text-xs font-semibold text-[var(--accent-primary)]"
        >
          <Cpu className="h-3.5 w-3.5" />
          <span>{t.landing.badge}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className={`mt-7 font-display text-3xl sm:text-5xl font-bold text-[var(--fg-primary)] ${
            locale === "ar" ? "leading-[1.48]" : "leading-[1.18]"
          }`}
        >
          <span className="brand-text-gradient">{t.landing.title}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mx-auto mt-6 max-w-2xl text-sm sm:text-base leading-loose text-[var(--fg-secondary)]"
        >
          {t.landing.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <button
            type="button"
            onClick={() => navigate("auth")}
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl brand-gradient px-7 text-sm font-semibold text-white shadow-sm hover:opacity-95"
          >
            <span>{t.landing.ctaStart}</span>
            <Arrow className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => loginDemo("admin")}
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl card-surface px-6 text-sm font-semibold text-[var(--fg-primary)] hover:border-[var(--border-strong)]"
          >
            <ShieldCheck className="h-4 w-4 text-[var(--accent-primary)]" />
            <span>{t.landing.ctaDemoAdmin}</span>
          </button>
        </motion.div>
      </section>

      <section className="card-surface rounded-3xl p-6 sm:p-10">
        <div className="max-w-3xl">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--fg-primary)]">
            {t.landing.problemTitle}
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-loose text-[var(--fg-secondary)]">
            {t.landing.problemDesc}
          </p>
        </div>
      </section>

      <section className="space-y-6">
        <div className="text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--fg-primary)]">
            {t.landing.engineTitle}
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {t.landing.engineSteps.map((s, idx) => {
            const Icon = stepIcons[idx];
            return (
              <div key={s.step} className="card-surface rounded-2xl p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs font-bold text-[var(--fg-muted)]">
                    {s.step}
                  </span>
                </div>
                <h3 className="font-display text-base sm:text-lg font-bold text-[var(--fg-primary)]">
                  {s.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[var(--fg-secondary)]">
                  {s.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-12">
        <div className="card-surface lg:col-span-8 rounded-3xl p-6 sm:p-8">
          <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--fg-primary)]">
            {t.landing.featuresTitle}
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {t.landing.features.map((feat, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 rounded-xl subtle-surface px-3.5 py-2.5 text-xs sm:text-[13px] font-medium text-[var(--fg-primary)]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card-surface lg:col-span-4 rounded-3xl p-6 sm:p-8">
          <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--fg-primary)]">
            {t.landing.nfrTitle}
          </h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {t.landing.nfrs.map((item, idx) => (
              <span
                key={idx}
                className="rounded-xl subtle-surface px-3 py-2 text-xs font-semibold text-[var(--fg-secondary)]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
