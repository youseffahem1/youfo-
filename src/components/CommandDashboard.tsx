"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock,
  FileText,
  Flame,
  HelpCircle,
  Layers,
  Presentation,
  Search,
  Sparkles,
  UploadCloud,
  Video,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getCopy } from "@/lib/copy";
import { LEARNING_STYLES, WEEKLY_ACTIVITY } from "@/lib/data";
import { pickGender } from "@/lib/gender";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { ProcessingPipeline } from "./ProcessingPipeline";
import { InteractiveMascot } from "./InteractiveMascot";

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

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [pipelineOpen, setPipelineOpen] = useState(false);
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

  const categories = [
    { id: "all" as const, label: locale === "ar" ? "الكل" : "All" },
    { id: "tech" as const, label: locale === "ar" ? "تقنية وتصميم" : "Tech & Design" },
    { id: "life" as const, label: locale === "ar" ? "حياة وفلوس" : "Life & Strategy" },
    { id: "story" as const, label: locale === "ar" ? "روايات تعليمية" : "Stories" },
  ];

  const overallMastery = useMemo(() => {
    if (lectures.length === 0) return 0;
    return Math.round(
      lectures.reduce((sum, l) => sum + l.mastery, 0) / lectures.length
    );
  }, [lectures]);

  const dnaMeta = dna ? LEARNING_STYLES[dna.dominant] : null;
  const totalWeeklyHours = WEEKLY_ACTIVITY.reduce((s, d) => s + d.hours, 0).toFixed(1);
  const maxDayHours = Math.max(...WEEKLY_ACTIVITY.map((d) => d.hours));

  const triggerPipeline = useCallback((name: string, type: "PDF" | "PPTX" | "MP4") => {
    setPendingFile({ name, type });
    setPipelineOpen(true);
  }, []);

  const detectType = (fileName: string): "PDF" | "PPTX" | "MP4" => {
    const lower = fileName.toLowerCase();
    if (lower.endsWith(".pptx") || lower.endsWith(".ppt")) return "PPTX";
    if (lower.endsWith(".mp4") || lower.endsWith(".mov") || lower.endsWith(".webm"))
      return "MP4";
    return "PDF";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      triggerPipeline(file.name, detectType(file.name));
    }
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

  const ringRadius = 34;
  const ringCirc = 2 * Math.PI * ringRadius;
  const ringOffset = ringCirc - (overallMastery / 100) * ringCirc;

  return (
    <main className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24 pt-8 sm:pt-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.38, ease: EASE_OUT_EXPO }}
        className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
      >
        <div className="flex items-center gap-4">
          <div className="hidden sm:block shrink-0">
            <InteractiveMascot
              id={studentGender === "female" ? "sara" : "fahad"}
              size="sm"
              showBubble={false}
            />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
              {t.dashboard.eyebrow}
            </p>
            <h1 className="mt-1 font-display text-2xl sm:text-4xl font-bold text-[var(--fg-primary)]">
              {studentName
                ? locale === "ar"
                  ? pickGender(
                      studentGender,
                      `هلا ${studentName}، جاهز تفرم محاضرة اليوم؟`,
                      `هلا ${studentName}، جاهزة تفرمين محاضرة اليوم؟`
                    )
                  : `${t.dashboard.greeting}, ${studentName}`
                : locale === "ar"
                  ? pickGender(
                      studentGender,
                      `جاهز تفرم محاضرة اليوم؟`,
                      `جاهزة تفرمين محاضرة اليوم؟`
                    )
                  : `${t.dashboard.greeting}?`}
            </h1>
            <p className="mt-1.5 text-sm text-[var(--fg-secondary)]">
              {t.dashboard.subtitle}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => triggerPipeline("Quantum_Computing_Intro.pdf", "PDF")}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 text-xs font-semibold text-[var(--fg-primary)] hover:border-[var(--border-strong)]"
        >
          <Sparkles className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" />
          <span>{t.dashboard.uploadSampleBtn}</span>
        </button>
      </motion.div>

      {/* Asymmetric Bento Grid */}
      <div className="grid gap-4 md:grid-cols-12">
        {/* Card 1: Smart Drag-and-Drop Upload Zone (Hero Bento cell) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
          className="md:col-span-8"
        >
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
            className={`surface-glass relative flex h-full min-h-[248px] cursor-pointer flex-col items-center justify-center rounded-3xl border-dashed p-6 sm:p-8 text-center transition-all ${
              dragging
                ? "border-indigo-500 bg-indigo-500/10 scale-[1.005]"
                : "border-[var(--border-strong)] hover:border-indigo-500/60"
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.pptx,.ppt,.mp4,.mov"
              onChange={handleFileChange}
              className="hidden"
            />

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl accent-gradient text-white shadow-[0_0_28px_rgba(99,102,241,0.35)]">
              <UploadCloud className="h-6 w-6" />
            </div>

            <h2 className="mt-4 font-display text-lg sm:text-xl font-bold text-[var(--fg-primary)]">
              {dragging ? t.dashboard.uploadActive : t.dashboard.uploadTitle}
            </h2>
            <p className="mt-1.5 max-w-md text-xs sm:text-sm text-[var(--fg-secondary)]">
              {t.dashboard.uploadSubtitle}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <span className="inline-flex h-9 items-center rounded-xl accent-gradient px-4 text-xs font-semibold text-white">
                {t.dashboard.uploadBrowseBtn}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  triggerPipeline("Quantum_Computing_Intro.pdf", "PDF");
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 text-xs font-semibold text-[var(--fg-primary)] hover:border-[var(--border-strong)]"
              >
                <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                {t.dashboard.uploadSampleBtn}
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-[11px] text-[var(--fg-muted)]">
              <span className="inline-flex items-center gap-1">
                <FileText className="h-3 w-3" /> PDF
              </span>
              <span className="inline-flex items-center gap-1">
                <Presentation className="h-3 w-3" /> PPTX
              </span>
              <span className="inline-flex items-center gap-1">
                <Video className="h-3 w-3" /> MP4
              </span>
              <span>• {t.dashboard.uploadMeta}</span>
            </div>
          </div>
        </motion.div>

        {/* Right column stacked Bento cards */}
        <div className="md:col-span-4 flex flex-col gap-4">
          {/* Card 2: Learning DNA Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05, ease: EASE_OUT_EXPO }}
            className="surface-card relative overflow-hidden rounded-3xl p-5"
          >
            {dnaMeta && (
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full blur-2xl opacity-25"
                style={{ backgroundColor: dnaMeta.accentHex }}
                aria-hidden="true"
              />
            )}
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                  {t.dashboard.dnaCardTitle}
                </div>
                <div
                  className="mt-1.5 font-display text-xl font-bold"
                  style={{ color: dnaMeta?.accentHex ?? "var(--fg-primary)" }}
                >
                  {dnaMeta ? dnaMeta.label[locale] : t.dashboard.dnaCalibrateBtn}
                </div>
                <p className="mt-1 text-xs text-[var(--fg-secondary)] line-clamp-2">
                  {dnaMeta
                    ? dnaMeta.tagline[locale]
                    : t.onboarding.revealSubtitle}
                </p>
              </div>
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-indigo-500 dark:text-indigo-400">
                <Sparkles className="h-4 w-4" />
              </span>
            </div>

            <button
              type="button"
              onClick={() => setView("onboarding")}
              className="mt-4 inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-xs font-semibold text-[var(--fg-primary)] hover:border-[var(--border-strong)]"
            >
              <span>{dna ? t.dashboard.dnaRetakeBtn : t.dashboard.dnaCalibrateBtn}</span>
              <DirectionalArrow className="h-3.5 w-3.5" />
            </button>
          </motion.div>

          {/* Card 3: Streak + Mastery split */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="grid grid-cols-2 gap-4 flex-1"
          >
            {/* Streak */}
            <div className="surface-card flex flex-col justify-between rounded-3xl p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-[var(--fg-muted)]">
                  {t.dashboard.streakTitle}
                </span>
                <Flame className="h-4 w-4 text-amber-500" />
              </div>
              <div className="mt-3">
                <div className="font-display text-3xl font-bold text-[var(--fg-primary)] tabular-nums">
                  {streakDays}
                </div>
                <div className="text-[11px] text-[var(--fg-secondary)]">
                  {t.dashboard.streakDays}
                </div>
              </div>
              <div className="mt-2 text-[10px] text-[var(--fg-muted)]">
                {t.dashboard.streakBest}
              </div>
            </div>

            {/* Mastery Ring */}
            <div className="surface-card flex flex-col items-center justify-center rounded-3xl p-4 text-center">
              <div className="relative h-20 w-20">
                <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80">
                  <circle
                    cx="40"
                    cy="40"
                    r={ringRadius}
                    fill="none"
                    stroke="var(--border-hairline)"
                    strokeWidth="6"
                  />
                  <motion.circle
                    cx="40"
                    cy="40"
                    r={ringRadius}
                    fill="none"
                    stroke="url(#masteryGrad)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={ringCirc}
                    initial={{ strokeDashoffset: ringCirc }}
                    animate={{ strokeDashoffset: ringOffset }}
                    transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
                  />
                  <defs>
                    <linearGradient id="masteryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#6366F1" />
                      <stop offset="100%" stopColor="#8B5CF6" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center font-display text-lg font-bold text-[var(--fg-primary)] tabular-nums">
                  {overallMastery}%
                </div>
              </div>
              <div className="mt-2 text-[11px] font-medium text-[var(--fg-secondary)]">
                {t.dashboard.masteryTitle}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Card 4: Weekly Focus Bar Chart (compact asymmetric cell) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14, ease: EASE_OUT_EXPO }}
          className="surface-card md:col-span-4 rounded-3xl p-5 sm:p-6 flex flex-col justify-between"
        >
          <div className="flex items-start justify-between">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                {t.dashboard.weeklyLabel}
              </div>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="font-display text-2xl font-bold text-[var(--fg-primary)] tabular-nums">
                  {totalWeeklyHours}
                </span>
                <span className="text-xs text-[var(--fg-secondary)]">
                  {t.dashboard.hoursUnit}
                </span>
              </div>
            </div>
            <span className="rounded-full bg-emerald-500/12 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-500">
              {t.dashboard.thisWeek}
            </span>
          </div>

          <div className="mt-6 flex items-end justify-between gap-2 h-28">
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
        </motion.div>

        {/* Card 5: Clean, Filterable Lecture Library Grid */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18, ease: EASE_OUT_EXPO }}
          className="surface-card md:col-span-8 rounded-3xl p-5 sm:p-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--fg-primary)]">
                {t.dashboard.recentTitle}
              </h2>
              <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--fg-secondary)] tabular-nums">
                {filteredLectures.length} {t.dashboard.recentCount}
              </span>
            </div>

            {/* Search input */}
            <div className="relative w-full sm:w-56">
              <Search className="pointer-events-none absolute top-1/2 start-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--fg-muted)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={locale === "ar" ? "دوّر عن محاضرة..." : "Search lectures..."}
                className="h-9 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] ps-9 pe-3 text-xs text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Category filter pills */}
          <div className="mb-5 flex gap-1.5 overflow-x-auto pb-1">
            {categories.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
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
            <div className="rounded-2xl border border-dashed border-[var(--border-hairline)] bg-[var(--bg-subtle)] py-10 text-center text-xs sm:text-sm text-[var(--fg-muted)]">
              {locale === "ar"
                ? "ما لقينا محاضرة بهالاسم — جرّب كلمة ثانية!"
                : "No lectures match that search yet."}
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {filteredLectures.map((lec) => {
                const isStory = lec.id.startsWith("story-");
                const Icon = isStory
                  ? BookOpen
                  : lec.sourceType === "PPTX"
                    ? Presentation
                    : lec.sourceType === "MP4"
                      ? Video
                      : FileText;

                return (
                  <button
                    key={lec.id}
                    type="button"
                    onClick={() => openLecture(lec.id)}
                    className="group flex h-full flex-col justify-between gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 text-start hover:border-indigo-500/50 hover:bg-[var(--bg-surface)] transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                            isStory
                              ? "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                              : "bg-indigo-500/12 text-indigo-600 dark:text-indigo-300"
                          }`}
                        >
                          <Icon className="h-3 w-3" />
                          {lec.subject[locale]}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] text-[var(--fg-muted)]">
                          <Clock className="h-2.5 w-2.5" />
                          {lec.lastStudied[locale]}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-sm sm:text-[15px] font-bold leading-snug text-[var(--fg-primary)] line-clamp-2">
                        {lec.title[locale]}
                      </h3>
                      <p className="mt-1 text-xs text-[var(--fg-secondary)] line-clamp-2">
                        {lec.subtitle[locale]}
                      </p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-[var(--border-hairline)]">
                      <div className="flex flex-wrap items-center gap-2 text-[10px] font-medium text-[var(--fg-muted)]">
                        <span className="inline-flex items-center gap-1 rounded-lg bg-[var(--bg-surface)] px-2 py-0.5 border border-[var(--border-hairline)]">
                          <Layers className="h-2.5 w-2.5" />
                          {lec.flashcards.length} {locale === "ar" ? "بطاقة" : "cards"}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-lg bg-[var(--bg-surface)] px-2 py-0.5 border border-[var(--border-hairline)]">
                          <HelpCircle className="h-2.5 w-2.5" />
                          {lec.quiz.length} {locale === "ar" ? "سؤال" : "quiz"}
                        </span>
                        <span className="ms-auto font-mono font-semibold text-[var(--fg-primary)] tabular-nums">
                          {lec.mastery}%
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--border-hairline)]">
                          <div
                            className="h-full rounded-full accent-gradient"
                            style={{ width: `${lec.mastery}%` }}
                          />
                        </div>
                        <DirectionalArrow className="h-3.5 w-3.5 text-[var(--fg-muted)] group-hover:text-indigo-500 transition-colors" />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </motion.div>
      </div>

      <ProcessingPipeline
        open={pipelineOpen}
        fileName={pendingFile.name}
        onComplete={handlePipelineComplete}
        onCancel={() => setPipelineOpen(false)}
      />
    </main>
  );
}
