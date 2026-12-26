"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { useSystem } from "@/context/SystemContext";
import { getDict } from "@/lib/i18n";
import type {
  AssessmentResult,
  LearningMode,
  PreferenceStyle,
  StudentLevel,
} from "@/lib/types";

const QUESTIONS: {
  id: string;
  prompt: { ar: string; en: string };
  options: { label: { ar: string; en: string }; style: PreferenceStyle }[];
}[] = [
  {
    id: "a1",
    prompt: {
      ar: "عند دراسة محاضرة جديدة، ما الطريقة التي تساعدك على الاستيعاب بشكل أسرع؟",
      en: "When starting a new lecture, what helps you grasp it fastest?",
    },
    options: [
      { label: { ar: "رؤية خريطة ذهنية تربط الأفكار الرئيسية", en: "A mind map connecting core ideas" }, style: "visual" },
      { label: { ar: "البدء بملخص منظم في نقاط قصيرة", en: "A concise structured summary" }, style: "structured" },
      { label: { ar: "قراءة مثال تطبيقي من الواقع مباشرة", en: "Walking through a practical example" }, style: "practical" },
      { label: { ar: "التفاعل بالأسئلة والبطاقات التعليمية", en: "Quizzes and active flashcards" }, style: "interactive" },
    ],
  },
  {
    id: "a2",
    prompt: {
      ar: "كيف تفضّل المراجعة قبل الاختبارات الفصلية؟",
      en: "How do you prefer reviewing before midterms?",
    },
    options: [
      { label: { ar: "حل اختبارات تفاعلية وقياس أدائي", en: "Interactive quizzes and score checks" }, style: "interactive" },
      { label: { ar: "مراجعة القوانين والتعريفات في نقاط مرتبة", en: "Ordered lists of rules & definitions" }, style: "structured" },
      { label: { ar: "مراجعة مخطط العلاقات بين المفاهيم", en: "Reviewing relationship diagrams" }, style: "visual" },
      { label: { ar: "التدريب على سيناريوهات عملية وحالات", en: "Practicing real case scenarios" }, style: "practical" },
    ],
  },
  {
    id: "a3",
    prompt: {
      ar: "عندما تواجه مفهوماً أكاديمياً معقداً، ما خطوتك الأولى؟",
      en: "When you hit a tough academic concept, what's your first move?",
    },
    options: [
      { label: { ar: "أطلب مثالاً عملياً يوضح الفكرة", en: "Look for a real-world example" }, style: "practical" },
      { label: { ar: "أرسم تدفق المفهوم كعقد وروابط", en: "Sketch the flow as linked nodes" }, style: "visual" },
      { label: { ar: "أقسمه إلى شرح تفصيلي وخطوات واضحة", en: "Break it into step-by-step explanations" }, style: "structured" },
      { label: { ar: "أسأل المساعد الذكي وأختبر نفسي عليه", en: "Ask the assistant and self-test" }, style: "interactive" },
    ],
  },
];

const STYLE_TO_MODE: Record<PreferenceStyle, LearningMode> = {
  visual: "mindmap",
  practical: "examples",
  structured: "summary",
  interactive: "quiz",
};

