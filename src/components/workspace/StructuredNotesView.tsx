"use client";

import React from "react";
import { AlertTriangle, CheckCircle2, Lightbulb, Sparkles } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getCopy } from "@/lib/copy";
import type { Lecture } from "@/lib/types";

export function StructuredNotesView({ lecture }: { lecture: Lecture }) {
  const { locale } = useApp();
  const t = getCopy(locale);

  return (
    <div className="space-y-6">
      {/* Key Takeaways banner */}
      <div className="surface-card print-clean rounded-3xl p-5 sm:p-6">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-500 dark:text-indigo-400">
          <Sparkles className="h-3.5 w-3.5" />
          <span>{t.workspace.notes.keyTakeaways}</span>
        </div>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {lecture.keyTakeaways.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5 text-xs sm:text-[13px] leading-relaxed text-[var(--fg-primary)]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <span>{item[locale]}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Note Sections */}
      <div className="space-y-5">
        {lecture.notes.map((section) => {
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
              className="surface-card print-clean rounded-3xl p-5 sm:p-7"
            >
              <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--fg-primary)]">
                {section.title[locale]}
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[var(--fg-secondary)]">
                {section.body[locale]}
              </p>

              {section.formula && (
                <div
                  dir="ltr"
                  className="mt-4 overflow-x-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-3 font-mono text-xs sm:text-sm font-medium text-indigo-600 dark:text-indigo-300"
                >
                  {section.formula}
                </div>
              )}

              {callout && (
                <div
                  className={`mt-5 rounded-2xl border ${calloutStyles.border} ${calloutStyles.bg} p-4`}
                >
                  <div className={`flex items-center gap-2 text-xs font-semibold ${calloutStyles.text}`}>
                    <calloutStyles.Icon className="h-4 w-4 shrink-0" />
                    <span>{callout.title[locale]}</span>
                  </div>
                  <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[var(--fg-primary)]">
                    {callout.text[locale]}
                  </p>
                </div>
              )}

              <ul className="mt-5 space-y-2.5">
                {section.bullets.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--fg-secondary)]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                    <span className="leading-relaxed">{bullet[locale]}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </div>
  );
}
