"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ChevronDown, ShieldAlert, Wrench } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getCopy } from "@/lib/copy";
import { EASE_OUT_EXPO } from "@/lib/motion";
import type { Lecture } from "@/lib/types";

export function AppliedScenariosView({ lecture }: { lecture: Lecture }) {
  const { locale } = useApp();
  const t = getCopy(locale);
  const [expandedId, setExpandedId] = useState<string>(lecture.scenarios[0]?.id ?? "");

  return (
    <div className="space-y-5">
      <div>
        <div className="text-[11px] font-semibold uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
          {t.workspace.applied.eyebrow}
        </div>
        <p className="mt-1 text-xs sm:text-sm text-[var(--fg-secondary)]">
          {t.workspace.applied.subtitle}
        </p>
      </div>

      <div className="space-y-4">
        {lecture.scenarios.map((sc) => {
          const isOpen = expandedId === sc.id;
          return (
            <div
              key={sc.id}
              className="surface-card print-clean overflow-hidden rounded-3xl"
            >
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? "" : sc.id)}
                className="flex w-full flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 text-start"
              >
                <div className="min-w-0 flex-1">
                  <span className="inline-flex rounded-full border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-500 dark:text-indigo-400">
                    {sc.badge[locale]}
                  </span>
                  <h3 className="mt-2 font-display text-base sm:text-lg font-bold text-[var(--fg-primary)]">
                    {sc.title[locale]}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[var(--fg-secondary)]">
                    {sc.context[locale]}
                  </p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                  <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-2 text-end">
                    <div className="text-[10px] text-[var(--fg-muted)]">
                      {sc.metric.label[locale]}
                    </div>
                    <div className="font-display text-base font-bold text-emerald-500 tabular-nums">
                      {sc.metric.value}
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 text-[var(--fg-muted)] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                    className="overflow-hidden border-t border-[var(--border-hairline)]"
                  >
                    <div className="grid gap-4 p-5 sm:p-6 md:grid-cols-2">
                      <div className="rounded-2xl border border-amber-500/25 bg-amber-500/6 p-4">
                        <div className="flex items-center gap-2 text-xs font-semibold text-amber-600 dark:text-amber-400">
                          <ShieldAlert className="h-4 w-4" />
                          <span>{t.workspace.applied.challenge}</span>
                        </div>
                        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--fg-primary)]">
                          {sc.challenge[locale]}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/6 p-4">
                        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                          <Wrench className="h-4 w-4" />
                          <span>{t.workspace.applied.solution}</span>
                        </div>
                        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--fg-primary)]">
                          {sc.solution[locale]}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-6 sm:px-6">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                        {t.workspace.applied.breakdown}
                      </div>
                      <ol className="mt-3 space-y-2">
                        {sc.steps.map((step, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-xs sm:text-sm text-[var(--fg-primary)]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                            <span>{step[locale]}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
