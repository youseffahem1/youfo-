"use client";

import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  CloudUpload,
  Crown,
  PlayCircle,
  Sun,
  Target,
  Trophy,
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
    adminAuthed,
    navigate,
  } = useSystem();
  const isUnlimited = adminAuthed || currentUser?.role === "admin";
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
          setUError(data.error || "تعذر تحليل الملف. تأكد أن الملف نصي أو الصق النص مباشرة.");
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

  const firstName = currentUser?.name.split(" ")[0] ?? "";
  const ar = locale === "ar";
  const Arrow = ar ? ArrowLeft : ArrowRight;
  const mascot = studentGender === "female" ? "/images/mascots/sara-tutor.jpg" : "/images/mascots/fahad-coach.jpg";
  const quotaPct = limit > 0 ? remaining / limit : 0;
  const hour = new Date().getHours();
  const timeGreeting = ar
    ? hour < 12
      ? "صباح الخير"
      : hour < 18
        ? "مساء النور"
        : "مساء الخير"
    : hour < 12
      ? "Good morning"
      : hour < 18
        ? "Good afternoon"
        : "Good evening";
  const continueLecture = weaknesses[0] ?? lectures[0];

  const openUpload = () => {
    setUCourseId(courses[0]?.id ?? "");
    setUError("");
    setUploadModalOpen(true);
  };

  const stats = [
    { label: t.dashboard.totalLectures, value: `${lectures.length}`, Icon: BookOpen, tone: "text-teal-500 bg-teal-500/12", bar: Math.min(1, lectures.length / 10) },
    { label: t.dashboard.avgScore, value: `${avgScore}%`, Icon: Target, tone: "text-emerald-500 bg-emerald-500/12", bar: avgScore / 100 },
    { label: t.dashboard.quizzesTaken, value: `${attempts.length}`, Icon: Trophy, tone: "text-amber-500 bg-amber-500/12", bar: Math.min(1, attempts.length / 10) },
    { label: t.dashboard.aiRemaining, value: isUnlimited ? "∞" : `${remaining}/${limit}`, Icon: Zap, tone: "text-sky-500 bg-sky-500/12", bar: isUnlimited ? 1 : quotaPct },
  ];

  const fadeUp = (i: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: 0.05 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <main className="relative z-10 mx-auto w-full min-w-0 max-w-7xl px-3 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-5 sm:space-y-7">
      <motion.section
        {...fadeUp(0)}
        className={`relative overflow-hidden rounded-[28px] p-5 sm:p-8 text-white ${
          isSara
            ? "bg-gradient-to-br from-[#2a1033] via-[#1a0f2e] to-[#0b1120] border border-amber-400/30"
            : "bg-gradient-to-br from-[#062a2a] via-[#0b1a2e] to-[#0b1120] border border-teal-500/20"
        }`}
      >
        <div className={`yf-aurora pointer-events-none absolute -top-24 -end-16 h-72 w-72 rounded-full ${isSara ? "bg-pink-500/30" : "bg-teal-500/30"}`} />
        <div className="yf-aurora pointer-events-none absolute -bottom-28 start-10 h-64 w-64 rounded-full bg-blue-600/25" style={{ animationDelay: "-7s" }} />

        <div className="relative flex items-center gap-4 sm:gap-6">
          <div className="min-w-0 flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold backdrop-blur">
                <Sun className="h-3.5 w-3.5 text-amber-300" />
                {timeGreeting}
              </span>
              {isSara && (
                <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-400 to-pink-500 px-3 py-1 text-[11px] font-bold text-white shadow-lg">
                  <Crown className="h-3.5 w-3.5" />
                  VIP • سارة
                </span>
              )}
            </div>
            <h1 className="font-display text-[1.45rem] sm:text-4xl font-extrabold leading-snug">
              {currentUser
                ? ar
                  ? isSara
                    ? `هلا بالملكة ${firstName} 👑`
                    : pickGender(studentGender, `هلا ${firstName}، جاهز تفرم اليوم؟ 🔥`, `هلا ${firstName}، جاهزة تفرمين اليوم؟ ✨`)
                  : `${timeGreeting}, ${firstName}`
                : t.dashboard.title}
            </h1>
            <p className="max-w-xl text-xs sm:text-sm leading-relaxed text-slate-300">
              {isSara
                ? "ما شاء الله عليك يا سارة — ذكاء وذوق وهمة تفتح النفس، يوفو فخور إنه يساعدك اليوم!"
                : t.dashboard.subtitle}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={openUpload}
                className="yf-shine inline-flex min-h-[46px] items-center gap-2 rounded-2xl bg-white px-5 text-xs sm:text-sm font-bold text-slate-900 shadow-lg active:scale-[0.98] transition-transform"
              >
                <Upload className="h-4 w-4" />
                {t.dashboard.uploadLecture}
              </button>
              <button
                type="button"
                onClick={() => setCourseModalOpen(true)}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-4 text-xs sm:text-sm font-semibold backdrop-blur hover:bg-white/15"
              >
                <FolderPlus className="h-4 w-4 text-teal-300" />
                {t.dashboard.addCourse}
              </button>
            </div>
          </div>

          <div className="relative hidden min-[420px]:block shrink-0">
            <div className={`absolute inset-0 rounded-full blur-xl ${isSara ? "bg-pink-500/40" : "bg-teal-400/35"}`} />
            <motion.img
              src={mascot}
              alt=""
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative h-20 w-20 sm:h-32 sm:w-32 rounded-full border-2 border-white/20 object-cover shadow-2xl"
              draggable={false}
            />
            <span className="absolute bottom-1 end-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#0b1120] bg-emerald-400" />
          </div>
        </div>
      </motion.section>

      <section className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
        {stats.map(({ label, value, Icon, tone, bar }, i) => (
          <motion.div
            key={label}
            {...fadeUp(i + 1)}
            whileHover={{ y: -3 }}
            className="card-surface min-w-0 rounded-3xl p-4 sm:p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl ${tone}`}>
                <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
              </span>
              <span className="font-display text-xl sm:text-3xl font-extrabold text-[var(--fg-primary)] tabular-nums">{value}</span>
            </div>
            <div className="mt-3 truncate text-[11px] sm:text-xs font-semibold text-[var(--fg-muted)]">{label}</div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: Math.max(0.04, bar) }}
                transition={{ delay: 0.3 + i * 0.08, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="h-full origin-left rtl:origin-right rounded-full brand-gradient"
              />
            </div>
          </motion.div>
        ))}
      </section>

      {continueLecture && (
        <motion.button
          {...fadeUp(5)}
          type="button"
          onClick={() => openLecture(continueLecture.id, continueLecture.recommendedMode)}
          className="group relative flex w-full min-w-0 items-center gap-3 sm:gap-4 overflow-hidden rounded-3xl border border-teal-500/30 bg-gradient-to-r from-teal-500/10 via-[var(--bg-surface)] to-blue-500/10 p-4 sm:p-5 text-start"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl brand-gradient text-white shadow-lg">
            <PlayCircle className="h-6 w-6" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-bold text-[var(--accent-primary)]">
              {ar ? "يوفو يقترح عليك تكمل هنا" : "Youfo suggests continuing here"}
            </div>
            <div className="truncate font-display text-sm sm:text-base font-bold text-[var(--fg-primary)]">
              {continueLecture.title[locale]}
            </div>
            <div className="truncate text-[11px] text-[var(--fg-muted)]">
              {t.workspace.suggestedBanner} {t.workspace.modes[continueLecture.recommendedMode]}
            </div>
          </div>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--bg-subtle)] text-[var(--fg-primary)] transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
            <Arrow className="h-4 w-4" />
          </span>
        </motion.button>
      )}

      <section className="grid gap-3 sm:gap-4 lg:grid-cols-2">
        <motion.div {...fadeUp(6)} className="card-surface min-w-0 rounded-3xl p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-[var(--fg-primary)]">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-500">
                <CheckCircle2 className="h-4 w-4" />
              </span>
              {t.dashboard.strengthsTitle}
            </div>
            <span className="rounded-full bg-emerald-500/12 px-2.5 py-0.5 text-[11px] font-bold text-emerald-500 tabular-nums">{strengths.length}</span>
          </div>
          {strengths.length === 0 ? (
            <p className="rounded-2xl bg-[var(--bg-subtle)] p-4 text-xs text-[var(--fg-muted)]">{t.dashboard.noStrength}</p>
          ) : (
            <div className="space-y-2">
              {strengths.map((l) => {
                const sc = l.lastScore ?? 90;
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => openLecture(l.id, "flashcards")}
                    className="block w-full rounded-2xl subtle-surface px-3.5 py-3 text-start hover:border-emerald-500/40 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[var(--fg-primary)]">
                      <span className="truncate">{l.title[locale]}</span>
                      <span className="shrink-0 font-mono text-emerald-500 tabular-nums">{sc}%</span>
                    </div>
                    <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[var(--bg-base)]">
                      <div className="h-full rounded-full bg-emerald-500" style={{ width: `${sc}%` }} />
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </motion.div>

        <motion.div {...fadeUp(7)} className="card-surface min-w-0 rounded-3xl p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-[var(--fg-primary)]">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500/12 text-amber-500">
                <AlertTriangle className="h-4 w-4" />
              </span>
              {t.dashboard.weaknessesTitle}
            </div>
            <span className="rounded-full bg-amber-500/12 px-2.5 py-0.5 text-[11px] font-bold text-amber-500 tabular-nums">{weaknesses.length}</span>
          </div>
          {weaknesses.length === 0 ? (
            <p className="rounded-2xl bg-[var(--bg-subtle)] p-4 text-xs text-[var(--fg-muted)]">{t.dashboard.noWeakness}</p>
          ) : (
            <div className="space-y-2">
              {weaknesses.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => openLecture(l.id, l.recommendedMode)}
                  className="flex w-full items-center gap-3 rounded-2xl border border-amber-500/25 bg-amber-500/[0.06] px-3.5 py-3 text-start hover:border-amber-500/50 transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-semibold text-[var(--fg-primary)]">{l.title[locale]}</div>
                    <div className="mt-0.5 truncate text-[11px] font-medium text-amber-600 dark:text-amber-300">
                      {ar ? "راجعها بـ" : "Review via"} {t.workspace.modes[l.recommendedMode]}
                    </div>
                  </div>
                  <TrendingUp className="h-4 w-4 shrink-0 text-amber-500" />
                </button>
              ))}
            </div>
          )}
        </motion.div>
      </section>

      <section className="space-y-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--fg-primary)]">{t.dashboard.lecturesTitle}</h2>
            <span className="text-xs font-semibold text-[var(--fg-muted)] tabular-nums">
              {filteredLectures.length} {ar ? "محاضرة" : "lectures"}
            </span>
          </div>
          <div className="-mx-3 px-3 sm:mx-0 sm:px-0 flex gap-1.5 overflow-x-auto overscroll-x-contain pb-1 [scrollbar-width:none]">
            {[{ id: "all", label: t.dashboard.allCourses }, ...courses.map((c) => ({ id: c.id, label: c.code }))].map((opt) => {
              const active = selectedCourseId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedCourseId(opt.id)}
                  className={`relative shrink-0 min-h-[40px] rounded-full px-4 text-xs font-bold transition-colors ${
                    active ? "text-white" : "subtle-surface text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="course-pill"
                      className="absolute inset-0 rounded-full brand-gradient shadow-md"
                      transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    />
                  )}
                  <span className="relative">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {filteredLectures.length === 0 ? (
          <button
            type="button"
            onClick={openUpload}
            className="flex w-full flex-col items-center gap-3 rounded-3xl border-2 border-dashed border-[var(--border-strong)] p-10 text-center hover:border-[var(--accent-primary)] transition-colors"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
              <Upload className="h-6 w-6" />
            </span>
            <span className="text-sm font-bold text-[var(--fg-primary)]">
              {ar ? "ما فيه محاضرات هنا — ارفع أول وحدة!" : "No lectures here — upload your first!"}
            </span>
          </button>
        ) : (
          <div className="grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredLectures.map((lec, i) => {
                const course = courses.find((c) => c.id === lec.courseId);
                const color = course?.color ?? "#0F766E";
                const Icon = lec.sourceType === "PPT" ? Presentation : lec.sourceType === "VIDEO" ? Video : FileText;
                return (
                  <motion.button
                    layout
                    key={lec.id}
                    type="button"
                    initial={{ opacity: 0, y: 16, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ delay: Math.min(i, 6) * 0.04, type: "spring", stiffness: 320, damping: 30 }}
                    whileHover={{ y: -4 }}
                    onClick={() => openLecture(lec.id)}
                    className="group card-surface relative flex min-w-0 flex-col overflow-hidden rounded-3xl text-start"
                  >
                    <div className="relative h-20 overflow-hidden" style={{ background: `linear-gradient(135deg, ${color}, ${color}55)` }}>
                      <div className="absolute inset-0 yf-grid-bg opacity-30" />
                      <Icon className="absolute -bottom-3 end-3 h-20 w-20 text-white/15 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6" />
                      <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full bg-black/25 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur">
                          <BookOpen className="h-3 w-3" />
                          {course?.code ?? "CS"}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-black/25 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur">
                          <Icon className="h-3 w-3" />
                          {lec.sourceType}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
                      <h3 className="line-clamp-2 font-display text-[15px] font-bold leading-snug text-[var(--fg-primary)]">
                        {lec.title[locale]}
                      </h3>
                      <div className="inline-flex w-fit max-w-full items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent-primary)]">
                        <Sparkles className="h-3 w-3 shrink-0" />
                        <span className="truncate">{t.workspace.modes[lec.recommendedMode]}</span>
                      </div>
                      {typeof lec.lastScore === "number" && (
                        <div className="space-y-1">
                          <div className="flex justify-between text-[10px] font-semibold text-[var(--fg-muted)]">
                            <span>{ar ? "آخر نتيجة" : "Last score"}</span>
                            <span className="tabular-nums">{lec.lastScore}%</span>
                          </div>
                          <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                            <div className="h-full rounded-full brand-gradient" style={{ width: `${lec.lastScore}%` }} />
                          </div>
                        </div>
                      )}
                      <div className="mt-auto flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3">
                        <span className="inline-flex items-center gap-1 text-[11px] text-[var(--fg-muted)]">
                          <Clock className="h-3.5 w-3.5" />
                          {lec.durationOrPages}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent-primary)]">
                          {t.dashboard.openStudy}
                          <Arrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </section>

      <ModalPortal
        open={courseModalOpen}
        onClose={() => setCourseModalOpen(false)}
        title={t.dashboard.addCourse}
      >
        <form onSubmit={handleSaveCourse} className="space-y-4 min-w-0">
          <div className="min-w-0">
            <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
              {t.dashboard.courseName}
            </label>
            <input
              type="text"
              required
              value={cTitle}
              onChange={(e) => setCTitle(e.target.value)}
              placeholder={locale === "ar" ? "مثال: هياكل البيانات والخوارزميات" : "e.g. Data Structures"}
              className="h-12 w-full min-w-0 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 px-4 text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)]/70 transition-colors focus:border-[var(--accent-primary)] focus:bg-[var(--bg-surface)] focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 min-w-0">
            <div className="min-w-0">
              <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
                {t.dashboard.courseCode}
              </label>
              <input
                type="text"
                dir="ltr"
                value={cCode}
                onChange={(e) => setCCode(e.target.value)}
                placeholder="CS302"
                className="h-12 w-full min-w-0 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 px-4 text-sm text-start text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)]/70 transition-colors focus:border-[var(--accent-primary)] focus:bg-[var(--bg-surface)] focus:outline-none"
              />
            </div>
            <div className="min-w-0">
              <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
                {t.dashboard.instructor}
              </label>
              <input
                type="text"
                value={cInst}
                onChange={(e) => setCInst(e.target.value)}
                placeholder={locale === "ar" ? "د. أحمد العتيبي" : "Dr. Ahmed"}
                className="h-12 w-full min-w-0 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 px-4 text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)]/70 transition-colors focus:border-[var(--accent-primary)] focus:bg-[var(--bg-surface)] focus:outline-none"
              />
            </div>
          </div>
          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setCourseModalOpen(false)}
              className="min-h-[46px] w-full sm:w-auto rounded-2xl subtle-surface px-5 text-xs sm:text-sm font-semibold text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
            >
              {t.dashboard.cancel}
            </button>
            <button
              type="submit"
              className="min-h-[46px] w-full sm:w-auto rounded-2xl brand-gradient px-6 text-xs sm:text-sm font-bold text-white shadow-sm hover:opacity-95"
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
        <form onSubmit={handleUpload} className="space-y-4 min-w-0">
          <div className="min-w-0">
            <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
              {t.dashboard.lectureTitle}
            </label>
            <input
              type="text"
              required
              value={uTitle}
              onChange={(e) => setUTitle(e.target.value)}
              placeholder={locale === "ar" ? "مثال: مقدمة في تحليل الخوارزميات" : "e.g. Intro to Algorithms"}
              className="h-12 w-full min-w-0 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 px-4 text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)]/70 transition-colors focus:border-[var(--accent-primary)] focus:bg-[var(--bg-surface)] focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 min-w-0">
            <div className="min-w-0">
              <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
                {t.dashboard.selectCourse}
              </label>
              <select
                value={uCourseId}
                onChange={(e) => setUCourseId(e.target.value)}
                className="h-12 w-full min-w-0 truncate rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 px-3.5 text-xs sm:text-sm text-[var(--fg-primary)] transition-colors focus:border-[var(--accent-primary)] focus:bg-[var(--bg-surface)] focus:outline-none"
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.code} — {c.title[locale]}
                  </option>
                ))}
              </select>
            </div>
            <div className="min-w-0">
              <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
                {t.dashboard.fileType}
              </label>
              <select
                value={uType}
                onChange={(e) => setUType(e.target.value as "PDF" | "PPT" | "VIDEO")}
                className="h-12 w-full min-w-0 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 px-3.5 text-xs sm:text-sm text-[var(--fg-primary)] transition-colors focus:border-[var(--accent-primary)] focus:bg-[var(--bg-surface)] focus:outline-none"
              >
                <option value="PDF">PDF</option>
                <option value="PPT">PPT / PPTX</option>
                <option value="VIDEO">VIDEO (MP4)</option>
              </select>
            </div>
          </div>
          <div className="min-w-0">
            <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
              {t.dashboard.uploadHint}
            </label>
            <label
              className={`flex min-h-[126px] w-full min-w-0 cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-5 text-center transition-colors ${
                uFileObj
                  ? "border-emerald-500/50 bg-emerald-500/8"
                  : "border-[var(--border-strong)] bg-[var(--bg-subtle)]/40 hover:border-[var(--accent-primary)] hover:bg-[var(--accent-soft)]"
              }`}
            >
              <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${uFileObj ? "bg-emerald-500/15 text-emerald-500" : "bg-[var(--accent-soft)] text-[var(--accent-primary)]"}`}>
                {uFileObj ? <CheckCircle2 className="h-6 w-6" /> : <CloudUpload className="h-6 w-6" />}
              </span>
              <span className="max-w-full truncate px-2 text-xs sm:text-sm font-bold text-[var(--fg-primary)]">
                {uFileObj ? uFileObj.name : locale === "ar" ? "اضغط واختر ملف المحاضرة" : "Tap to choose a lecture file"}
              </span>
              <span className="text-[11px] text-[var(--fg-muted)]">PDF • PPTX • MP4 • MP3 • TXT</span>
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
                className="sr-only"
              />
            </label>
          </div>
          <div className="min-w-0">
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
              className="w-full min-w-0 resize-y rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 p-3.5 text-xs sm:text-sm leading-relaxed text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)]/70 transition-colors focus:border-[var(--accent-primary)] focus:bg-[var(--bg-surface)] focus:outline-none"
            />
          </div>

          {uError && (
            <div className="space-y-2 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs text-amber-700 dark:text-amber-300">
              <p className="font-semibold leading-relaxed">{uError}</p>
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

          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setUploadModalOpen(false)}
              className="min-h-[46px] w-full sm:w-auto rounded-2xl subtle-surface px-5 text-xs sm:text-sm font-semibold text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
            >
              {t.dashboard.cancel}
            </button>
            <button
              type="submit"
              disabled={uLoading}
              className="min-h-[46px] w-full sm:w-auto rounded-2xl brand-gradient px-6 text-xs sm:text-sm font-bold text-white shadow-sm hover:opacity-95 disabled:opacity-60"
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
                className="no-print fixed inset-0 z-[120] flex items-center justify-center bg-[#040914]/82 p-4 backdrop-blur-xl"
                role="dialog"
                aria-modal="true"
                aria-label="Analysis in progress"
              >
                <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
                  <div className="yf-aurora absolute top-1/4 start-1/4 h-80 w-80 rounded-full bg-teal-500/28" />
                  <div className="yf-aurora absolute bottom-1/4 end-1/4 h-72 w-72 rounded-full bg-blue-600/28" style={{ animationDelay: "-5s" }} />
                </div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 12 }}
                  transition={{ type: "spring", stiffness: 280, damping: 26 }}
                  className="relative w-full max-w-md overflow-hidden rounded-[32px] border border-teal-400/30 bg-[#071122]/80 p-6 sm:p-8 text-white shadow-[0_30px_90px_rgba(20,184,166,0.3)] backdrop-blur-2xl space-y-5"
                >
                  {/* Neon Glowing Character Stage */}
                  <div className="relative mx-auto flex h-44 w-44 items-center justify-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 rounded-full border border-dashed border-teal-400/50"
                    />
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-3 rounded-full border-2 border-transparent border-t-teal-300 border-b-blue-400 shadow-[0_0_24px_rgba(45,212,191,0.45)]"
                    />
                    <motion.div
                      animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.75, 0.45] }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute inset-5 rounded-full bg-gradient-to-tr from-teal-400/45 to-blue-500/45 blur-xl"
                    />
                    <motion.div
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                      className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-teal-300/70 shadow-[0_0_32px_rgba(45,212,191,0.55)]"
                    >
                      <img
                        src="/images/landing/saudi-neon-art.jpg"
                        alt="Youfo analyzing"
                        className="h-full w-full object-cover object-top"
                        draggable={false}
                      />
                      <motion.div
                        animate={{ y: ["-100%", "140%"] }}
                        transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
                        className="pointer-events-none absolute inset-x-0 h-8 bg-gradient-to-b from-transparent via-teal-300/45 to-transparent"
                      />
                    </motion.div>
                    {analysisStep >= 4 && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute bottom-2 end-2 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-400 text-slate-950 shadow-[0_0_20px_rgba(52,211,153,0.7)]"
                      >
                        <CheckCircle2 className="h-5 w-5" />
                      </motion.span>
                    )}
                  </div>

                  <div className="text-center space-y-1">
                    <h3 className="font-display text-lg sm:text-xl font-extrabold">
                      {analysisStep >= 4
                        ? locale === "ar"
                          ? "جهزت محاضرتك بتلخيص شامل! ✨"
                          : "Ready — opening your deep kit!"
                        : locale === "ar"
                          ? "يوفو قاعد يفكّك ويحلل محاضرتك..."
                          : "Youfo is decoding your lecture..."}
                    </h3>
                    <p className="truncate text-xs text-teal-200/80">{uTitle || uFile}</p>
                  </div>

                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className="h-full origin-left rtl:origin-right rounded-full bg-gradient-to-r from-teal-300 via-cyan-400 to-blue-500 shadow-[0_0_16px_rgba(45,212,191,0.8)]"
                      initial={{ scaleX: 0.08 }}
                      animate={{ scaleX: Math.min(1, (analysisStep + 1) / 5) }}
                      transition={{ duration: 0.45 }}
                    />
                  </div>

                  <div className="space-y-2">
                    {(locale === "ar"
                      ? [
                          "استخراج كامل النص والمفاهيم من الملف",
                          "تفكيك الأفكار الرئيسية والربط بينها",
                          "كتابة تلخيص عميق + 6 مخرجات تفاعلية",
                          "تخصيص التوصيات التكيفية على مستواك",
                        ]
                      : [
                          "Extracting full text & structure",
                          "Mapping core concepts & links",
                          "Building deep summary + 6 study kits",
                          "Tailoring adaptive recommendations",
                        ]
                    ).map((label, idx) => {
                      const done = analysisStep > idx;
                      const active = analysisStep === idx;
                      return (
                        <div
                          key={idx}
                          className={`flex items-center gap-3 rounded-2xl border px-3.5 py-2.5 text-xs font-semibold backdrop-blur-md transition-colors ${
                            done
                              ? "border-emerald-400/35 bg-emerald-500/15 text-emerald-200"
                              : active
                                ? "border-teal-400/55 bg-teal-500/20 text-white shadow-[0_0_16px_rgba(45,212,191,0.2)]"
                                : "border-white/10 bg-white/[0.04] text-slate-400"
                          }`}
                        >
                          {done ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
                          ) : active ? (
                            <Loader2 className="h-4 w-4 shrink-0 animate-spin text-teal-300" />
                          ) : (
                            <span className="h-4 w-4 shrink-0 rounded-full border border-white/25" />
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
