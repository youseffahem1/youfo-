"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getCopy } from "@/lib/copy";
import { SPRING_LAYOUT } from "@/lib/motion";
import type { Lecture } from "@/lib/types";

export function ActiveRecallView({ lecture }: { lecture: Lecture }) {
  const { locale, dir, updateLectureMastery } = useApp();
  const t = getCopy(locale);

  const cards = lecture.flashcards;
  const quiz = lecture.quiz;

  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [masteredIds, setMasteredIds] = useState<string[]>([]);

  const [answers, setAnswers] = useState<Record<string, number>>({});

  // Reset local state when lecture changes
  useEffect(() => {
    setCardIdx(0);
    setFlipped(false);
    setMasteredIds([]);
    setAnswers({});
  }, [lecture.id]);

  const currentCard = cards[cardIdx] ?? cards[0];
  const PrevIcon = dir === "rtl" ? ChevronRight : ChevronLeft;
  const NextIcon = dir === "rtl" ? ChevronLeft : ChevronRight;

  const handleFlip = () => setFlipped((f) => !f);

  const handleMove = (delta: number) => {
    if (cards.length === 0) return;
    setFlipped(false);
    setCardIdx((prev) => (prev + delta + cards.length) % cards.length);
  };

  const handleToggleMastered = () => {
    if (!currentCard) return;
    if (masteredIds.includes(currentCard.id)) {
      setMasteredIds((prev) => prev.filter((id) => id !== currentCard.id));
    } else {
      setMasteredIds((prev) => [...prev, currentCard.id]);
      updateLectureMastery(lecture.id, 3);
    }
  };

  const handleAnswerQuiz = (questionId: string, optionIdx: number, correctIdx: number) => {
    if (answers[questionId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
    if (optionIdx === correctIdx) {
      updateLectureMastery(lecture.id, 4);
    }
  };

  const answeredCount = Object.keys(answers).length;
  const score = quiz.reduce(
    (sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  return (
    <div className="space-y-8">
      {/* 3D Flip Flashcards */}
      <section className="surface-card print-clean rounded-3xl p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--fg-primary)]">
              {t.workspace.recall.flashcardsTitle}
            </h3>
            <p className="mt-0.5 text-xs text-[var(--fg-secondary)]">
              {t.workspace.recall.flashcardsHint}
            </p>
          </div>
          <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1 text-xs font-medium text-[var(--fg-secondary)] tabular-nums">
            {t.workspace.recall.masteredCount}: {masteredIds.length}/{cards.length}
          </span>
        </div>

        {currentCard && (
          <div className="mt-6">
            <div
              onClick={handleFlip}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === " " || e.key === "Enter") {
                  e.preventDefault();
                  handleFlip();
                }
              }}
              className="perspective-1200 mx-auto max-w-2xl cursor-pointer select-none focus:outline-none"
            >
              <motion.div
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={SPRING_LAYOUT}
                className="preserve-3d relative min-h-[210px] sm:min-h-[230px] w-full"
              >
                {/* Front Face */}
                <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-6 sm:p-8 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-500 dark:text-indigo-400">
                      {currentCard.tag[locale]}
                    </span>
                    <span className="text-[11px] font-medium text-[var(--fg-muted)] tabular-nums">
                      {t.workspace.recall.cardLabel} {cardIdx + 1}/{cards.length}
                    </span>
                  </div>
                  <div className="my-4 text-center font-display text-lg sm:text-xl font-semibold text-[var(--fg-primary)] leading-snug">
                    {currentCard.front[locale]}
                  </div>
                  <div className="text-center text-[11px] text-[var(--fg-muted)]">
                    {t.workspace.recall.frontSide} • {t.workspace.recall.flipBtn}
                  </div>
                </div>

                {/* Back Face */}
                <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-3xl border border-indigo-500/40 bg-indigo-500/10 p-6 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-500 dark:text-indigo-300">
                      {t.workspace.recall.backSide}
                    </span>
                    <span className="text-[11px] text-[var(--fg-muted)] tabular-nums">
                      {cardIdx + 1}/{cards.length}
                    </span>
                  </div>
                  <div className="my-4 text-center text-sm sm:text-base font-medium text-[var(--fg-primary)] leading-relaxed">
                    {currentCard.back[locale]}
                  </div>
                  <div className="text-center text-[11px] text-[var(--fg-muted)]">
                    {t.workspace.recall.flipBtn}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Card Controls */}
            <div className="no-print mx-auto mt-5 flex max-w-2xl flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => handleMove(-1)}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 text-xs font-medium text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
              >
                <PrevIcon className="h-4 w-4" />
                <span>{t.workspace.recall.prevCard}</span>
              </button>

              <button
                type="button"
                onClick={handleToggleMastered}
                className={`inline-flex h-10 items-center gap-1.5 rounded-xl border px-4 text-xs font-semibold ${
                  masteredIds.includes(currentCard.id)
                    ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-500"
                    : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--fg-primary)] hover:border-emerald-500/40"
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>{t.workspace.recall.gotIt}</span>
              </button>

              <button
                type="button"
                onClick={() => handleMove(1)}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 text-xs font-medium text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
              >
                <span>{t.workspace.recall.nextCard}</span>
                <NextIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Instant-Feedback Quiz */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--fg-primary)]">
              {t.workspace.recall.quizTitle}
            </h3>
            <p className="mt-0.5 text-xs sm:text-sm text-[var(--fg-secondary)]">
              {t.workspace.recall.quizSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-semibold text-[var(--fg-primary)] tabular-nums">
              {t.workspace.recall.scoreLabel}: {score}/{quiz.length}
            </span>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => setAnswers({})}
                className="no-print inline-flex h-8 items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 text-[11px] font-medium text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
              >
                <RotateCcw className="h-3 w-3" />
                <span>{t.workspace.recall.resetQuiz}</span>
              </button>
            )}
          </div>
        </div>

        {answeredCount === quiz.length && quiz.length > 0 && (
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs sm:text-sm font-medium text-emerald-600 dark:text-emerald-400">
            {t.workspace.recall.quizComplete}
          </div>
        )}

        <div className="space-y-4">
          {quiz.map((q, qIdx) => {
            const chosen = answers[q.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;

            return (
              <div
                key={q.id}
                className="surface-card print-clean rounded-3xl p-5 sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <h4 className="font-display text-sm sm:text-base font-semibold text-[var(--fg-primary)] leading-snug">
                    <span className="text-indigo-500 me-2 tabular-nums">
                      0{qIdx + 1}.
                    </span>
                    {q.question[locale]}
                  </h4>
                  {isAnswered && (
                    <span
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        isCorrect
                          ? "bg-emerald-500/15 text-emerald-500"
                          : "bg-rose-500/15 text-rose-500"
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5" />
                      )}
                      {isCorrect
                        ? t.workspace.recall.correctBadge
                        : t.workspace.recall.incorrectBadge}
                    </span>
                  )}
                </div>

                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {q.options.map((opt, optIdx) => {
                    const isPicked = chosen === optIdx;
                    const isRight = optIdx === q.correctIndex;

                    let stateClass =
                      "border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--fg-primary)] hover:border-[var(--border-strong)]";
                    if (isAnswered) {
                      if (isRight) {
                        stateClass =
                          "border-emerald-500 bg-emerald-500/12 text-[var(--fg-primary)]";
                      } else if (isPicked && !isRight) {
                        stateClass =
                          "border-rose-500 bg-rose-500/12 text-[var(--fg-primary)]";
                      } else {
                        stateClass =
                          "border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--fg-muted)] opacity-60";
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleAnswerQuiz(q.id, optIdx, q.correctIndex)}
                        className={`flex items-center gap-3 rounded-2xl border p-3.5 text-start text-xs sm:text-sm font-medium transition-colors ${stateClass}`}
                      >
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[11px] font-mono">
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span>{opt[locale]}</span>
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div className="mt-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5 text-xs sm:text-[13px] text-[var(--fg-secondary)]">
                    <span className="font-semibold text-[var(--fg-primary)]">
                      {t.workspace.recall.explanationLabel}:{" "}
                    </span>
                    {q.explanation[locale]}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