export function AssessmentView() {
  const { locale, dir, saveAssessment, navigate } = useSystem();
  const t = getDict(locale);
  const NextArrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  const [step, setStep] = useState(0);
  const [level, setLevel] = useState<StudentLevel>("intermediate");
  const [picks, setPicks] = useState<PreferenceStyle[]>([]);
  const [result, setResult] = useState<AssessmentResult | null>(null);

  const totalSteps = QUESTIONS.length + 1;

  const handleFinish = (finalPicks: PreferenceStyle[]) => {
    const counts: Record<PreferenceStyle, number> = {
      visual: 0,
      practical: 0,
      structured: 0,
      interactive: 0,
    };
    for (const p of finalPicks) counts[p] += 1;

    let best: PreferenceStyle = "structured";
    let max = -1;
    (Object.keys(counts) as PreferenceStyle[]).forEach((k) => {
      if (counts[k] > max) {
        max = counts[k];
        best = k;
      }
    });

    const scores: Record<PreferenceStyle, number> = {
      visual: Math.round(((counts.visual + 0.5) / (QUESTIONS.length + 2)) * 100),
      practical: Math.round(((counts.practical + 0.5) / (QUESTIONS.length + 2)) * 100),
      structured: Math.round(((counts.structured + 0.5) / (QUESTIONS.length + 2)) * 100),
      interactive: Math.round(((counts.interactive + 0.5) / (QUESTIONS.length + 2)) * 100),
    };

    const res: AssessmentResult = {
      level,
      preference: best,
      goal: {
        ar: "رفع مستوى الفهم وتحديد نقاط الضعف أولاً بأول",
        en: "Improve comprehension and target weak areas continuously",
      },
      recommendedMode: STYLE_TO_MODE[best],
      scores,
      completedAt: new Date().toISOString().slice(0, 10),
    };
    saveAssessment(res);
    setResult(res);
  };

  const levelLabels: Record<StudentLevel, { ar: string; en: string }> = {
    beginner: { ar: "مبتدئ — أحتاج تأسيساً وتفصيلاً أكثر", en: "Beginner — step-by-step guidance" },
    intermediate: { ar: "متوسط — أفهم الأساسيات وأحتاج تطبيقاً", en: "Intermediate — balance theory & practice" },
    advanced: { ar: "متقدم — أفضّل الملخصات السريعة والاختبارات", en: "Advanced — concise recaps & drills" },
  };

  return (
    <div className="relative z-10 mx-auto max-w-2xl px-4 py-12">
      <div className="mb-6 text-center space-y-1.5">
        <span className="inline-block rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-primary)]">
          {t.assessment.eyebrow}
        </span>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--fg-primary)]">
          {result ? t.assessment.revealTitle : t.assessment.title}
        </h1>
        <p className="text-xs sm:text-sm text-[var(--fg-secondary)]">
          {t.assessment.subtitle}
        </p>
      </div>

      {!result && (
        <div className="mb-6 h-1.5 w-full overflow-hidden rounded-full subtle-surface">
          <div
            className="h-full rounded-full brand-gradient transition-[width] duration-300"
            style={{ width: `${((step + 1) / totalSteps) * 100}%` }}
          />
        </div>
      )}

      <AnimatePresence mode="wait">
        {result ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="card-surface rounded-3xl p-6 sm:p-8 space-y-6"
          >
            <div className="flex items-center gap-3 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-6 w-6" />
              <span className="font-display text-lg font-bold">{t.assessment.revealTitle}</span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl subtle-surface p-4">
                <div className="text-[11px] font-semibold text-[var(--fg-muted)]">
                  {t.assessment.recommendedLabel}
                </div>
                <div className="mt-1 font-display text-base font-bold text-[var(--accent-primary)]">
                  {t.workspace.modes[result.recommendedMode]}
                </div>
              </div>
              <div className="rounded-2xl subtle-surface p-4">
                <div className="text-[11px] font-semibold text-[var(--fg-muted)]">
                  {t.assessment.levelLabel}
                </div>
                <div className="mt-1 font-display text-sm font-bold text-[var(--fg-primary)]">
                  {levelLabels[result.level][locale]}
                </div>
              </div>
            </div>

            <p className="rounded-xl bg-[var(--accent-soft)] px-4 py-3 text-xs font-medium text-[var(--fg-primary)]">
              {t.assessment.flexNote}
            </p>

            <button
              type="button"
              onClick={() => navigate("dashboard")}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl brand-gradient text-sm font-semibold text-white"
            >
              <span>{t.assessment.enterDashboard}</span>
              <NextArrow className="h-4 w-4" />
            </button>
          </motion.div>
        ) : step === 0 ? (
          <motion.div
            key="level"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            className="card-surface rounded-3xl p-6 sm:p-8 space-y-5"
          >
            <div className="text-xs font-semibold text-[var(--fg-muted)]">
              {t.assessment.stepLabel} 1 {t.assessment.of} {totalSteps}
            </div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--fg-primary)]">
              {locale === "ar"
                ? "كيف تقيّم مستواك الحالي في أغلب موادك الدراسية؟"
                : "How would you rate your current level across most courses?"}
            </h2>
            <div className="space-y-2.5">
              {(["beginner", "intermediate", "advanced"] as StudentLevel[]).map((lv) => (
                <button
                  key={lv}
                  type="button"
                  onClick={() => setLevel(lv)}
                  className={`flex min-h-[50px] w-full items-center rounded-2xl border px-4 py-3 text-start text-sm font-semibold transition-colors ${
                    level === lv
                      ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--fg-primary)]"
                      : "subtle-surface text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
                  }`}
                >
                  {levelLabels[lv][locale]}
                </button>
              ))}
            </div>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex h-10 items-center gap-2 rounded-xl brand-gradient px-6 text-xs sm:text-sm font-semibold text-white"
              >
                <span>{t.assessment.next}</span>
                <NextArrow className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={`q-${step}`}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            className="card-surface rounded-3xl p-6 sm:p-8 space-y-5"
          >
            <div className="text-xs font-semibold text-[var(--fg-muted)]">
              {t.assessment.stepLabel} {step + 1} {t.assessment.of} {totalSteps}
            </div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--fg-primary)]">
              {QUESTIONS[step - 1].prompt[locale]}
            </h2>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {QUESTIONS[step - 1].options.map((opt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    const next = [...picks.slice(0, step - 1), opt.style];
                    setPicks(next);
                    if (step === QUESTIONS.length) handleFinish(next);
                    else setStep(step + 1);
                  }}
                  className="flex min-h-[58px] items-center rounded-2xl subtle-surface p-4 text-start text-xs sm:text-sm font-semibold text-[var(--fg-primary)] hover:border-[var(--accent-primary)] hover:bg-[var(--accent-soft)] transition-colors"
                >
                  {opt.label[locale]}
                </button>
              ))}
            </div>
            <div className="flex justify-start pt-2">
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="text-xs font-semibold text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
              >
                {t.assessment.back}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
