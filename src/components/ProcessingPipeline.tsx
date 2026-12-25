"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Loader2, Sparkles, X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getCopy } from "@/lib/copy";
import { LEARNING_STYLES } from "@/lib/data";
import { SPRING_LAYOUT } from "@/lib/motion";

interface ProcessingPipelineProps {
  open: boolean;
  fileName: string;
  onComplete: () => void;
  onCancel: () => void;
}

export function ProcessingPipeline({
  open,
  fileName,
  onComplete,
  onCancel,
}: ProcessingPipelineProps) {
  const { locale, dna } = useApp();
  const t = getCopy(locale);
  const [step, setStep] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const styleMeta = LEARNING_STYLES[dna?.dominant ?? "visual"];

  useEffect(() => {
    if (!open) {
      setStep(0);
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKeyDown);

    const timers = [
      window.setTimeout(() => setStep(1), 900),
      window.setTimeout(() => setStep(2), 1850),
      window.setTimeout(() => setStep(3), 2850),
      window.setTimeout(() => setStep(4), 3850),
      window.setTimeout(() => onComplete(), 4400),
    ];

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [open, onComplete, onCancel]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget && step < 4) onCancel();
          }}
          className="no-print fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={t.pipeline.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={SPRING_LAYOUT}
            className="surface-glass max-h-[90dvh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-3xl p-5 sm:p-8"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0 flex-1">
                <motion.div
                  animate={{ y: [0, -5, 0], rotate: [0, 3, -3, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                  className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border-2 border-indigo-500/60 bg-[#0d0d14] shadow-[0_0_24px_rgba(99,102,241,0.45)]"
                >
                  <img
                    src="/images/mascots/noor-hero.jpg"
                    alt="Youfo"
                    className="h-full w-full object-cover"
                    draggable={false}
                  />
                </motion.div>
                <div className="min-w-0 flex-1">
                  <div className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-1 text-[11px] font-semibold text-indigo-400">
                    <Sparkles className="h-3 w-3 shrink-0" />
                    <span className="truncate">{fileName}</span>
                  </div>
                  <h3 className="mt-2 font-display text-base sm:text-xl font-bold text-[var(--fg-primary)]">
                    {step >= 4 ? t.pipeline.complete : t.pipeline.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--fg-secondary)]">
                    {t.pipeline.subtitle}{" "}
                    <span
                      className="font-semibold"
                      style={{ color: styleMeta.accentHex }}
                    >
                      {styleMeta.label[locale]}
                    </span>
                  </p>
                </div>
              </div>
              {step < 4 && (
                <button
                  type="button"
                  onClick={onCancel}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)]"
                  aria-label={t.pipeline.cancel}
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Smooth progress bar */}
            <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
              <motion.div
                className="h-full origin-left rtl:origin-right rounded-full accent-gradient"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: Math.min(1, (step + 0.2) / 4) }}
                transition={{ duration: 0.55 }}
              />
            </div>

            {/* 4-Step Pipeline List */}
            <div className="mt-6 space-y-2.5">
              {t.pipeline.steps.map((label, idx) => {
                const isDone = step > idx;
                const isActive = step === idx;
                const displayLabel =
                  idx === 2
                    ? `${label} (${styleMeta.shortLabel[locale]})`
                    : label;

                return (
                  <div
                    key={idx}
                    className={`flex items-start gap-3 rounded-2xl border p-3.5 transition-colors ${
                      isActive
                        ? "border-indigo-500/40 bg-indigo-500/10"
                        : isDone
                          ? "border-emerald-500/25 bg-emerald-500/5"
                          : "border-[var(--border-hairline)] bg-[var(--bg-subtle)] opacity-60"
                    }`}
                  >
                    <div
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                        isDone
                          ? "bg-emerald-500 text-white"
                          : isActive
                            ? "bg-indigo-500 text-white"
                            : "border border-[var(--border-strong)] text-[var(--fg-muted)]"
                      }`}
                    >
                      {isDone ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : isActive ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <span className="text-[10px] font-mono">{idx + 1}</span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs sm:text-sm font-semibold text-[var(--fg-primary)]">
                        {displayLabel}
                      </div>
                      <div className="mt-0.5 text-[11px] text-[var(--fg-secondary)]">
                        {t.pipeline.stepDetails[idx]}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {step < 4 && (
              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={onCancel}
                  className="text-xs font-medium text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
                >
                  {t.pipeline.cancel}
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
