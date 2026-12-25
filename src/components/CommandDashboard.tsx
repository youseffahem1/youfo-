"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Crown,
  Flame,
  Gamepad2,
  HelpCircle,
  Layers,
  Search,
  Sparkles,
  UploadCloud,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getCopy } from "@/lib/copy";
import { LEARNING_STYLES, WEEKLY_ACTIVITY } from "@/lib/data";
import { LAMMA_QUESTIONS } from "@/lib/lammaBank";
import { isSaraName } from "@/lib/fuzzy";
import { pickGender } from "@/lib/gender";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { ProcessingPipeline } from "./ProcessingPipeline";
import { InteractiveMascot } from "./InteractiveMascot";
import { LectureCover } from "./LectureCover";
import { LammaChallengeModal } from "./LammaChallengeModal";

export function CommandDashboard() {
  const {
    locale,
    dir,
    studentName,
    studentGender,
    dna,
    setView,
    lectures,
    openLecture,
    streakDays,
    addUploadedLecture,
  } = useApp();
  const t = getCopy(locale);
  const DirectionalArrow = dir === "rtl" ? ArrowLeft : ArrowRight;
  const isSara = isSaraName(studentName);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [pipelineOpen, setPipelineOpen] = useState(false);
  const [lammaOpen, setLammaOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"all" | "tech" | "life" | "story">("all");
  const [pendingFile, setPendingFile] = useState<{
    name: string;
    type: "PDF" | "PPTX" | "MP4";
  }>({ name: "Quantum_Computing_Intro.pdf", type: "PDF" });

  const filteredLectures = useMemo(() => {
    const q = query.trim().toLowerCase();
    return lectures.filter((lec) => {
      const isStory = lec.id.startsWith("story-") || lec.subject.en.toLowerCase().includes("story");
      const isTech =
        lec.subject.en.includes("Machine") ||
        lec.subject.en.includes("Cyber") ||
        lec.subject.en.includes("Quantum") ||
        lec.subject.en.includes("Design");
      const isLife =
        lec.subject.en.includes("Finance") ||
        lec.subject.en.includes("Strategy") ||
        lec.subject.en.includes("Cognitive") ||
        lec.subject.en.includes("Study Skills") ||
        lec.subject.en.includes("Communication");

      const matchesCat =
        category === "all" ||
        (category === "story" && isStory) ||
        (category === "tech" && isTech && !isStory) ||
        (category === "life" && isLife && !isStory);

      if (!matchesCat) return false;
      if (!q) return true;
      return (
        lec.title.ar.toLowerCase().includes(q) ||
        lec.title.en.toLowerCase().includes(q) ||
        lec.subject.ar.toLowerCase().includes(q) ||
        lec.subject.en.toLowerCase().includes(q) ||
        lec.subtitle.ar.toLowerCase().includes(q)
      );
    });
  }, [lectures, query, category]);

  const overallMastery = useMemo(() => {
    if (lectures.length === 0) return 0;
    return Math.round(lectures.reduce((sum, l) => sum + l.mastery, 0) / lectures.length);
  }, [lectures]);

  const dnaMeta = dna ? LEARNING_STYLES[dna.dominant] : null;
  const totalWeeklyHours = WEEKLY_ACTIVITY.reduce((s, d) => s + d.hours, 0).toFixed(1);
  const maxDayHours = Math.max(...WEEKLY_ACTIVITY.map((d) => d.hours));

  const categories = [
    { id: "all" as const, label: locale === "ar" ? "الكل" : "All" },
    { id: "tech" as const, label: locale === "ar" ? "تقنية وتصميم" : "Tech & Design" },
    { id: "life" as const, label: locale === "ar" ? "حياة ومهارات" : "Life & Skills" },
    { id: "story" as const, label: locale === "ar" ? "روايات تعليمية" : "Stories" },
  ];

  const triggerPipeline = useCallback((name: string, type: "PDF" | "PPTX" | "MP4") => {
    setPendingFile({ name, type });
    setPipelineOpen(true);
  }, []);

  const detectType = (fileName: string): "PDF" | "PPTX" | "MP4" => {
    const lower = fileName.toLowerCase();
    if (lower.endsWith(".pptx") || lower.endsWith(".ppt")) return "PPTX";
    if (lower.endsWith(".mp4") || lower.endsWith(".mov") || lower.endsWith(".webm")) return "MP4";
    return "PDF";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) triggerPipeline(file.name, detectType(file.name));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      triggerPipeline(file.name, detectType(file.name));
      e.target.value = "";
    }
  };

  const handlePipelineComplete = useCallback(() => {
    const isSample = pendingFile.name === "Quantum_Computing_Intro.pdf";
    const created = addUploadedLecture(
      isSample ? undefined : pendingFile.name,
      pendingFile.type
    );
    setPipelineOpen(false);
    openLecture(created.id);
  }, [addUploadedLecture, openLecture, pendingFile]);

  const ringRadius = 30;
  const ringCirc = 2 * Math.PI * ringRadius;
  const ringOffset = ringCirc - (overallMastery / 100) * ringCirc;

  return (
    <main className="relative z-10 mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 pb-24 pt-6 sm:pt-10 space-y-6">
      {isSara && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl border border-amber-500/35 bg-gradient-to-l from-amber-500/12 via-violet-500/10 to-indigo-500/12 p-4 sm:p-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-500">
                <Crown className="h-6 w-6" />
              </div>
              <div>
                <div className="font-display text-sm sm:text-base font-bold text-[var(--fg-primary)]">
                  نوّر الموقع بوجودك يا سارة! 👑✨
                </div>
                <p className="mt-0.5 text-xs sm:text-[13px] text-[var(--fg-secondary)]">
                  والله ما شاء الله عليكِ — همة عالية وذوق راقي وذكاء يلفت النظر. كل محاضرة هنا صارت أحلى لأنك بتذاكرينها!
                </p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center self-start sm:self-center gap-1 rounded-full bg-amber-500/20 px-3 py-1 text-[11px] font-bold text-amber-600 dark:text-amber-300">
              VIP • سارة
            </span>
          </div>
        </motion.div>
      )}

      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
        className="surface-glass rounded-3xl p-5 sm:p-7"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-center gap-4 min-w-0">
            <div className="hidden sm:block shrink-0">
              <InteractiveMascot
                id={studentGender === "female" ? "sara" : "fahad"}
                size="sm"
                showBubble={false}
              />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
                {t.dashboard.eyebrow}
              </p>
              <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold leading-snug text-[var(--fg-primary)]">
                {studentName
                  ? locale === "ar"
                    ? pickGender(
                        studentGender,
                        `هلا ${studentName}، جاهز تفرم اليوم؟`,
                        `هلا ${studentName}، جاهزة تفرمين اليوم؟`
                      )
                    : `${t.dashboard.greeting}, ${studentName}`
                  : locale === "ar"
                    ? pickGender(
                        studentGender,
                        "جاهز تفرم محاضرة اليوم؟",
                        "جاهزة تفرمين محاضرة اليوم؟"
                      )
                    : `${t.dashboard.greeting}?`}
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-[var(--fg-secondary)]">
                {t.dashboard.subtitle}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 shrink-0">
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-3 text-center">
              <div className="flex items-center justify-center gap-1 font-display text-lg sm:text-xl font-bold text-[var(--fg-primary)] tabular-nums">
                <Flame className="h-4 w-4 text-amber-500" />
                {streakDays}
              </div>
              <div className="mt-0.5 text-[10px] text-[var(--fg-muted)]">
                {t.dashboard.streakDays}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-2 flex flex-col items-center justify-center">
              <div className="relative h-11 w-11">
                <svg className="h-11 w-11 -rotate-90" viewBox="0 0 72 72">
                  <circle
                    cx="36"
                    cy="36"
                    r={ringRadius}
                    fill="none"
                    stroke="var(--border-hairline)"
                    strokeWidth="6"
                  />
                  <motion.circle
                    cx="36"
                    cy="36"
                    r={ringRadius}
                    fill="none"
                    stroke="#6366F1"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={ringCirc}
                    initial={{ strokeDashoffset: ringCirc }}
                    animate={{ strokeDashoffset: ringOffset }}
                    transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center font-mono text-[11px] font-bold text-[var(--fg-primary)] tabular-nums">
                  {overallMastery}%
                </div>
              </div>
              <div className="text-[10px] text-[var(--fg-muted)]">{t.dashboard.masteredLabel}</div>
            </div>

            <button
              type="button"
              onClick={() => setView("onboarding")}
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-3 text-center hover:border-indigo-500/50 transition-colors"
            >
              <div
                className="truncate font-display text-xs sm:text-sm font-bold"
                style={{ color: dnaMeta?.accentHex ?? "var(--fg-primary)" }}
              >
                {dnaMeta ? dnaMeta.shortLabel[locale] : t.dashboard.dnaCalibrateBtn}
              </div>
              <div className="mt-1 text-[10px] text-[var(--fg-muted)]">
                {locale === "ar" ? "تغيير الأسلوب" : "Style"}
              </div>
            </button>
          </div>
        </div>
      </motion.section>

      <section className="grid gap-4 lg:grid-cols-12">
        <button
          type="button"
          onClick={() => setLammaOpen(true)}
          className="lg:col-span-5 group relative overflow-hidden rounded-3xl accent-gradient p-5 sm:p-6 text-start text-white shadow-[0_14px_40px_rgba(99,102,241,0.3)] hover:opacity-95 active:scale-[0.99] transition-all"
        >
          <div className="pointer-events-none absolute -top-10 -left-10 h-36 w-36 rounded-full bg-white/15 blur-2xl" />
          <div className="relative z-10 flex h-full flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold backdrop-blur-sm">
                <Gamepad2 className="h-3.5 w-3.5" />
                {LAMMA_QUESTIONS.length} سؤال سعودي!
              </span>
              <Sparkles className="h-5 w-5 opacity-90" />
            </div>

            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold leading-snug">
                تحدي لمّة يوفو الذكي
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-white/85 leading-relaxed">
                اكتب إجابتك بنفسك ويوفو يعرف حتى لو كانت قريبة أو فيها خطأ إملائي خفيف!
              </p>
            </div>

            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold">
              <span>{pickGender(studentGender, "ابدأ التحدي يا بطل", "ابدئي التحدي يا بطلة")}</span>
              <DirectionalArrow className="h-4 w-4 group-hover:translate-x-[-3px] transition-transform" />
            </div>
          </div>
        </button>

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          className={`lg:col-span-7 surface-glass flex cursor-pointer flex-col sm:flex-row items-center justify-between gap-5 rounded-3xl border-dashed p-5 sm:p-6 transition-all ${
            dragging ? "border-indigo-500 bg-indigo-500/10" : "border-[var(--border-strong)] hover:border-indigo-500/60"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.pptx,.ppt,.mp4,.mov"
            onChange={handleFileChange}
            className="hidden"
          />

          <div className="flex items-center gap-4 text-center sm:text-start flex-col sm:flex-row">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-indigo-500/30 bg-indigo-500/12 text-indigo-500 dark:text-indigo-400">
              <UploadCloud className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-display text-base sm:text-lg font-bold text-[var(--fg-primary)]">
                {dragging ? t.dashboard.uploadActive : t.dashboard.uploadTitle}
              </h2>
              <p className="mt-1 text-xs text-[var(--fg-secondary)]">
                {t.dashboard.uploadSubtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
            <span className="inline-flex min-h-[40px] items-center rounded-xl accent-gradient px-4 text-xs font-semibold text-white">
              {t.dashboard.uploadBrowseBtn}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                triggerPipeline("Quantum_Computing_Intro.pdf", "PDF");
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 text-xs font-semibold text-[var(--fg-primary)] hover:border-[var(--border-strong)]"
            >
              <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
              {t.dashboard.uploadSampleBtn}
            </button>
          </div>
        </div>
      </section>

      <section className="surface-card rounded-3xl p-5 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--fg-primary)]">
              {t.dashboard.recentTitle}
            </h2>
            <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--fg-secondary)] tabular-nums">
              {filteredLectures.length} {t.dashboard.recentCount}
            </span>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 start-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--fg-muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={locale === "ar" ? "دوّر عن محاضرة أو قصة..." : "Search lectures..."}
              className="h-10 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] ps-9 pe-3 text-xs text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:border-indigo-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex gap-1.5 overflow-x-auto overscroll-contain pb-1">
          {categories.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`shrink-0 min-h-[36px] rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "border-indigo-500 bg-indigo-500/15 text-indigo-600 dark:text-indigo-300"
                    : "border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {filteredLectures.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[var(--border-hairline)] bg-[var(--bg-subtle)] py-12 text-center text-xs sm:text-sm text-[var(--fg-muted)]">
            {locale === "ar"
              ? "ما لقينا محاضرة بهالاسم — جرّب كلمة ثانية!"
              : "No lectures match that search yet."}
          </div>
        ) : (
          <div className="grid gap-3.5 md:grid-cols-2">
            {filteredLectures.map((lec) => {
              const isStory = lec.id.startsWith("story-");
              return (
                <motion.button
                  key={lec.id}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => openLecture(lec.id)}
                  className="group flex items-start gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 text-start hover:border-indigo-500/50 hover:bg-[var(--bg-surface)] transition-all"
                >
                  <LectureCover lectureId={lec.id} size="md" />

                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          isStory
                            ? "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                            : "bg-indigo-500/12 text-indigo-600 dark:text-indigo-300"
                        }`}
                      >
                        {lec.subject[locale]}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] text-[var(--fg-muted)]">
                        <Clock className="h-2.5 w-2.5" />
                        {lec.lastStudied[locale]}
                      </span>
                    </div>

                    <h3 className="font-display text-sm sm:text-[15px] font-bold leading-snug text-[var(--fg-primary)] line-clamp-2">
                      {lec.title[locale]}
                    </h3>

                    <div className="flex flex-wrap items-center gap-2 text-[10px] font-medium text-[var(--fg-muted)]">
                      <span className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5">
                        <Layers className="h-2.5 w-2.5" />
                        {lec.flashcards.length} {locale === "ar" ? "بطاقة" : "cards"}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5">
                        <HelpCircle className="h-2.5 w-2.5" />
                        {lec.quiz.length} {locale === "ar" ? "سؤال" : "quiz"}
                      </span>
                      <span className="ms-auto font-mono font-bold text-[var(--fg-primary)] tabular-nums">
                        {lec.mastery}%
                      </span>
                    </div>

                    <div className="flex items-center gap-2 pt-0.5">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--border-hairline)]">
                        <div
                          className="h-full rounded-full accent-gradient"
                          style={{ width: `${lec.mastery}%` }}
                        />
                      </div>
                      <DirectionalArrow className="h-3.5 w-3.5 text-[var(--fg-muted)] group-hover:text-indigo-500 transition-colors" />
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        )}
      </section>

      <section className="surface-card rounded-3xl p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 mb-5">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
              {t.dashboard.weeklyLabel}
            </div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="font-display text-2xl font-bold text-[var(--fg-primary)] tabular-nums">
                {totalWeeklyHours}
              </span>
              <span className="text-xs text-[var(--fg-secondary)]">{t.dashboard.hoursUnit}</span>
            </div>
          </div>
          <span className="rounded-full bg-emerald-500/12 px-3 py-1 text-[11px] font-semibold text-emerald-500">
            {t.dashboard.thisWeek}
          </span>
        </div>

        <div className="flex items-end justify-between gap-2 sm:gap-4 h-24">
          {WEEKLY_ACTIVITY.map((d, i) => {
            const pct = Math.max(18, Math.round((d.hours / maxDayHours) * 100));
            const isPeak = d.hours === maxDayHours;
            return (
              <div key={i} className="flex flex-1 flex-col items-center gap-2 h-full justify-end">
                <motion.div
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ delay: i * 0.04, duration: 0.45, ease: EASE_OUT_EXPO }}
                  className={`w-full origin-bottom rounded-t-lg ${
                    isPeak
                      ? "accent-gradient shadow-[0_0_16px_rgba(99,102,241,0.35)]"
                      : "bg-[var(--bg-subtle)] border border-[var(--border-hairline)]"
                  }`}
                  style={{ height: `${pct}%` }}
                />
                <span className="text-[10px] font-medium text-[var(--fg-muted)]">
                  {d.day[locale]}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      <ProcessingPipeline
        open={pipelineOpen}
        fileName={pendingFile.name}
        onComplete={handlePipelineComplete}
        onCancel={() => setPipelineOpen(false)}
      />

      <LammaChallengeModal open={lammaOpen} onClose={() => setLammaOpen(false)} />
    </main>
  );
}
