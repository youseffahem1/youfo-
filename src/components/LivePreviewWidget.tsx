"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpenText,
  Briefcase,
  Headphones,
  Network,
  Sparkles,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getCopy } from "@/lib/copy";
import { LEARNING_STYLES, LIVE_PREVIEW_SNIPPET, STYLE_ORDER } from "@/lib/data";
import { EASE_OUT_EXPO, SPRING_SNAPPY } from "@/lib/motion";
import type { LearningStyleId } from "@/lib/types";

const STYLE_ICONS: Record<LearningStyleId, React.ComponentType<{ className?: string }>> = {
  visual: Network,
  applied: Briefcase,
  story: Headphones,
  structured: BookOpenText,
};

export function LivePreviewWidget() {
  const { locale } = useApp();
  const t = getCopy(locale);
  const [selected, setSelected] = useState<LearningStyleId>("visual");

  const activeMeta = LEARNING_STYLES[selected];
  const content = LIVE_PREVIEW_SNIPPET.styles[selected];

  return (
    <div className="relative mx-auto w-full max-w-4xl">
      {/* Subtle halo behind frame */}
      <div
        className="pointer-events-none absolute -inset-x-8 -top-6 -bottom-6 -z-10 rounded-[36px] blur-3xl transition-opacity duration-500"
        style={{
          background: `radial-gradient(ellipse at 50% 30%, ${activeMeta.accentHex}28, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      <div className="surface-glass overflow-hidden rounded-3xl">
        {/* Top chrome bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)]" />
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
              {t.preview.sourceTag}
            </span>
            <span className="text-[var(--fg-muted)]">/</span>
            <span className="truncate text-xs font-medium text-[var(--fg-primary)]">
              {LIVE_PREVIEW_SNIPPET.source[locale]}
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--fg-secondary)]">
            <Sparkles className="h-3 w-3 text-indigo-400" />
            {t.preview.morphingBadge}
          </span>
        </div>

        {/* Style selector pills */}
        <div className="border-b border-[var(--border-hairline)] px-3 py-2.5 sm:px-6">
          <div
            className="flex flex-wrap items-center gap-1.5 sm:gap-2"
            role="tablist"
            aria-label={t.preview.eyebrow}
          >
            {STYLE_ORDER.map((id) => {
              const meta = LEARNING_STYLES[id];
              const Icon = STYLE_ICONS[id];
              const isActive = selected === id;
              return (
                <button
                  key={id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setSelected(id)}
                  className={`relative inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    isActive
                      ? "text-[var(--fg-primary)]"
                      : "text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="preview-style-pill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-sm"
                    />
                  )}
                  <Icon
                    className={`relative z-10 h-3.5 w-3.5 ${
                      isActive ? "text-indigo-500 dark:text-indigo-400" : ""
                    }`}
                  />
                  <span className="relative z-10">{meta.shortLabel[locale]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Morphing snippet body */}
        <div className="relative min-h-[250px] p-5 sm:p-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selected}-${locale}`}
              initial={{ opacity: 0, y: 12, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.99 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              className="grid gap-6 md:grid-cols-12 md:items-start"
            >
              {/* Left prose */}
              <div className="md:col-span-7 space-y-3.5">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: activeMeta.accentHex }}
                  />
                  <span>{LIVE_PREVIEW_SNIPPET.topic[locale]}</span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-semibold text-[var(--fg-primary)] leading-snug">
                  {content.headline[locale]}
                </h3>

                <p className="text-sm leading-relaxed text-[var(--fg-secondary)]">
                  {content.body[locale]}
                </p>

                <div className="pt-1 flex flex-wrap gap-2">
                  {content.points.map((pt, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--fg-secondary)]"
                    >
                      {pt[locale]}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right adaptive card */}
              <div className="md:col-span-5">
                <div
                  className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 sm:p-5"
                  style={{
                    boxShadow: `inset 0 1px 0 0 rgba(255,255,255,0.06)`,
                  }}
                >
                  <div className="text-[10px] font-semibold uppercase tracking-widest text-[var(--fg-muted)]">
                    {content.calloutLabel[locale]}
                  </div>
                  <div className="mt-2 font-display text-sm sm:text-base font-semibold text-[var(--fg-primary)]">
                    {content.calloutValue[locale]}
                  </div>

                  {/* Lightweight visual indicator tailored per style */}
                  <div className="mt-4 pt-4 border-t border-[var(--border-hairline)]">
                    {selected === "visual" && (
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-end gap-1.5 h-12 flex-1">
                          {[88, 66, 48, 34, 24, 18, 16].map((h, i) => (
                            <motion.span
                              key={i}
                              initial={{ scaleY: 0 }}
                              animate={{ scaleY: 1 }}
                              transition={{ delay: i * 0.04, duration: 0.35 }}
                              className="origin-bottom flex-1 rounded-t-md"
                              style={{
                                height: `${h}%`,
                                background:
                                  i === 6
                                    ? "linear-gradient(180deg, #10B981, #059669)"
                                    : "linear-gradient(180deg, #6366F1, #8B5CF655)",
                              }}
                            />
                          ))}
                        </div>
                        <span className="text-[11px] font-mono text-emerald-500">min</span>
                      </div>
                    )}

                    {selected === "applied" && (
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[var(--fg-muted)]">α = 0.01</span>
                        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-semibold text-emerald-500 tabular-nums">
                          -42% loss
                        </span>
                      </div>
                    )}

                    {selected === "story" && (
                      <div className="flex items-center gap-1.5 h-10">
                        {[35, 65, 90, 50, 75, 100, 60, 45, 80, 40, 55, 30].map((h, i) => (
                          <span
                            key={i}
                            className="flex-1 rounded-full opacity-80"
                            style={{
                              height: `${h}%`,
                              background: "linear-gradient(180deg, #F59E0B, #EC4899)",
                            }}
                          />
                        ))}
                      </div>
                    )}

                    {selected === "structured" && (
                      <div className="space-y-1.5 font-mono text-[11px] text-[var(--fg-secondary)]">
                        <div className="flex justify-between">
                          <span>01. Init θ</span>
                          <span className="text-indigo-400">Xavier</span>
                        </div>
                        <div className="flex justify-between">
                          <span>02. Compute g</span>
                          <span className="text-indigo-400">∇L(θ)</span>
                        </div>
                        <div className="flex justify-between">
                          <span>03. Step</span>
                          <span className="text-indigo-400">θ − α·g</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
