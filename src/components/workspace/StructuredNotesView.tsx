"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronDown,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getCopy } from "@/lib/copy";
import { EASE_OUT_EXPO } from "@/lib/motion";
import type { Lecture } from "@/lib/types";

export function StructuredNotesView({ lecture }: { lecture: Lecture }) {
  const { locale, updateLectureMastery } = useApp();
  const t = getCopy(locale);

  const [collapsedIds, setCollapsedIds] = useState<Record<string, boolean>>({});
  const [understoodIds, setUnderstoodIds] = useState<string[]>([]);

  useEffect(() => {
    setCollapsedIds({});
    setUnderstoodIds([]);
  }, [lecture.id]);

  const toggleCollapse = (id: string) => {
    setCollapsedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleUnderstood = (id: string) => {
    setUnderstoodIds((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        updateLectureMastery(lecture.id, -3);
        return prev.filter((item) => item !== id);
      }
      updateLectureMastery(lecture.id, 3);
      return [...prev, id];
    });
  };

  const totalChapters = lecture.notes.length;
  const doneCount = understoodIds.length;
  const pct = totalChapters > 0 ? Math.round((doneCount / totalChapters) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Compact Chapter Progress + Key Takeaways */}
      <div className="surface-card print-clean rounded-3xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-500 dark:text-indigo-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{t.workspace.notes.keyTakeaways}</span>
          </div>

          <div className="no-print flex items-center gap-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1">
            <span className="text-[11px] font-medium text-[var(--fg-secondary)]">
              {locale === "ar" ? "فهمت" : "Understood"}
            </span>
            <span className="font-mono text-xs font-bold text-emerald-500 tabular-nums">
              {doneCount}/{totalChapters}
            </span>
            <div className="h-1.5 w-14 overflow-hidden rounded-full bg-[var(--border-hairline)]">
              <div
                className="h-full rounded-full bg-emerald-500 transition-[width] duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>

        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {lecture.keyTakeaways.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 text-xs sm:text-[13px] leading-relaxed text-[var(--fg-primary)]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <span>{item[locale]}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Scannable Collapsible Chapter Cards */}
      <div className="space-y-5">
        {lecture.notes.map((section, idx) => {
          const isCollapsed = Boolean(collapsedIds[section.id]);
          const isDone = understoodIds.includes(section.id);
          const stepLabel = String(idx + 1).padStart(2, "0");
          const callout = section.callout;

          const calloutStyles =
            callout?.kind === "warning"
              ? {
                  border: "border-amber-500/30",
                  bg: "bg-amber-500/8",
                  text: "text-amber-600 dark:text-amber-400",
                  Icon: AlertTriangle,
                }
              : callout?.kind === "takeaway"
                ? {
                    border: "border-emerald-500/30",
                    bg: "bg-emerald-500/8",
                    text: "text-emerald-600 dark:text-emerald-400",
                    Icon: CheckCircle2,
                  }
                : {
                    border: "border-indigo-500/30",
                    bg: "bg-indigo-500/8",
                    text: "text-indigo-600 dark:text-indigo-400",
                    Icon: Lightbulb,
                  };

          return (
            <article
              key={section.id}
              className={`surface-card print-clean overflow-hidden rounded-3xl transition-colors ${
                isDone ? "border-emerald-500/35" : ""
              }`}
            >
              {/* Chapter header bar */}
              <div className="flex items-start justify-between gap-3 p-5 sm:p-6">
                <button
                  type="button"
                  onClick={() => toggleCollapse(section.id)}
                  className="flex min-w-0 flex-1 items-start gap-3.5 text-start"
                  aria-expanded={!isCollapsed}
                >
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold tabular-nums border ${
                      isDone
                        ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-500"
                        : "border-indigo-500/30 bg-indigo-500/10 text-indigo-500 dark:text-indigo-400"
                    }`}
                  >
                    {isDone ? <Check className="h-4 w-4" /> : stepLabel}
                  </span>
                  <div className="min-w-0 flex-1 pt-0.5">
                    <h3 className="font-display text-base sm:text-xl font-bold text-[var(--fg-primary)] leading-snug">
                      {section.title[locale]}
                    </h3>
                    {isCollapsed && (
                      <p className="mt-1 truncate text-xs text-[var(--fg-muted)]">
                        {section.body[locale]}
                      </p>
                    )}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => toggleCollapse(section.id)}
                  className="no-print inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
                  aria-label={isCollapsed ? (locale === "ar" ? "توسيع الفصل" : "Expand chapter") : (locale === "ar" ? "طي الفصل" : "Collapse chapter")}
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isCollapsed ? "" : "rotate-180"
                    }`}
                  />
                </button>
              </div>

              <AnimatePresence initial={false}>
                {!isCollapsed && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                    className="overflow-hidden border-t border-[var(--border-hairline)]"
                  >
                    <div className="p-5 sm:p-7 space-y-5">
                      <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--fg-secondary)]">
                        {section.body[locale]}
                      </p>

                      {section.formula && (
                        <div
                          dir="ltr"
                          className="overflow-x-auto overscroll-contain rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-3 font-mono text-xs sm:text-sm font-medium text-indigo-600 dark:text-indigo-300"
                        >
                          {section.formula}
                        </div>
                      )}

                      {callout && (
                        <div
                          className={`rounded-2xl border ${calloutStyles.border} ${calloutStyles.bg} p-4`}
                        >
                          <div
                            className={`flex items-center gap-2 text-xs font-semibold ${calloutStyles.text}`}
                          >
                            <calloutStyles.Icon className="h-4 w-4 shrink-0" />
                            <span>{callout.title[locale]}</span>
                          </div>
                          <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[var(--fg-primary)]">
                            {callout.text[locale]}
                          </p>
                        </div>
                      )}

                      <ul className="space-y-2.5">
                        {section.bullets.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--fg-secondary)]"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                            <span className="leading-relaxed">{bullet[locale]}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Mark as understood button */}
                      <div className="no-print flex justify-end pt-3 border-t border-[var(--border-hairline)]">
                        <button
                          type="button"
                          onClick={() => toggleUnderstood(section.id)}
                          className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-4 text-xs font-semibold transition-colors active:scale-[0.98] ${
                            isDone
                              ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                              : "border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--fg-primary)] hover:border-emerald-500/40"
                          }`}
                        >
                          <CheckCircle2 className="h-4 w-4" />
                          <span>
                            {isDone
                              ? locale === "ar"
                                ? "تم الفهم ✅"
                                : "Understood ✅"
                              : locale === "ar"
                                ? "فهمتها ✅"
                                : "Got it ✅"}
                          </span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          );
        })}
      </div>
    </div>
  );
}
