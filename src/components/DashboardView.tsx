"use client";

import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Crown,
  FileText,
  FolderPlus,
  Loader2,
  Presentation,
  Sparkles,
  TrendingUp,
  Upload,
  Video,
  Zap,
} from "lucide-react";
import { useSystem } from "@/context/SystemContext";
import { getDict } from "@/lib/i18n";
import { detectGenderFromName, isSaraName, pickGender } from "@/lib/gender";
import { ModalPortal } from "./ModalPortal";

export function DashboardView() {
  const {
    locale,
    currentUser,
    courses,
    addCourse,
    lectures,
    openLecture,
    uploadLecture,
    addAnalyzedLecture,
    consumeAiQuota,
    attempts,
    dailyLimitForUser,
    navigate,
  } = useSystem();
  const t = getDict(locale);

  const [selectedCourseId, setSelectedCourseId] = useState<string>("all");
  const [courseModalOpen, setCourseModalOpen] = useState(false);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);

  const [cCode, setCCode] = useState("");
  const [cTitle, setCTitle] = useState("");
  const [cInst, setCInst] = useState("");

  const [uTitle, setUTitle] = useState("");
  const [uCourseId, setUCourseId] = useState(courses[0]?.id ?? "");
  const [uType, setUType] = useState<"PDF" | "PPT" | "VIDEO">("PDF");
  const [uFile, setUFile] = useState("Lecture_New.pdf");
  const [uFileObj, setUFileObj] = useState<File | null>(null);
  const [uRawText, setURawText] = useState("");
  const [uLoading, setULoading] = useState(false);
  const [uError, setUError] = useState("");
  const [analysisStep, setAnalysisStep] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!uLoading) {
      setAnalysisStep(0);
      return;
    }
    const timers = [
      window.setTimeout(() => setAnalysisStep(1), 850),
      window.setTimeout(() => setAnalysisStep(2), 1800),
      window.setTimeout(() => setAnalysisStep(3), 2900),
    ];
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [uLoading]);

  const filteredLectures = useMemo(
    () =>
      selectedCourseId === "all"
        ? lectures
        : lectures.filter((l) => l.courseId === selectedCourseId),
    [lectures, selectedCourseId]
  );

  const avgScore = useMemo(() => {
    if (attempts.length === 0) return 0;
    return Math.round(attempts.reduce((s, a) => s + a.score, 0) / attempts.length);
  }, [attempts]);

  const strengths = useMemo(() => {
    const byLecture = new Map<string, number>();
    attempts.forEach((a) => {
      const prev = byLecture.get(a.lectureId) ?? 0;
      if (a.score > prev) byLecture.set(a.lectureId, a.score);
    });
    return lectures.filter((l) => (byLecture.get(l.id) ?? 0) >= 80);
  }, [attempts, lectures]);

  const weaknesses = useMemo(() => {
    const latest = new Map<string, number>();
    attempts.forEach((a) => {
      if (!latest.has(a.lectureId)) latest.set(a.lectureId, a.score);
    });
    return lectures.filter((l) => {
      const sc = latest.get(l.id);
      return sc !== undefined && sc < 70;
    });
  }, [attempts, lectures]);

  const limit = dailyLimitForUser(currentUser);
  const used = currentUser?.aiUsedToday ?? 0;
  const remaining = Math.max(0, limit - used);

  const handleSaveCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cTitle.trim()) return;
    addCourse(cCode, cTitle, cInst);
    setCCode("");
    setCTitle("");
    setCInst("");
    setCourseModalOpen(false);
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    setUError("");
    if (!uTitle.trim()) return;
    if (!consumeAiQuota()) {
      setUError(t.dashboard.quotaReached);
      return;
    }

    if (uFileObj || uRawText.trim().length >= 20) {
      setULoading(true);
      setUploadModalOpen(false);
      try {
        const fd = new FormData();
        fd.append("title", uTitle.trim());
        fd.append("courseId", uCourseId || courses[0]?.id || "crs-ds");
        fd.append("sourceType", uType);
        fd.append("preferredMode", currentUser?.assessment?.recommendedMode ?? "summary");
        if (uFileObj) fd.append("file", uFileObj);
        if (uRawText.trim()) fd.append("rawText", uRawText.trim());

        const res = await fetch("/api/youfo/analyze", { method: "POST", body: fd });
        const data = (await res.json()) as {
          ok?: boolean;
          error?: string;
          lecture?: import("@/lib/types").LectureItem;
        };

        if (!res.ok || !data.lecture) {
          setUError(data.error || "تعذر تحليل الملف. تأكد أن الملف نصي أو الصق النص.");
          setULoading(false);
          setUploadModalOpen(true);
          return;
        }

        setAnalysisStep(4);
        addAnalyzedLecture(data.lecture);
        await new Promise((r) => window.setTimeout(r, 650));
        setUTitle("");
        setURawText("");
        setUFileObj(null);
        setULoading(false);
        openLecture(data.lecture.id);
        return;
      } catch {
        setUError("تعذر الاتصال بخدمة التحليل. حاول مرة أخرى.");
        setULoading(false);
        setUploadModalOpen(true);
        return;
      }
    }

    const res = uploadLecture(uCourseId || courses[0]?.id, uTitle, uType, uFile);
    if (!res.ok) {
      setUError(t.dashboard.quotaReached);
      return;
    }
    setUTitle("");
    setUploadModalOpen(false);
    if (res.lecture) openLecture(res.lecture.id);
  };

  const studentGender = detectGenderFromName(currentUser?.name ?? "");
  const isSara = isSaraName(currentUser?.name ?? "");

  return (
    <main className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {isSara && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-3xl border border-amber-500/35 bg-amber-500/10 p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-500">
              <Crown className="h-6 w-6" />
            </div>
            <div>
              <div className="font-display text-sm sm:text-base font-bold text-[var(--fg-primary)]">
                نوّرتي المنصة يا سارة! 👑✨
              </div>
              <p className="mt-0.5 text-xs text-[var(--fg-secondary)]">
                ما شاء الله عليكِ — ذكاء وذوق وهمة تفتح النفس، يوفو فخور إنه يساعدك!
              </p>
            </div>
          </div>
          <span className="self-start sm:self-center rounded-full bg-amber-500/20 px-3 py-1 text-[11px] font-bold text-amber-600 dark:text-amber-300">
            VIP • سارة
          </span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--fg-primary)]">
            {currentUser
              ? locale === "ar"
                ? pickGender(
                    studentGender,
                    `هلا ${currentUser.name.split(" ")[0]}، جاهز تفرم اليوم؟`,
                    `هلا ${currentUser.name.split(" ")[0]}، جاهزة تفرمين اليوم؟`
                  )
                : `${t.dashboard.title} — ${currentUser.name.split(" ")[0]}`
              : t.dashboard.title}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[var(--fg-secondary)]">
            {t.dashboard.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCourseModalOpen(true)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl card-surface px-4 text-xs font-semibold text-[var(--fg-primary)] hover:border-[var(--border-strong)]"
          >
            <FolderPlus className="h-4 w-4 text-[var(--accent-primary)]" />
            <span>{t.dashboard.addCourse}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setUCourseId(courses[0]?.id ?? "");
              setUError("");
              setUploadModalOpen(true);
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl brand-gradient px-4 text-xs font-semibold text-white shadow-sm"
          >
            <Upload className="h-4 w-4" />
            <span>{t.dashboard.uploadLecture}</span>
          </button>
        </div>
      </div>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="card-surface rounded-2xl p-4 sm:p-5">
          <div className="text-[11px] font-medium text-[var(--fg-muted)]">
            {t.dashboard.totalLectures}
          </div>
          <div className="mt-1.5 font-display text-2xl font-bold text-[var(--fg-primary)] tabular-nums">
            {lectures.length}
          </div>
        </div>
        <div className="card-surface rounded-2xl p-4 sm:p-5">
          <div className="text-[11px] font-medium text-[var(--fg-muted)]">
            {t.dashboard.avgScore}
          </div>
          <div className="mt-1.5 font-display text-2xl font-bold text-[var(--accent-primary)] tabular-nums">
            {avgScore}%
          </div>
        </div>
        <div className="card-surface rounded-2xl p-4 sm:p-5">
          <div className="text-[11px] font-medium text-[var(--fg-muted)]">
            {t.dashboard.quizzesTaken}
          </div>
          <div className="mt-1.5 font-display text-2xl font-bold text-[var(--fg-primary)] tabular-nums">
            {attempts.length}
          </div>
        </div>
        <div className="card-surface rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-medium text-[var(--fg-muted)]">
              {t.dashboard.aiRemaining}
            </div>
            <div className="mt-1.5 font-display text-2xl font-bold text-[var(--fg-primary)] tabular-nums">
              {remaining}/{limit}
            </div>
          </div>
          <Zap className="h-5 w-5 text-teal-600 dark:text-teal-400 shrink-0" />
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-12">
        <div className="card-surface lg:col-span-6 rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="h-4 w-4" />
            <span>{t.dashboard.strengthsTitle}</span>
          </div>
          {strengths.length === 0 ? (
            <p className="text-xs text-[var(--fg-muted)]">{t.dashboard.noStrength}</p>
          ) : (
            <div className="space-y-2">
              {strengths.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => openLecture(l.id, "flashcards")}
                  className="flex w-full items-center justify-between rounded-xl subtle-surface px-3.5 py-2.5 text-start text-xs font-semibold text-[var(--fg-primary)] hover:border-emerald-500/40"
                >
                  <span className="truncate">{l.title[locale]}</span>
                  <span className="font-mono text-emerald-600 dark:text-emerald-400 tabular-nums shrink-0 ms-2">
                    {l.lastScore ?? 90}%
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="card-surface lg:col-span-6 rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-600 dark:text-amber-400">
            <AlertTriangle className="h-4 w-4" />
            <span>{t.dashboard.weaknessesTitle}</span>
          </div>
          {weaknesses.length === 0 ? (
            <p className="text-xs text-[var(--fg-muted)]">{t.dashboard.noWeakness}</p>
          ) : (
            <div className="space-y-2">
              {weaknesses.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => openLecture(l.id, l.recommendedMode)}
                  className="flex w-full items-center justify-between rounded-xl border border-amber-500/25 bg-amber-500/8 px-3.5 py-2.5 text-start text-xs font-semibold text-[var(--fg-primary)]"
                >
                  <div className="min-w-0">
                    <div className="truncate">{l.title[locale]}</div>
                    <div className="mt-0.5 text-[10px] font-medium text-amber-700 dark:text-amber-300">
                      {t.dashboard.recommendationsTitle}: {t.workspace.modes[l.recommendedMode]}
                    </div>
                  </div>
                  <TrendingUp className="h-4 w-4 text-amber-600 shrink-0 ms-2" />
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold text-[var(--fg-primary)]">
            {t.dashboard.lecturesTitle}
          </h2>
          <div className="flex gap-1.5 overflow-x-auto pb-1 overscroll-contain">
            <button
              type="button"
              onClick={() => setSelectedCourseId("all")}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                selectedCourseId === "all"
                  ? "brand-gradient text-white"
                  : "subtle-surface text-[var(--fg-secondary)]"
              }`}
            >
              {t.dashboard.allCourses}
            </button>
            {courses.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCourseId(c.id)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  selectedCourseId === c.id
                    ? "brand-gradient text-white"
                    : "subtle-surface text-[var(--fg-secondary)]"
                }`}
              >
                {c.code}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredLectures.map((lec) => {
            const course = courses.find((c) => c.id === lec.courseId);
            const Icon =
              lec.sourceType === "PPT"
                ? Presentation
                : lec.sourceType === "VIDEO"
                  ? Video
                  : FileText;

            return (
              <div
                key={lec.id}
                className="card-surface flex flex-col justify-between rounded-2xl p-5 space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white"
                      style={{ backgroundColor: course?.color ?? "#0F766E" }}
                    >
                      <BookOpen className="h-3 w-3" />
                      {course?.code ?? "CS"}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--fg-muted)]">
                      <Icon className="h-3.5 w-3.5" />
                      {lec.sourceType}
                    </span>
                  </div>

                  <h3 className="font-display text-base font-bold leading-snug text-[var(--fg-primary)]">
                    {lec.title[locale]}
                  </h3>

                  <p className="rounded-xl bg-[var(--accent-soft)] px-3 py-2 text-[11px] leading-relaxed text-[var(--fg-primary)]">
                    <Sparkles className="inline h-3 w-3 text-[var(--accent-primary)] me-1" />
                    {t.workspace.suggestedBanner}{" "}
                    <span className="font-bold text-[var(--accent-primary)]">
                      {t.workspace.modes[lec.recommendedMode]}
                    </span>
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3">
                  <span className="text-[11px] text-[var(--fg-muted)]">
                    {lec.durationOrPages}
                  </span>
                  <button
                    type="button"
                    onClick={() => openLecture(lec.id)}
                    className="inline-flex min-h-[36px] items-center rounded-xl brand-gradient px-4 text-xs font-semibold text-white hover:opacity-95"
                  >
                    {t.dashboard.openStudy}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <ModalPortal
        open={courseModalOpen}
        onClose={() => setCourseModalOpen(false)}
        title={t.dashboard.addCourse}
      >
        <form onSubmit={handleSaveCourse} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
              {t.dashboard.courseName}
            </label>
            <input
              type="text"
              required
              value={cTitle}
              onChange={(e) => setCTitle(e.target.value)}
              className="h-11 w-full rounded-xl subtle-surface px-3.5 text-sm text-[var(--fg-primary)] focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
                {t.dashboard.courseCode}
              </label>
              <input
                type="text"
                dir="ltr"
                value={cCode}
                onChange={(e) => setCCode(e.target.value)}
                placeholder="CS302"
                className="h-11 w-full rounded-xl subtle-surface px-3 text-sm text-[var(--fg-primary)] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
                {t.dashboard.instructor}
              </label>
              <input
                type="text"
                value={cInst}
                onChange={(e) => setCInst(e.target.value)}
                className="h-11 w-full rounded-xl subtle-surface px-3 text-sm text-[var(--fg-primary)] focus:outline-none"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setCourseModalOpen(false)}
              className="h-10 rounded-xl subtle-surface px-4 text-xs font-semibold text-[var(--fg-secondary)]"
            >
              {t.dashboard.cancel}
            </button>
            <button
              type="submit"
              className="h-10 rounded-xl brand-gradient px-5 text-xs font-semibold text-white"
            >
              {t.dashboard.saveCourse}
            </button>
          </div>
        </form>
      </ModalPortal>

      <ModalPortal
        open={uploadModalOpen}
        onClose={() => setUploadModalOpen(false)}
        title={t.dashboard.uploadLecture}
      >
        <form onSubmit={handleUpload} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
              {t.dashboard.lectureTitle}
            </label>
            <input
              type="text"
              required
              value={uTitle}
              onChange={(e) => setUTitle(e.target.value)}
              className="h-11 w-full rounded-xl subtle-surface px-3.5 text-sm text-[var(--fg-primary)] focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
                {t.dashboard.selectCourse}
              </label>
              <select
                value={uCourseId}
                onChange={(e) => setUCourseId(e.target.value)}
                className="h-11 w-full rounded-xl subtle-surface px-3 text-xs text-[var(--fg-primary)] focus:outline-none"
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.code} — {c.title[locale]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
                {t.dashboard.fileType}
              </label>
              <select
                value={uType}
                onChange={(e) => setUType(e.target.value as "PDF" | "PPT" | "VIDEO")}
                className="h-11 w-full rounded-xl subtle-surface px-3 text-xs text-[var(--fg-primary)] focus:outline-none"
              >
                <option value="PDF">PDF</option>
                <option value="PPT">PPT / PPTX</option>
                <option value="VIDEO">VIDEO (MP4)</option>
              </select>
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
              {t.dashboard.uploadHint}
            </label>
            <input
              type="file"
              accept=".pdf,.ppt,.pptx,.txt,.md,.mp4,.mov,.mp3"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) {
                  setUFile(f.name);
                  setUFileObj(f);
                  if (!uTitle) setUTitle(f.name.replace(/\.(pdf|ppt|pptx|txt|md|mp4|mov|mp3)$/i, ""));
                  const lower = f.name.toLowerCase();
                  if (lower.endsWith(".ppt") || lower.endsWith(".pptx")) setUType("PPT");
                  else if (lower.endsWith(".mp4") || lower.endsWith(".mov") || lower.endsWith(".mp3")) setUType("VIDEO");
                  else setUType("PDF");
                }
              }}
              className="block w-full rounded-xl subtle-surface p-2.5 text-xs text-[var(--fg-secondary)]"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
              {locale === "ar"
                ? "أو الصق نص المحاضرة مباشرة للتحليل الفوري:"
                : "Or paste lecture text directly:"}
            </label>
            <textarea
              rows={4}
              value={uRawText}
              onChange={(e) => setURawText(e.target.value)}
              placeholder={
                locale === "ar"
                  ? "الصق فقرات المحاضرة أو السلايدات هنا..."
                  : "Paste your lecture paragraphs or slides here..."
              }
              className="w-full rounded-xl subtle-surface p-3 text-xs text-[var(--fg-primary)] focus:outline-none"
            />
          </div>

          {uError && (
            <div className="space-y-2 rounded-xl border border-amber-500/35 bg-amber-500/10 p-3 text-xs text-amber-700 dark:text-amber-300">
              <p className="font-semibold">{uError}</p>
              <button
                type="button"
                onClick={() => {
                  setUploadModalOpen(false);
                  navigate("pricing");
                }}
                className="font-bold underline"
              >
                {t.dashboard.upgradeNow}
              </button>
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setUploadModalOpen(false)}
              className="h-10 rounded-xl subtle-surface px-4 text-xs font-semibold text-[var(--fg-secondary)]"
            >
              {t.dashboard.cancel}
            </button>
            <button
              type="submit"
              disabled={uLoading}
              className="h-10 rounded-xl brand-gradient px-5 text-xs font-semibold text-white disabled:opacity-60"
            >
              {uLoading
                ? locale === "ar"
                  ? "جاري استخراج النص وتحليل المحاضرة..."
                  : "Extracting & analyzing..."
                : t.dashboard.startAnalysis}
            </button>
          </div>
        </form>
      </ModalPortal>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {uLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="no-print fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md"
                role="dialog"
                aria-modal="true"
                aria-label="Analysis in progress"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  className="card-surface w-full max-w-md rounded-3xl p-6 sm:p-7 shadow-2xl space-y-5"
                >
                  <div className="flex items-center gap-4">
                    <motion.div
                      animate={{ rotate: analysisStep >= 4 ? 0 : 360 }}
                      transition={{ duration: 2.2, repeat: analysisStep >= 4 ? 0 : Infinity, ease: "linear" }}
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl brand-gradient text-white shadow-lg"
                    >
                      {analysisStep >= 4 ? (
                        <CheckCircle2 className="h-6 w-6" />
                      ) : (
                        <Sparkles className="h-6 w-6" />
                      )}
                    </motion.div>
                    <div className="min-w-0">
                      <h3 className="font-display text-base sm:text-lg font-bold text-[var(--fg-primary)]">
                        {analysisStep >= 4
                          ? locale === "ar"
                            ? "جهزت محاضرتك! جاري فتحها..."
                            : "Lecture ready — opening now!"
                          : locale === "ar"
                            ? "يوفو قاعد يحلل محاضرتك..."
                            : "Youfo is analyzing your lecture..."}
                      </h3>
                      <p className="truncate text-xs text-[var(--fg-muted)]">{uTitle || uFile}</p>
                    </div>
                  </div>

                  <div className="h-1.5 w-full overflow-hidden rounded-full subtle-surface">
                    <motion.div
                      className="h-full origin-left rtl:origin-right rounded-full brand-gradient"
                      initial={{ scaleX: 0.08 }}
                      animate={{ scaleX: Math.min(1, (analysisStep + 1) / 5) }}
                      transition={{ duration: 0.45 }}
                    />
                  </div>

                  <div className="space-y-2.5">
                    {(locale === "ar"
                      ? [
                          "استخراج النص من الملف",
                          "تحليل الأفكار والمفاهيم الأساسية",
                          "بناء المخرجات الستة (ملخص، شرح، أمثلة، خريطة، بطاقات، اختبار)",
                          "تخصيص التوصيات التكيفية على مستواك",
                        ]
                      : [
                          "Extracting text from file",
                          "Analyzing core concepts",
                          "Building all 6 study outputs",
                          "Tailoring adaptive recommendations",
                        ]
                    ).map((label, idx) => {
                      const done = analysisStep > idx;
                      const active = analysisStep === idx;
                      return (
                        <div
                          key={idx}
                          className={`flex items-center gap-3 rounded-2xl border px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                            done
                              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300"
                              : active
                                ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--fg-primary)]"
                                : "subtle-surface text-[var(--fg-muted)] opacity-65"
                          }`}
                        >
                          {done ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                          ) : active ? (
                            <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[var(--accent-primary)]" />
                          ) : (
                            <span className="h-4 w-4 shrink-0 rounded-full border border-[var(--border-strong)]" />
                          )}
                          <span>{label}</span>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </main>
  );
}
