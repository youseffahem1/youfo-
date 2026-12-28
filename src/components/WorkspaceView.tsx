"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bot,
  CheckCircle2,
  FileDown,
  FileText,
  HelpCircle,
  Layers,
  Lightbulb,
  Lock,
  Network,
  Sparkles,
} from "lucide-react";
import { useSystem } from "@/context/SystemContext";
import { getDict } from "@/lib/i18n";
import type { LearningMode } from "@/lib/types";
import { AssistantDrawer } from "./AssistantDrawer";
import { AudioSummaryCard } from "./AudioSummaryCard";
import { ModalPortal } from "./ModalPortal";

export function WorkspaceView() {
  const {
    locale,
    dir,
    currentUser,
    activeLecture,
    activeMode,
    setActiveMode,
    recordQuizAttempt,
    navigate,
    settings,
  } = useSystem();
  const t = getDict(locale);
  const BackIcon = dir === "rtl" ? ArrowRight : ArrowLeft;

  const [assistantOpen, setAssistantOpen] = useState(false);
  const [pdfGateOpen, setPdfGateOpen] = useState(false);

  const [selectedNodeId, setSelectedNodeId] = useState<string>("");
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    setSelectedNodeId(activeLecture?.mindMap[0]?.id ?? "");
    setCardIdx(0);
    setFlipped(false);
    setQuizAnswers({});
    setQuizSubmitted(false);
  }, [activeLecture?.id]);

  if (!activeLecture) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <button
          type="button"
          onClick={() => navigate("dashboard")}
          className="rounded-xl brand-gradient px-5 py-2.5 text-sm font-semibold text-white"
        >
          {t.workspace.back}
        </button>
      </div>
    );
  }

  const canExportPdf =
    !settings.pdfProOnly ||
    currentUser?.plan === "pro" ||
    currentUser?.role === "admin";

  const handleExportPdf = () => {
    if (!canExportPdf) {
      setPdfGateOpen(true);
      return;
    }
    window.print();
  };

  const modes: { id: LearningMode; label: string; Icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "summary", label: t.workspace.modes.summary, Icon: FileText },
    { id: "detailed", label: t.workspace.modes.detailed, Icon: BookOpen },
    { id: "examples", label: t.workspace.modes.examples, Icon: Lightbulb },
    { id: "mindmap", label: t.workspace.modes.mindmap, Icon: Network },
    { id: "quiz", label: t.workspace.modes.quiz, Icon: HelpCircle },
    { id: "flashcards", label: t.workspace.modes.flashcards, Icon: Layers },
  ];

  const activeNode =
    activeLecture.mindMap.find((n) => n.id === selectedNodeId) ??
    activeLecture.mindMap[0];

  const currentCard = activeLecture.flashcards[cardIdx] ?? activeLecture.flashcards[0];

  const handleSubmitQuiz = () => {
    if (quizSubmitted) return;
    const correct = activeLecture.quiz.reduce(
      (s, q) => s + (quizAnswers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
    setQuizSubmitted(true);
    recordQuizAttempt(activeLecture.id, correct, activeLecture.quiz.length);
  };

  const quizScore = activeLecture.quiz.reduce(
    (s, q) => s + (quizAnswers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  return (
    <main className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-5">
      <div className="print-only mb-6 border-b border-slate-300 pb-4">
        <div className="text-xs text-slate-500">{t.brand} — {activeLecture.sourceType}</div>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">{activeLecture.title[locale]}</h1>
      </div>

      <section className="no-print card-surface rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-2 min-w-0">
            <button
              type="button"
              onClick={() => navigate("dashboard")}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
            >
              <BackIcon className="h-3.5 w-3.5" />
              <span>{t.workspace.back}</span>
            </button>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-[var(--fg-primary)] leading-snug">
              {activeLecture.title[locale]}
            </h1>
            <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--fg-muted)]">
              <span>{activeLecture.fileName}</span>
              <span>•</span>
              <span>{activeLecture.durationOrPages}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setAssistantOpen(true)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[var(--accent-soft)] px-4 text-xs font-semibold text-[var(--accent-primary)] hover:opacity-90"
            >
              <Bot className="h-4 w-4" />
              <span>{t.workspace.askAssistant}</span>
            </button>

            <button
              type="button"
              onClick={handleExportPdf}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl brand-gradient px-4 text-xs font-semibold text-white shadow-sm"
            >
              {canExportPdf ? <FileDown className="h-4 w-4" /> : <Lock className="h-3.5 w-3.5" />}
              <span>{t.workspace.exportPdf}</span>
              {!canExportPdf && (
                <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[9px] font-bold">
                  PRO
                </span>
              )}
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-2xl border border-teal-600/20 bg-[var(--accent-soft)] px-4 py-3 text-xs">
          <div className="flex items-start gap-2 min-w-0">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
            <p className="text-[var(--fg-primary)] leading-relaxed">
              <span className="font-bold">{t.workspace.suggestedBanner}</span>{" "}
              {activeLecture.recommendationReason[locale]
                .replace(/\(groq\)|\(gemini\)|\(openrouter\)|\(lmstudio\)|groq|gemini|openrouter|lmstudio/gi, "يوفو")}
            </p>
          </div>
          {activeMode !== activeLecture.recommendedMode && (
            <button
              type="button"
              onClick={() => setActiveMode(activeLecture.recommendedMode)}
              className="shrink-0 rounded-lg brand-gradient px-3 py-1.5 text-[11px] font-semibold text-white"
            >
              {t.workspace.acceptBtn}: {t.workspace.modes[activeLecture.recommendedMode]}
            </button>
          )}
        </div>

        <div className="flex gap-1.5 overflow-x-auto pb-1 overscroll-contain">
          {modes.map(({ id, label, Icon }) => {
            const active = activeMode === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveMode(id)}
                className={`inline-flex shrink-0 min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition-colors ${
                  active
                    ? "brand-gradient text-white shadow-sm"
                    : "subtle-surface text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </section>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeLecture.id}-${activeMode}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22 }}
          className="space-y-4"
        >
      {activeMode === "summary" && (
        <section className="space-y-4">
          <AudioSummaryCard lecture={activeLecture} locale={locale} />
          <div className="card-surface print-card rounded-3xl p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-lg font-bold text-[var(--fg-primary)]">
              {t.workspace.modes.summary}
            </h2>
            <div className="whitespace-pre-line text-sm sm:text-base leading-loose text-[var(--fg-secondary)]">
              {activeLecture.summaryParagraph[locale]}
            </div>
            <div>
              <div className="mb-3 text-xs font-bold text-[var(--accent-primary)]">
                {t.workspace.summaryKeyPoints}
              </div>
              <ul className="space-y-2.5">
                {activeLecture.summaryPoints.map((pt, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl subtle-surface px-4 py-3 text-xs sm:text-sm text-[var(--fg-primary)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                    <span>{pt[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {activeMode === "detailed" && (
        <section className="space-y-4">
          {activeLecture.detailedSections.map((sec) => (
            <article key={sec.id} className="card-surface print-card rounded-3xl p-6 sm:p-7 space-y-3">
              <h2 className="font-display text-lg font-bold text-[var(--fg-primary)]">
                {sec.heading[locale]}
              </h2>
              <p className="text-sm sm:text-[15px] leading-loose text-[var(--fg-secondary)]">
                {sec.body[locale]}
              </p>
              {sec.keyPoint && (
                <div className="rounded-xl bg-[var(--accent-soft)] px-4 py-3 text-xs font-semibold text-[var(--accent-primary)]">
                  {sec.keyPoint[locale]}
                </div>
              )}
            </article>
          ))}
        </section>
      )}

      {activeMode === "examples" && (
        <section className="space-y-4">
          {activeLecture.examples.map((ex) => (
            <article key={ex.id} className="card-surface print-card rounded-3xl p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[var(--fg-primary)]">
                {ex.title[locale]}
              </h2>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="rounded-2xl border border-amber-500/25 bg-amber-500/8 p-4 text-xs sm:text-sm leading-relaxed text-[var(--fg-primary)]">
                  {ex.scenario[locale]}
                </div>
                <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/8 p-4 text-xs sm:text-sm leading-relaxed text-[var(--fg-primary)]">
                  {ex.solution[locale]}
                </div>
              </div>
              <div className="rounded-xl subtle-surface px-4 py-2.5 text-xs font-semibold text-[var(--accent-primary)]">
                {ex.takeaway[locale]}
              </div>
            </article>
          ))}
        </section>
      )}

      {activeMode === "mindmap" && (
        <section className="grid gap-4 lg:grid-cols-12">
          <div className="card-surface print-card lg:col-span-8 rounded-3xl p-4 sm:p-6">
            <p className="mb-3 text-xs text-[var(--fg-muted)]">{t.workspace.mindMapHint}</p>
            <div className="space-y-2 sm:hidden">
              {activeLecture.mindMap.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-3 text-xs font-semibold ${
                    selectedNodeId === node.id
                      ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--fg-primary)]"
                      : "subtle-surface text-[var(--fg-secondary)]"
                  }`}
                >
                  <span>{node.label[locale]}</span>
                </button>
              ))}
            </div>

            <div className="hidden sm:block relative aspect-[16/9] w-full overflow-hidden rounded-2xl subtle-surface">
              <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                {activeLecture.mindMap.flatMap((n) =>
                  n.links.map((targetId) => {
                    const target = activeLecture.mindMap.find((x) => x.id === targetId);
                    if (!target) return null;
                    return (
                      <line
                        key={`${n.id}-${targetId}`}
                        x1={n.x}
                        y1={n.y}
                        x2={target.x}
                        y2={target.y}
                        stroke="var(--accent-primary)"
                        strokeOpacity="0.45"
                        strokeWidth="0.6"
                        vectorEffect="non-scaling-stroke"
                      />
                    );
                  })
                )}
              </svg>
              {activeLecture.mindMap.map((node) => {
                const isSelected = activeNode?.id === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    style={{ left: `${node.x}%`, top: `${node.y}%`, transform: "translate(-50%, -50%)" }}
                    className={`absolute rounded-xl border px-3.5 py-2 text-xs font-bold shadow-sm transition-transform ${
                      isSelected
                        ? "z-20 scale-105 border-[var(--accent-primary)] bg-[var(--bg-surface)] text-[var(--accent-primary)] ring-4 ring-teal-500/15"
                        : "z-10 border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--fg-primary)]"
                    }`}
                  >
                    {node.label[locale]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="card-surface print-card lg:col-span-4 rounded-3xl p-5 space-y-2">
            {activeNode && (
              <>
                <span className="text-[11px] font-bold text-[var(--accent-primary)]">
                  {activeNode.tier}
                </span>
                <h3 className="font-display text-lg font-bold text-[var(--fg-primary)]">
                  {activeNode.label[locale]}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--fg-secondary)]">
                  {activeNode.description[locale]}
                </p>
              </>
            )}
          </div>
        </section>
      )}

      {activeMode === "flashcards" && currentCard && (
        <section className="card-surface print-card rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between text-xs text-[var(--fg-muted)]">
            <span className="font-bold text-[var(--accent-primary)]">{currentCard.topic[locale]}</span>
            <span className="font-mono tabular-nums">
              {cardIdx + 1} / {activeLecture.flashcards.length}
            </span>
          </div>

          <div
            onClick={() => setFlipped((f) => !f)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === " " || e.key === "Enter") {
                e.preventDefault();
                setFlipped((f) => !f);
              }
            }}
            className="perspective-1200 mx-auto max-w-xl cursor-pointer select-none"
          >
            <motion.div
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="preserve-3d relative min-h-[200px] w-full"
            >
              <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl subtle-surface p-6 text-center">
                <p className="font-display text-lg font-bold text-[var(--fg-primary)]">
                  {currentCard.front[locale]}
                </p>
                <span className="mt-4 text-[11px] text-[var(--fg-muted)]">{t.workspace.flipCard}</span>
              </div>
              <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-[var(--accent-primary)] bg-[var(--accent-soft)] p-6 text-center">
                <p className="text-sm sm:text-base font-semibold text-[var(--fg-primary)]">
                  {currentCard.back[locale]}
                </p>
              </div>
            </motion.div>
          </div>

          <div className="no-print flex justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIdx((i) => (i - 1 + activeLecture.flashcards.length) % activeLecture.flashcards.length);
              }}
              className="min-h-[40px] rounded-xl subtle-surface px-5 text-xs font-semibold text-[var(--fg-primary)]"
            >
              {t.workspace.prev}
            </button>
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIdx((i) => (i + 1) % activeLecture.flashcards.length);
              }}
              className="min-h-[40px] rounded-xl brand-gradient px-5 text-xs font-semibold text-white"
            >
              {t.workspace.next}
            </button>
          </div>
        </section>
      )}

      {activeMode === "quiz" && (
        <section className="space-y-4">
          {quizSubmitted && (
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-300">
              {t.workspace.scoreResult} {quizScore}/{activeLecture.quiz.length} (
              {Math.round((quizScore / Math.max(1, activeLecture.quiz.length)) * 100)}%) —{" "}
              {t.workspace.adaptiveUpdateNote}
            </div>
          )}

          {activeLecture.quiz.map((q, idx) => (
            <div key={q.id} className="card-surface print-card rounded-2xl p-5 space-y-3">
              <h3 className="font-display text-sm sm:text-base font-bold text-[var(--fg-primary)]">
                {idx + 1}. {q.question[locale]}
              </h3>
              <div className="grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, optIdx) => {
                  const chosen = quizAnswers[q.id] === optIdx;
                  const isCorrect = optIdx === q.correctIndex;
                  let cls = "subtle-surface text-[var(--fg-primary)]";
                  if (quizSubmitted) {
                    if (isCorrect) cls = "border border-emerald-500 bg-emerald-500/12 text-[var(--fg-primary)]";
                    else if (chosen) cls = "border border-rose-500 bg-rose-500/12 text-[var(--fg-primary)]";
                  } else if (chosen) {
                    cls = "border border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--fg-primary)]";
                  }
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={quizSubmitted}
                      onClick={() => setQuizAnswers((p) => ({ ...p, [q.id]: optIdx }))}
                      className={`min-h-[46px] rounded-xl px-4 py-2.5 text-start text-xs sm:text-sm font-medium ${cls}`}
                    >
                      {opt[locale]}
                    </button>
                  );
                })}
              </div>
              {quizSubmitted && (
                <div className="rounded-xl subtle-surface px-3.5 py-2 text-xs text-[var(--fg-secondary)]">
                  {q.explanation[locale]}
                </div>
              )}
            </div>
          ))}

          <div className="no-print flex justify-end gap-2">
            {quizSubmitted ? (
              <button
                type="button"
                onClick={() => {
                  setQuizAnswers({});
                  setQuizSubmitted(false);
                }}
                className="min-h-[44px] rounded-xl brand-gradient px-6 text-xs sm:text-sm font-semibold text-white"
              >
                {t.workspace.retryQuiz}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmitQuiz}
                className="min-h-[44px] rounded-xl brand-gradient px-6 text-xs sm:text-sm font-semibold text-white"
              >
                {t.workspace.submitQuiz}
              </button>
            )}
          </div>
        </section>
      )}
        </motion.div>
      </AnimatePresence>

      <AssistantDrawer
        open={assistantOpen}
        onClose={() => setAssistantOpen(false)}
        lecture={activeLecture}
      />

      <ModalPortal
        open={pdfGateOpen}
        onClose={() => setPdfGateOpen(false)}
        title={t.pricing.pdfGateTitle}
      >
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-[var(--fg-secondary)]">
            {t.pricing.pdfGateDesc}
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setPdfGateOpen(false)}
              className="h-10 rounded-xl subtle-surface px-4 text-xs font-semibold text-[var(--fg-secondary)]"
            >
              {t.dashboard.cancel}
            </button>
            <button
              type="button"
              onClick={() => {
                setPdfGateOpen(false);
                navigate("pricing");
              }}
              className="h-10 rounded-xl brand-gradient px-5 text-xs font-semibold text-white"
            >
              {t.dashboard.upgradeNow}
            </button>
          </div>
        </div>
      </ModalPortal>
    </main>
  );
}
