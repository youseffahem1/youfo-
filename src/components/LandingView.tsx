"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bot,
  CheckCircle2,
  Cpu,
  FileDown,
  FileText,
  GraduationCap,
  HelpCircle,
  Layers,
  Lightbulb,
  Network,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { useSystem } from "@/context/SystemContext";
import { getDict } from "@/lib/i18n";

const REEL_SLIDES = [
  {
    id: "upload",
    label: { ar: "رفع المحاضرة", en: "Upload Lecture" },
    title: { ar: "ارفع PDF أو PPTX أو فيديو بضغطة واحدة", en: "Drop PDF, PPTX, or Video in One Tap" },
    desc: {
      ar: "يقرأ النظام محتوى ملفك الفعلي ويستخرج الأفكار والمفاهيم الأساسية خلال ثوانٍ.",
      en: "Reads your real file contents and extracts key academic concepts in seconds.",
    },
    badge: "01 / 04",
    Icon: FileText,
    color: "#0F766E",
  },
  {
    id: "outputs",
    label: { ar: "6 مخرجات ذكية", en: "6 Smart Outputs" },
    title: { ar: "ملخص + شرح تفصيلي + أمثلة + خريطة ذهنية", en: "Summary, Detailed Guide, Cases & Mind Map" },
    desc: {
      ar: "نفس المحاضرة تتحوّل فوراً إلى ست صيغ تفاعلية تتكيّف مع مستواك وأسلوبك.",
      en: "The same lecture transforms into six interactive study views tailored to you.",
    },
    badge: "02 / 04",
    Icon: Network,
    color: "#2563EB",
  },
  {
    id: "quiz",
    label: { ar: "اختبار وتحليل", en: "Quiz & Analytics" },
    title: { ar: "يكتشف نقاط قوتك وضعفك ويحدّث توصياته", en: "Finds Strengths & Weaknesses Automatically" },
    desc: {
      ar: "كل اختبار تحلّه يُحدّث خطتك تلقائياً ويوجهك للأسلوب الأفضل لرفع إتقانك.",
      en: "Every quiz updates your adaptive recommendation as your mastery grows.",
    },
    badge: "03 / 04",
    Icon: TrendingUp,
    color: "#059669",
  },
  {
    id: "assistant",
    label: { ar: "مساعد مقيد بالمحتوى", en: "Grounded Assistant" },
    title: { ar: "اسأل «يوفو» ويجاوبك من نفس المحاضرة", en: "Ask Anything Grounded in Your Lecture" },
    desc: {
      ar: "شرح مبسط بلهجتك، أمثلة إضافية، وأسئلة مراجعة بدون تشتيت خارج المنهج.",
      en: "Clear answers, analogies, and exam traps pulled directly from your slides.",
    },
    badge: "04 / 04",
    Icon: Bot,
    color: "#0284C7",
  },
];

