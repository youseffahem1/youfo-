"use client";

import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Crown,
  Flame,
  Lightbulb,
  Shuffle,
  Sparkles,
  X,
  XCircle,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { LAMMA_CATEGORIES, LAMMA_QUESTIONS } from "@/lib/lammaBank";
import { checkSmartAnswer, isSaraName, type MatchResult } from "@/lib/fuzzy";
import { pickGender } from "@/lib/gender";
import { SPRING_LAYOUT } from "@/lib/motion";

interface LammaChallengeModalProps {
  open: boolean;
  onClose: () => void;
}

export function LammaChallengeModal({ open, onClose }: LammaChallengeModalProps) {
  const { studentName, studentGender } = useApp();
  const isSara = isSaraName(studentName);

  const [mounted, setMounted] = useState(false);
  const [category, setCategory] = useState("الكل");
  const [seed, setSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState("");
  const [result, setResult] = useState<MatchResult | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const pool = useMemo(() => {
    const filtered =
      category === "الكل"
        ? LAMMA_QUESTIONS
        : LAMMA_QUESTIONS.filter((q) => q.category === category);
    const seeded = (n: number) => {
      const x = Math.sin(n + 1 + seed * 53.3) * 10000;
      return x - Math.floor(x);
    };
    return [...filtered]
      .map((q, i) => ({ q, rank: seeded(i * 19 + 7) }))
      .sort((a, b) => a.rank - b.rank)
      .map((e) => e.q);
  }, [category, seed]);

  const current = pool[index % Math.max(1, pool.length)];

  const resetForNext = (nextIdx: number) => {
    setIndex(nextIdx);
    setInput("");
    setResult(null);
    setShowHint(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!current || result || !input.trim()) return;
    const status = checkSmartAnswer(input, current.answer, current.aliases);
    setResult(status);
    if (status === "exact" || status === "close") {
      setScore((s) => s + (status === "exact" ? 2 : 1));
      setStreak((st) => st + 1);
    } else {
      setStreak(0);
    }
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="no-print fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-3 sm:p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="تحدي لمّة يوفو"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={SPRING_LAYOUT}
            className="surface-card flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] px-4 py-3.5 sm:px-6 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl accent-gradient text-white shadow-md">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="truncate font-display text-sm sm:text-base font-bold text-[var(--fg-primary)]">
                    تحدي لمّة يوفو — {LAMMA_QUESTIONS.length} سؤال!
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-[var(--fg-muted)]">
                    <span className="font-mono font-semibold text-indigo-500 tabular-nums">
                      النقاط: {score}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono font-semibold text-amber-500 tabular-nums">
                      <Flame className="h-3 w-3" /> {streak}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)]"
                aria-label="إغلاق"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 space-y-5">
              <div className="flex gap-1.5 overflow-x-auto overscroll-contain pb-1">
                {LAMMA_CATEGORIES.map((cat) => {
                  const active = category === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setCategory(cat);
                        resetForNext(0);
                      }}
                      className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        active
                          ? "border-indigo-500 bg-indigo-500/15 text-indigo-600 dark:text-indigo-300"
                          : "border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--fg-secondary)]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {isSara && (
                <div className="flex items-center gap-2.5 rounded-2xl border border-amber-500/35 bg-amber-500/10 px-4 py-2.5 text-xs font-semibold text-amber-600 dark:text-amber-300">
                  <Crown className="h-4 w-4 shrink-0" />
                  <span>
                    يا حظ المسابقة فيكِ يا سارة — الذكاء والذوق كله عندك، ورّيهم الإجابات الصح! ✨
                  </span>
                </div>
              )}

              {current && (
                <div className="rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-5 sm:p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-indigo-500/12 px-2.5 py-0.5 font-semibold text-indigo-600 dark:text-indigo-300">
                        {current.category}
                      </span>
                      <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-medium text-[var(--fg-secondary)]">
                        {current.difficulty}
                      </span>
                    </div>
                    <span className="font-mono text-[var(--fg-muted)] tabular-nums">
                      {(index % pool.length) + 1} / {pool.length}
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-2xl font-bold leading-relaxed text-[var(--fg-primary)]">
                    {current.question}
                  </h3>

                  <form onSubmit={handleSubmit} className="space-y-3">
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      disabled={result !== null}
                      placeholder="اكتب إجابتك هنا (يوفو يعرف حتى لو قريبة!)..."
                      className="h-12 w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:border-indigo-500 focus:outline-none disabled:opacity-70"
                      autoFocus
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setShowHint(true)}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-xs font-semibold text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
                        >
                          <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
                          <span>تلميح</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSeed((s) => s + 1);
                            resetForNext(0);
                          }}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-xs font-semibold text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
                        >
                          <Shuffle className="h-3.5 w-3.5" />
                          <span>اخلط</span>
                        </button>
                      </div>

                      {result === null ? (
                        <button
                          type="submit"
                          disabled={!input.trim()}
                          className="inline-flex min-h-[42px] items-center justify-center rounded-xl accent-gradient px-6 text-xs sm:text-sm font-semibold text-white shadow-md disabled:opacity-45"
                        >
                          تأكد من إجابتي
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => resetForNext((index + 1) % pool.length)}
                          className="inline-flex min-h-[42px] items-center justify-center rounded-xl accent-gradient px-6 text-xs sm:text-sm font-semibold text-white shadow-md"
                        >
                          السؤال اللي بعده ←
                        </button>
                      )}
                    </div>
                  </form>

                  {showHint && !result && (
                    <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs font-medium text-amber-700 dark:text-amber-300">
                      💡 تلميح: {current.hint}
                    </div>
                  )}

                  {result && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`rounded-2xl border p-4 space-y-1.5 ${
                        result === "exact"
                          ? "border-emerald-500/35 bg-emerald-500/12"
                          : result === "close"
                            ? "border-amber-500/35 bg-amber-500/12"
                            : "border-rose-500/35 bg-rose-500/12"
                      }`}
                    >
                      <div className="flex items-center gap-2 text-sm font-bold text-[var(--fg-primary)]">
                        {result === "exact" && (
                          <>
                            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                            <span>
                              {isSara
                                ? "يا ملكة! إجابة بالملي بدون غلطة يا سارة 👑"
                                : pickGender(
                                    studentGender,
                                    "كفو عليك يا بطل! إجابة بالملي 🔥",
                                    "كفو عليكِ يا بطلة! إجابة بالملي 🔥"
                                  )}
                            </span>
                          </>
                        )}
                        {result === "close" && (
                          <>
                            <Sparkles className="h-5 w-5 text-amber-500" />
                            <span>
                              {isSara
                                ? "ذكية يا سارة! إجابتك قريبة جداً وحسبناها لكِ صح! 👏"
                                : pickGender(
                                    studentGender,
                                    "قريبة جداً يا وحش! حسبناها لك صح 👏",
                                    "قريبة جداً يا مبدعة! حسبناها لكِ صح 👏"
                                  )}
                            </span>
                          </>
                        )}
                        {result === "wrong" && (
                          <>
                            <XCircle className="h-5 w-5 text-rose-500" />
                            <span>
                              {isSara
                                ? "ولا يهمكِ يا سارة، حتى الأذكياء يحتاجون محاولة! ✨"
                                : "بسيطة، تعوّضها باللي بعدها!"}
                            </span>
                          </>
                        )}
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-[var(--fg-primary)]">
                        الإجابة الصح: {current.answer}
                      </div>
                      <p className="text-xs text-[var(--fg-secondary)]">
                        {current.funFact}
                      </p>
                    </motion.div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
