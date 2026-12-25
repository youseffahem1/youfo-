"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getCopy } from "@/lib/copy";
import { LEARNING_STYLES, ONBOARDING_QUESTIONS, STYLE_ORDER } from "@/lib/data";
import { SPRING_LAYOUT } from "@/lib/motion";
import type { LearningStyleId } from "@/lib/types";

export function OnboardingQuiz() {
  const { locale, dir, setView, saveDna } = useApp();
  const t = getCopy(locale);

  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<LearningStyleId[]>([]);
  const [result, setResult] = useState<{
    dominant: LearningStyleId;
    scores: Record<LearningStyleId, number>;
  } | null>(null);

  const total = ONBOARDING_QUESTIONS.length;
  const currentQ = ONBOARDING_QUESTIONS[stepIndex];
  const BackIcon = dir === "rtl" ? ArrowRight : ArrowLeft;
  const ForwardIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  const finalize = useCallback(
    (finalAnswers: LearningStyleId[]) => {
      const counts: Record<LearningStyleId, number> = {
        visual: 0,
        applied: 0,
        story: 0,
        structured: 0,
      };
      for (const s of finalAnswers) {
        counts[s] += 1;
      }

      let dominant: LearningStyleId = "visual";
      let best = -1;
      for (const id of STYLE_ORDER) {
        if (counts[id] > best) {
          best = counts[id];
          dominant = id;
        }
      }

      const scores: Record<LearningStyleId, number> = {
        visual: Math.round(((counts.visual + 0.5) / (total + 2)) * 100),
        applied: Math.round(((counts.applied + 0.5) / (total + 2)) * 100),
        story: Math.round(((counts.story + 0.5) / (total + 2)) * 100),
        structured: Math.round(((counts.structured + 0.5) / (total + 2)) * 100),
      };

      saveDna(scores, dominant);
      setResult({ dominant, scores });
    },
    [saveDna, total]
  );

  const handleSelect = useCallback(
    (style: LearningStyleId) => {
      const nextAnswers = [...answers.slice(0, stepIndex), style];
      setAnswers(nextAnswers);
      if (stepIndex + 1 >= total) {
        finalize(nextAnswers);
      } else {
        setStepIndex(stepIndex + 1);
      }
    },
    [answers, stepIndex, total, finalize]
  );

  const handleBack = useCallback(() => {
    if (stepIndex > 0) {
      setStepIndex(stepIndex - 1);
    }
  }, [stepIndex]);

  const handleRetake = () => {
    setAnswers([]);
    setResult(null);
    setStepIndex(0);
  };

  // Full keyboard navigation (1-4 select, Backspace back, Esc exit)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setView("dashboard");
        return;
      }
      if (result) {
        if (e.key === "Enter") setView("dashboard");
        return;
      }
      if (e.key === "Backspace" && stepIndex > 0) {
        e.preventDefault();
        handleBack();
        return;
      }
      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= 4 && currentQ?.options[num - 1]) {
        handleSelect(currentQ.options[num - 1].style);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [currentQ, handleBack, handleSelect, result, setView, stepIndex]);

  return (
    <div className="relative z-20 mx-auto flex min-h-[calc(100vh-88px)] max-w-4xl flex-col justify-center px-4 py-10 sm:px-6">
      {/* Top utility bar */}
      <div className="mb-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-indigo-500 dark:text-indigo-400">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <div className="text-xs font-semibold text-[var(--fg-primary)]">
              {result ? t.onboarding.revealEyebrow : t.onboarding.eyebrow}
            </div>
            {!result && (
              <div className="text-[11px] text-[var(--fg-muted)] tabular-nums">
                {stepIndex + 1} {t.onboarding.questionOf} {total}
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setView("dashboard")}
          className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--fg-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)]"
        >
          <X className="h-3.5 w-3.5" />
          <span>{t.onboarding.exit}</span>
        </button>
      </div>

      {/* Progress rail */}
      {!result && (
        <div className="mb-8 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
          <motion.div
            className="h-full origin-left rtl:origin-right rounded-full accent-gradient"
            initial={false}
            animate={{ scaleX: (stepIndex + 1) / total }}
            transition={SPRING_LAYOUT}
          />
        </div>
      )}

      {/* Main animated stage */}
      <AnimatePresence mode="wait">
        {!result ? (
          <motion.div
            key={currentQ.id}
            initial={{ opacity: 0, x: dir === "rtl" ? -24 : 24, scale: 0.985 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: dir === "rtl" ? 24 : -24, scale: 0.985 }}
            transition={SPRING_LAYOUT}
            className="surface-glass rounded-3xl p-6 sm:p-10"
          >
            <div className="text-[11px] font-semibold uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
              {currentQ.eyebrow[locale]}
            </div>
            <h2 className="mt-3 font-display text-xl sm:text-3xl font-bold leading-snug text-[var(--fg-primary)]">
              {currentQ.prompt[locale]}
            </h2>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {currentQ.options.map((opt, idx) => {
                const isSelected = answers[stepIndex] === opt.style;
                return (
                  <motion.button
                    key={opt.id}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.985 }}
                    onClick={() => handleSelect(opt.style)}
                    className={`group flex flex-col items-start rounded-2xl border p-4 sm:p-5 text-start transition-colors ${
                      isSelected
                        ? "border-indigo-500 bg-indigo-500/10"
                        : "border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] font-mono font-semibold text-[var(--fg-muted)] group-hover:text-indigo-500">
                        {idx + 1}
                      </span>
                      <span
                        className="h-2 w-2 rounded-full opacity-60 group-hover:opacity-100"
                        style={{ backgroundColor: LEARNING_STYLES[opt.style].accentHex }}
                      />
                    </div>
                    <div className="mt-3 text-sm sm:text-[15px] font-semibold text-[var(--fg-primary)] leading-snug">
                      {opt.label[locale]}
                    </div>
                    <div className="mt-1 text-xs text-[var(--fg-secondary)]">
                      {opt.hint[locale]}
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-[var(--border-hairline)]">
              <button
                type="button"
                onClick={handleBack}
                disabled={stepIndex === 0}
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] disabled:opacity-35"
              >
                <BackIcon className="h-3.5 w-3.5" />
                <span>{t.onboarding.back}</span>
              </button>

              <span className="hidden sm:block text-[11px] text-[var(--fg-muted)]">
                {t.onboarding.keyboardHint}
              </span>

              <button
                type="button"
                onClick={() => setView("dashboard")}
                className="text-xs font-medium text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
              >
                {t.onboarding.skipToDashboard}
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="dna-reveal"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={SPRING_LAYOUT}
            className="surface-glass relative overflow-hidden rounded-3xl p-6 sm:p-10"
          >
            {/* Reveal ambient glow */}
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full blur-3xl opacity-30"
              style={{ backgroundColor: LEARNING_STYLES[result.dominant].accentHex }}
              aria-hidden="true"
            />

            <div className="relative z-10 text-center max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-500">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {t.onboarding.revealEyebrow}
              </span>

              <h2 className="mt-4 font-display text-2xl sm:text-4xl font-bold text-[var(--fg-primary)]">
                {t.onboarding.revealTitle}
              </h2>
              <p className="mt-2 text-sm text-[var(--fg-secondary)]">
                {t.onboarding.revealSubtitle}
              </p>
            </div>

            <div className="relative z-10 mt-8 grid gap-5 md:grid-cols-12">
              {/* Dominant profile badge */}
              <div className="md:col-span-7 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6">
                <div className="text-[11px] font-semibold uppercase tracking-widest text-[var(--fg-muted)]">
                  {t.onboarding.dominantLabel}
                </div>
                <div
                  className="mt-2 font-display text-2xl sm:text-3xl font-bold"
                  style={{ color: LEARNING_STYLES[result.dominant].accentHex }}
                >
                  {LEARNING_STYLES[result.dominant].label[locale]}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--fg-secondary)]">
                  {LEARNING_STYLES[result.dominant].description[locale]}
                </p>

                <div className="mt-5 pt-5 border-t border-[var(--border-hairline)]">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                    {t.onboarding.strengthsLabel}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {LEARNING_STYLES[result.dominant].strengths.map((s, idx) => (
                      <span
                        key={idx}
                        className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--fg-primary)]"
                      >
                        {s[locale]}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] p-3.5">
                  <div className="text-[10px] font-semibold uppercase tracking-widest text-[var(--fg-muted)]">
                    {t.onboarding.recommendedLabel}
                  </div>
                  <div className="mt-1 text-xs sm:text-sm font-semibold text-[var(--fg-primary)]">
                    {LEARNING_STYLES[result.dominant].recommendedFormat[locale]}
                  </div>
                </div>
              </div>

              {/* Cognitive balance bars */}
              <div className="md:col-span-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-widest text-[var(--fg-muted)]">
                    {t.onboarding.distributionLabel}
                  </div>
                  <div className="mt-5 space-y-4">
                    {STYLE_ORDER.map((id) => {
                      const meta = LEARNING_STYLES[id];
                      const val = result.scores[id];
                      return (
                        <div key={id} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-[var(--fg-primary)]">
                              {meta.shortLabel[locale]}
                            </span>
                            <span className="font-mono text-[var(--fg-muted)] tabular-nums">
                              {val}%
                            </span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                            <motion.div
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: val / 100 }}
                              transition={{ duration: 0.65, delay: 0.15 }}
                              className="h-full origin-left rtl:origin-right rounded-full"
                              style={{ backgroundColor: meta.accentHex }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => setView("dashboard")}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl accent-gradient text-xs sm:text-sm font-semibold text-white shadow-[0_6px_24px_rgba(99,102,241,0.3)] hover:opacity-95"
                  >
                    <span>{t.onboarding.enterDashboard}</span>
                    <ForwardIcon className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleRetake}
                    className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--border-hairline)] text-xs font-medium text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{t.onboarding.retake}</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