export function LandingView() {
  const { locale, dir, navigate, loginDemo } = useSystem();
  const t = getDict(locale);
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  const [reelIdx, setReelIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (playing) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [playing]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setReelIdx((prev) => (prev + 1) % REEL_SLIDES.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [playing]);

  const activeSlide = REEL_SLIDES[reelIdx];
  const stepIcons = [GraduationCap, Layers, TrendingUp];
  const outputChips = [
    { label: t.workspace.modes.summary, Icon: FileText },
    { label: t.workspace.modes.detailed, Icon: BookOpen },
    { label: t.workspace.modes.examples, Icon: Lightbulb },
    { label: t.workspace.modes.mindmap, Icon: Network },
    { label: t.workspace.modes.quiz, Icon: HelpCircle },
    { label: t.workspace.modes.flashcards, Icon: Layers },
  ];

  return (
    <main className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24 pt-8 sm:pt-14 space-y-20 sm:space-y-28">
      <section className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6 space-y-6 text-center lg:text-start">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full card-surface px-4 py-1.5 text-xs font-semibold text-[var(--accent-primary)] shadow-sm"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{t.landing.badge}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className={`font-display text-3xl sm:text-5xl font-bold text-[var(--fg-primary)] ${
              locale === "ar" ? "leading-[1.45]" : "leading-[1.16]"
            }`}
          >
            <span className="block py-1 brand-text-gradient">{t.landing.title}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto lg:mx-0 max-w-xl text-sm sm:text-base leading-loose text-[var(--fg-secondary)]"
          >
            {t.landing.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1"
          >
            <button
              type="button"
              onClick={() => navigate("auth")}
              className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-2xl brand-gradient px-7 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(15,118,110,0.28)] hover:opacity-95 active:scale-[0.98] transition-transform"
            >
              <span>{t.landing.ctaStart}</span>
              <Arrow className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => loginDemo("admin")}
              className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-2xl card-surface px-6 text-sm font-semibold text-[var(--fg-primary)] hover:border-[var(--border-strong)] active:scale-[0.98] transition-transform"
            >
              <ShieldCheck className="h-4 w-4 text-[var(--accent-primary)]" />
              <span>{t.landing.ctaDemoAdmin}</span>
            </button>
          </motion.div>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-2">
            {outputChips.map(({ label, Icon }, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22 + i * 0.04 }}
                className="inline-flex items-center gap-1.5 rounded-full subtle-surface px-3 py-1 text-[11px] font-semibold text-[var(--fg-secondary)]"
              >
                <Icon className="h-3 w-3 text-[var(--accent-primary)]" />
                {label}
              </motion.span>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="lg:col-span-6"
        >
          <div className="relative overflow-hidden rounded-[28px] border border-[var(--border-strong)] bg-slate-950 shadow-[0_24px_70px_rgba(15,23,42,0.22)]">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <video
                ref={videoRef}
                src="/videos/hero-loop.mp4"
                poster="/images/landing/hero-stage.jpg"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="h-full w-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />

              <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900/75 px-3 py-1 text-[10px] font-bold text-teal-300 backdrop-blur-md border border-white/10">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {activeSlide.badge}
                </span>
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/75 text-white backdrop-blur-md border border-white/15 hover:bg-slate-800"
                  aria-label={playing ? "Pause preview" : "Play preview"}
                >
                  {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                </button>
              </div>

              <div className="absolute bottom-4 inset-x-4 sm:bottom-5 sm:inset-x-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                    className="rounded-2xl border border-white/15 bg-slate-900/72 p-4 text-white backdrop-blur-xl"
                  >
                    <div className="flex items-center gap-2 text-[11px] font-bold text-teal-300">
                      <activeSlide.Icon className="h-4 w-4" />
                      <span>{activeSlide.label[locale]}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-sm sm:text-base font-bold leading-snug">
                      {activeSlide.title[locale]}
                    </h3>
                    <p className="mt-1 text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                      {activeSlide.desc[locale]}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-1 border-t border-white/10 bg-slate-950 p-2">
              {REEL_SLIDES.map((s, idx) => {
                const isActive = idx === reelIdx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setReelIdx(idx);
                      setPlaying(false);
                    }}
                    className={`rounded-xl px-2 py-2 text-[10px] font-semibold transition-colors truncate ${
                      isActive
                        ? "bg-teal-500/20 text-teal-300 border border-teal-500/40"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {s.label[locale]}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </section>

      <motion.section
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="relative overflow-hidden rounded-[32px] border border-teal-500/25 bg-[#060b14] shadow-[0_28px_80px_rgba(15,118,110,0.22)]"
      >
        <div className="grid lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 relative overflow-hidden">
            <motion.img
              src="/images/landing/saudi-neon-art.jpg"
              alt={locale === "ar" ? "أكاديميا AI — هوية سعودية متجددة" : "Editorial Neon Saudi Art"}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.5 }}
              className="aspect-[16/9] w-full object-cover"
              draggable={false}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#060b14]/80 via-transparent to-transparent hidden lg:block" />
          </div>
          <div className="lg:col-span-5 p-6 sm:p-10 space-y-4 text-white">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/35 bg-teal-500/15 px-3 py-1 text-[11px] font-bold text-teal-300">
              <Sparkles className="h-3.5 w-3.5" />
              {locale === "ar" ? "مصمم لطلاب الجامعات السعودية" : "Built for University Students"}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
              {locale === "ar"
                ? "ذاكر بأسلوب يليق بطموحك ومستواك"
                : "Study in a style built for your ambition"}
            </h2>
            <p className="text-xs sm:text-sm leading-loose text-slate-300">
              {locale === "ar"
                ? "كل محاضرة ترفعها تتحوّل فوراً لتجربة تفاعلية مخصصة لك — ملخصات، شروحات، خرائط ذهنية، بطاقات، واختبارات تكشف نقاط قوتك وضعفك."
                : "Every lecture you upload becomes a personalized interactive kit — summaries, guides, mind maps, flashcards, and adaptive quizzes."}
            </p>
            <button
              type="button"
              onClick={() => navigate("auth")}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl brand-gradient px-6 text-xs sm:text-sm font-semibold text-white shadow-lg hover:opacity-95 active:scale-[0.98]"
            >
              <span>{t.landing.ctaStart}</span>
              <Arrow className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="card-surface overflow-hidden rounded-3xl p-6 sm:p-10"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-primary)]">
              <Cpu className="h-3.5 w-3.5" />
              {locale === "ar" ? "تحويل ذكي للمحاضرات" : "Smart Transformation"}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug text-[var(--fg-primary)]">
              {t.landing.problemTitle}
            </h2>
            <p className="text-sm sm:text-base leading-loose text-[var(--fg-secondary)]">
              {t.landing.problemDesc}
            </p>
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="rounded-2xl subtle-surface p-3.5 text-center">
                <div className="font-display text-xl sm:text-2xl font-bold text-[var(--accent-primary)] tabular-nums">
                  6
                </div>
                <div className="text-[10px] sm:text-xs text-[var(--fg-muted)]">
                  {locale === "ar" ? "مخرجات لكل محاضرة" : "Outputs / lecture"}
                </div>
              </div>
              <div className="rounded-2xl subtle-surface p-3.5 text-center">
                <div className="font-display text-xl sm:text-2xl font-bold text-[var(--accent-primary)] tabular-nums">
                  11
                </div>
                <div className="text-[10px] sm:text-xs text-[var(--fg-muted)]">
                  {locale === "ar" ? "وظيفة متكاملة" : "Core functions"}
                </div>
              </div>
              <div className="rounded-2xl subtle-surface p-3.5 text-center">
                <div className="font-display text-xl sm:text-2xl font-bold text-[var(--accent-primary)] tabular-nums">
                  24/7
                </div>
                <div className="text-[10px] sm:text-xs text-[var(--fg-muted)]">
                  {locale === "ar" ? "تحليل فوري" : "Instant analysis"}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] shadow-lg">
              <img
                src="/images/landing/prism-transform.jpg"
                alt={locale === "ar" ? "تحويل المحاضرات" : "Lecture transformation"}
                className="aspect-[4/3] w-full object-cover"
                draggable={false}
              />
            </div>
          </div>
        </div>
      </motion.section>

      <section className="space-y-8">
        <div className="text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--fg-primary)]">
            {t.landing.engineTitle}
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {t.landing.engineSteps.map((s, idx) => {
            const Icon = stepIcons[idx];
            return (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="card-surface rounded-3xl p-6 sm:p-7 space-y-4 transition-shadow hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl brand-gradient text-white shadow-sm">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-sm font-bold text-[var(--fg-muted)]">
                    {s.step}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-[var(--fg-primary)]">
                  {s.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[var(--fg-secondary)]">
                  {s.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-12">
        <div className="card-surface lg:col-span-8 rounded-3xl p-6 sm:p-8">
          <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--fg-primary)]">
            {t.landing.featuresTitle}
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {t.landing.features.map((feat, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 rounded-xl subtle-surface px-3.5 py-2.5 text-xs sm:text-[13px] font-medium text-[var(--fg-primary)]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card-surface lg:col-span-4 rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--fg-primary)]">
              {t.landing.nfrTitle}
            </h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {t.landing.nfrs.map((item, idx) => (
                <span
                  key={idx}
                  className="rounded-xl subtle-surface px-3 py-2 text-xs font-semibold text-[var(--fg-secondary)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate("auth")}
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl brand-gradient text-xs sm:text-sm font-semibold text-white shadow-sm hover:opacity-95"
          >
            <FileDown className="h-4 w-4" />
            <span>{t.landing.ctaStart}</span>
          </button>
        </div>
      </section>
    </main>
  );
}
