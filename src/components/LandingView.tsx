"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useInView, useScroll, useTransform } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bot,
  Check,
  ChevronDown,
  FileText,
  Film,
  GraduationCap,
  HelpCircle,
  Layers,
  Lightbulb,
  Network,
  Pause,
  Play,
  Presentation,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useSystem } from "@/context/SystemContext";
import { getDict } from "@/lib/i18n";

type L = { ar: string; en: string };

const REEL_SLIDES: { id: string; label: L; title: L; badge: string; Icon: typeof FileText }[] = [
  {
    id: "upload",
    label: { ar: "رفع المحاضرة", en: "Upload" },
    title: { ar: "ارفع PDF أو PPTX أو فيديو بضغطة وحدة", en: "Drop PDF, PPTX or video in one tap" },
    badge: "01",
    Icon: FileText,
  },
  {
    id: "outputs",
    label: { ar: "6 مخرجات", en: "6 Outputs" },
    title: { ar: "ملخص، شرح، أمثلة، خريطة ذهنية وأكثر", en: "Summary, guide, cases, mind map & more" },
    badge: "02",
    Icon: Network,
  },
  {
    id: "quiz",
    label: { ar: "اختبار وتحليل", en: "Quiz" },
    title: { ar: "يكشف نقاط قوتك وضعفك ويحدّث خطتك", en: "Finds strengths & weaknesses, updates your plan" },
    badge: "03",
    Icon: TrendingUp,
  },
  {
    id: "assistant",
    label: { ar: "اسأل يوفو", en: "Ask Youfo" },
    title: { ar: "يجاوبك من نفس محاضرتك وبلهجتك", en: "Answers grounded in your own lecture" },
    badge: "04",
    Icon: Bot,
  },
];

const MARQUEE: L[] = [
  { ar: "علوم الحاسب", en: "Computer Science" },
  { ar: "الطب", en: "Medicine" },
  { ar: "إدارة الأعمال", en: "Business" },
  { ar: "الهندسة", en: "Engineering" },
  { ar: "القانون", en: "Law" },
  { ar: "الأمن السيبراني", en: "Cybersecurity" },
  { ar: "الصيدلة", en: "Pharmacy" },
  { ar: "المحاسبة", en: "Accounting" },
  { ar: "التصميم", en: "Design" },
  { ar: "علم البيانات", en: "Data Science" },
];

const TESTIMONIALS: { name: string; major: L; quote: L }[] = [
  {
    name: "سارة العتيبي",
    major: { ar: "طب — المستوى الرابع", en: "Medicine — Year 4" },
    quote: {
      ar: "محاضرة الفارماكولوجي اللي كانت 80 سلايد صارت عندي خريطة ذهنية وكروت مراجعة بخمس دقايق. فرق السما والأرض!",
      en: "An 80-slide pharmacology lecture became a mind map and flashcards in five minutes.",
    },
  },
  {
    name: "عبدالله القحطاني",
    major: { ar: "علوم حاسب", en: "Computer Science" },
    quote: {
      ar: "أحب إن يوفو يعرف إني أفهم بالأمثلة، فكل شرح يجيني بسيناريو واقعي. درجاتي ارتفعت بشكل واضح.",
      en: "Youfo knows I learn by examples, so every explanation comes with a real scenario.",
    },
  },
  {
    name: "نورة الشهري",
    major: { ar: "إدارة أعمال", en: "Business" },
    quote: {
      ar: "الاختبارات تحدد لي وين أضعف بالضبط وتقترح علي وش أراجع. حسيت إن عندي مدرس خاص.",
      en: "Quizzes pinpoint my weak spots and suggest exactly what to review.",
    },
  },
  {
    name: "فيصل الدوسري",
    major: { ar: "هندسة كهربائية", en: "Electrical Eng." },
    quote: {
      ar: "رفعت فيديو المحاضرة وطلع لي ملخص مرتب وأسئلة. وفرت علي ساعات قبل الميد.",
      en: "Uploaded a lecture video and got a neat summary with questions. Saved me hours.",
    },
  },
  {
    name: "ريم الزهراني",
    major: { ar: "أمن سيبراني", en: "Cybersecurity" },
    quote: {
      ar: "المساعد يجاوب من المحاضرة نفسها ما يطلع برا المنهج، وهذا أهم شي قبل الاختبار.",
      en: "The assistant sticks to the lecture content — exactly what I need before exams.",
    },
  },
];

const FAQ: { q: L; a: L }[] = [
  {
    q: { ar: "وش أنواع الملفات اللي أقدر أرفعها؟", en: "Which file types can I upload?" },
    a: {
      ar: "PDF و PowerPoint (PPTX) وملفات نصية، وكمان فيديو أو صوت المحاضرة — يوفو يقرأ المحتوى الفعلي ويحلله.",
      en: "PDF, PowerPoint (PPTX), text files, and lecture video or audio — Youfo reads and analyzes the real content.",
    },
  },
  {
    q: { ar: "هل يوفو يحدد لي طريقة المذاكرة للأبد؟", en: "Does Youfo lock me into one style?" },
    a: {
      ar: "لا أبد. يقترح عليك أسلوب بناءً على التقييم الأولي، وتقدر تغيّره متى ما تبي، ويتحدث تلقائياً حسب أدائك بالاختبارات.",
      en: "No. It suggests a style from your assessment, you can change it anytime, and it adapts to your quiz results.",
    },
  },
  {
    q: { ar: "وش الفرق بين المجاني والمدفوع؟", en: "Free vs Pro?" },
    a: {
      ar: "المجاني فيه كل الوظائف الأساسية مع حد يومي للتحليل، والمدفوع يعطيك حدود أعلى وتصدير PDF مرتب.",
      en: "Free includes core features with a daily limit; Pro adds higher limits and polished PDF export.",
    },
  },
  {
    q: { ar: "هل بياناتي ومحاضراتي آمنة؟", en: "Is my data private?" },
    a: {
      ar: "أكيد. محتواك يُستخدم فقط عشان يولّد مخرجاتك التعليمية، وما ينشارك مع أي طرف.",
      en: "Yes. Your content is only used to generate your study outputs and is never shared.",
    },
  },
];

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {val.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
};

export function LandingView() {
  const { locale, dir, navigate, loginDemo } = useSystem();
  const t = getDict(locale);
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;
  const ar = locale === "ar";

  const [reelIdx, setReelIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (playing) v.play().catch(() => {});
    else v.pause();
  }, [playing]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setReelIdx((p) => (p + 1) % REEL_SLIDES.length), 3400);
    return () => window.clearInterval(timer);
  }, [playing]);

  const activeSlide = REEL_SLIDES[reelIdx];
  const stepIcons = [GraduationCap, Layers, TrendingUp];

  const bento = [
    {
      Icon: FileText,
      title: t.workspace.modes.summary,
      desc: ar ? "أهم الأفكار في نقاط مركزة تقرأها بدقيقتين." : "Key ideas in focused points you can read in two minutes.",
      span: "md:col-span-2",
      tint: "from-teal-500/20",
    },
    {
      Icon: Network,
      title: t.workspace.modes.mindmap,
      desc: ar ? "شوف المفاهيم وعلاقاتها كخريطة واضحة." : "See concepts and how they connect.",
      span: "",
      tint: "from-sky-500/20",
    },
    {
      Icon: BookOpen,
      title: t.workspace.modes.detailed,
      desc: ar ? "شرح متدرج خطوة بخطوة حسب مستواك." : "Step-by-step explanation at your level.",
      span: "",
      tint: "from-indigo-500/20",
    },
    {
      Icon: Lightbulb,
      title: t.workspace.modes.examples,
      desc: ar ? "سيناريوهات واقعية تقرّب لك الفكرة." : "Real-world scenarios that make it click.",
      span: "",
      tint: "from-amber-500/20",
    },
    {
      Icon: HelpCircle,
      title: t.workspace.modes.quiz,
      desc: ar ? "أسئلة تفاعلية مع تصحيح وتحليل فوري." : "Interactive questions with instant feedback.",
      span: "",
      tint: "from-emerald-500/20",
    },
    {
      Icon: Layers,
      title: t.workspace.modes.flashcards,
      desc: ar ? "بطاقات ثلاثية الأبعاد للحفظ والمراجعة السريعة." : "3D cards for fast recall and review.",
      span: "md:col-span-2",
      tint: "from-violet-500/20",
    },
  ];

  const formats = [
    { Icon: FileText, label: "PDF" },
    { Icon: Presentation, label: "PPTX" },
    { Icon: Film, label: ar ? "فيديو" : "Video" },
  ];

  return (
    <main className="relative z-10 overflow-x-clip">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[900px] overflow-hidden">
        <div className="yf-aurora absolute -top-40 start-[-10%] h-[520px] w-[520px] rounded-full bg-teal-500/25" />
        <div
          className="yf-aurora absolute top-20 end-[-10%] h-[480px] w-[480px] rounded-full bg-blue-600/20"
          style={{ animationDelay: "-6s" }}
        />
        <div className="yf-grid-bg absolute inset-0 opacity-60" />
      </div>

      <section ref={heroRef} className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <motion.div style={{ y: heroY, opacity: heroOpacity }} className="lg:col-span-6 space-y-7 text-center lg:text-start">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-1.5 text-xs font-bold text-[var(--accent-primary)] backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-500" />
              </span>
              <span>{t.landing.badge}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className={`font-display text-[2rem] sm:text-5xl xl:text-6xl font-extrabold text-[var(--fg-primary)] ${
                ar ? "leading-[1.5]" : "leading-[1.1] tracking-tight"
              }`}
            >
              {ar ? (
                <>
                  <span className="block">محاضرتك وحدة،</span>
                  <span className="block py-1 brand-text-gradient">وطريقة فهمك أنت.</span>
                </>
              ) : (
                <>
                  <span className="block">One lecture.</span>
                  <span className="block brand-text-gradient">Your way of learning.</span>
                </>
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14 }}
              className="mx-auto lg:mx-0 max-w-xl text-sm sm:text-lg leading-loose text-[var(--fg-secondary)]"
            >
              {t.landing.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3"
            >
              <button
                type="button"
                onClick={() => navigate("auth")}
                className="yf-shine group inline-flex min-h-[54px] w-full sm:w-auto items-center justify-center gap-2 rounded-2xl brand-gradient px-8 text-sm sm:text-base font-bold text-white shadow-[0_14px_40px_rgba(20,184,166,0.35)] active:scale-[0.98] transition-transform"
              >
                <span>{t.landing.ctaStart}</span>
                <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={() => loginDemo("student")}
                className="inline-flex min-h-[54px] w-full sm:w-auto items-center justify-center gap-2 rounded-2xl card-surface px-6 text-sm font-semibold text-[var(--fg-primary)] hover:border-[var(--border-strong)] active:scale-[0.98] transition-transform"
              >
                <Play className="h-4 w-4 text-[var(--accent-primary)]" />
                <span>{ar ? "جرّب بدون تسجيل" : "Try without signing up"}</span>
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.32 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-3 pt-1"
            >
              <div className="flex -space-x-2 rtl:space-x-reverse">
                {["/images/mascots/sara-tutor.jpg", "/images/mascots/fahad-coach.jpg", "/images/mascots/noor-hero.jpg"].map((src) => (
                  <img
                    key={src}
                    src={src}
                    alt=""
                    className="h-9 w-9 rounded-full border-2 border-[var(--bg-base)] object-cover"
                    draggable={false}
                  />
                ))}
              </div>
              <div className="text-start">
                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <div className="text-[11px] sm:text-xs font-medium text-[var(--fg-muted)]">
                  {ar ? "+12,000 طالب وطالبة يذاكرون بذكاء" : "12,000+ students studying smarter"}
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="absolute -inset-6 rounded-[40px] bg-gradient-to-tr from-teal-500/25 via-blue-500/10 to-transparent blur-2xl" />
            <div className="yf-ring relative overflow-hidden rounded-[28px] bg-slate-950 shadow-[0_30px_90px_rgba(2,6,23,0.45)]">
              <div className="relative aspect-[16/11] sm:aspect-[16/10] w-full overflow-hidden">
                <video
                  ref={videoRef}
                  src="/videos/hero-loop.mp4"
                  poster="/images/landing/hero-stage.jpg"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

                <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-slate-900/70 px-3 py-1 backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-rose-400" />
                    <span className="h-2 w-2 rounded-full bg-amber-400" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span className="ms-2 text-[10px] font-bold text-slate-300">youfo.app</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPlaying((p) => !p)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-slate-900/70 text-white backdrop-blur-md hover:bg-slate-800"
                    aria-label={playing ? "Pause" : "Play"}
                  >
                    {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  </button>
                </div>

                <div className="absolute bottom-3 inset-x-3 sm:bottom-4 sm:inset-x-4">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSlide.id}
                      initial={{ opacity: 0, y: 14, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ type: "spring", stiffness: 320, damping: 30 }}
                      className="flex items-center gap-3 rounded-2xl border border-white/15 bg-slate-900/70 p-3 sm:p-4 text-white backdrop-blur-xl"
                    >
                      <span className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl brand-gradient">
                        <activeSlide.Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[10px] font-bold text-teal-300">
                          {activeSlide.badge} — {activeSlide.label[locale]}
                        </div>
                        <div className="font-display text-xs sm:text-[15px] font-bold leading-snug">
                          {activeSlide.title[locale]}
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="relative grid grid-cols-4 gap-1 border-t border-white/10 bg-slate-950 p-1.5">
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
                      className={`relative min-h-[40px] rounded-xl px-1 text-[10px] sm:text-[11px] font-semibold truncate transition-colors ${
                        isActive ? "text-teal-200" : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="reel-pill"
                          className="absolute inset-0 rounded-xl border border-teal-400/40 bg-teal-500/15"
                          transition={{ type: "spring", stiffness: 320, damping: 30 }}
                        />
                      )}
                      <span className="relative">{s.label[locale]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="yf-float pointer-events-none absolute -top-5 end-2 sm:-end-4 hidden sm:flex items-center gap-2 rounded-2xl card-surface px-3.5 py-2.5 shadow-xl">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-500">
                <TrendingUp className="h-4 w-4" />
              </span>
              <div>
                <div className="text-[10px] text-[var(--fg-muted)]">{ar ? "الإتقان" : "Mastery"}</div>
                <div className="text-sm font-bold text-[var(--fg-primary)] tabular-nums">+38%</div>
              </div>
            </div>
            <div
              className="yf-float-slow pointer-events-none absolute -bottom-6 start-2 sm:-start-6 hidden sm:flex items-center gap-2 rounded-2xl card-surface px-3.5 py-2.5 shadow-xl"
              style={{ animationDelay: "-3s" }}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-500/15 text-[var(--accent-primary)]">
                <Zap className="h-4 w-4" />
              </span>
              <div>
                <div className="text-[10px] text-[var(--fg-muted)]">{ar ? "وقت التحليل" : "Analysis time"}</div>
                <div className="text-sm font-bold text-[var(--fg-primary)]">{ar ? "أقل من دقيقة" : "< 1 min"}</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative border-y border-[var(--border-hairline)] bg-[var(--bg-surface)]/60 py-5 backdrop-blur">
        <div className="yf-marquee overflow-hidden" dir="ltr">
          <div className="yf-marquee-track gap-3">
            {[...MARQUEE, ...MARQUEE].map((m, i) => (
              <span
                key={i}
                className="mx-1.5 inline-flex items-center gap-2 whitespace-nowrap rounded-full subtle-surface px-4 py-2 text-xs sm:text-sm font-semibold text-[var(--fg-secondary)]"
              >
                <GraduationCap className="h-4 w-4 text-[var(--accent-primary)]" />
                {m[locale]}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 space-y-24 sm:space-y-32">
        <motion.section {...reveal} className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            { to: 12000, suffix: "+", label: ar ? "طالب وطالبة" : "Students" },
            { to: 48000, suffix: "+", label: ar ? "محاضرة محللة" : "Lectures analyzed" },
            { to: 6, suffix: "", label: ar ? "مخرجات لكل محاضرة" : "Outputs per lecture" },
            { to: 94, suffix: "%", label: ar ? "تحسن بالفهم" : "Better understanding" },
          ].map((s, i) => (
            <div key={i} className="card-surface rounded-3xl p-5 sm:p-7 text-center">
              <div className="font-display text-2xl sm:text-4xl font-extrabold brand-text-gradient">
                <CountUp to={s.to} suffix={s.suffix} />
              </div>
              <div className="mt-1 text-[11px] sm:text-sm font-medium text-[var(--fg-muted)]">{s.label}</div>
            </div>
          ))}
        </motion.section>

        <motion.section
          {...reveal}
          className="relative overflow-hidden rounded-[32px] border border-teal-500/25 bg-[#050a12] shadow-[0_30px_90px_rgba(15,118,110,0.25)]"
        >
          <div className="grid lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 relative overflow-hidden min-h-[260px]">
              <motion.img
                src="/images/landing/saudi-neon-art.jpg"
                alt={ar ? "يوفو — هوية سعودية" : "Youfo — Saudi identity"}
                initial={{ scale: 1.12 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 h-full w-full object-cover"
                draggable={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050a12] via-transparent to-transparent lg:bg-gradient-to-l rtl:lg:bg-gradient-to-r" />
              <div className="yf-float absolute top-4 start-4 flex items-center gap-2 rounded-2xl border border-white/15 bg-slate-900/60 px-3 py-2 text-white backdrop-blur-md">
                <Sparkles className="h-4 w-4 text-teal-300" />
                <span className="text-[11px] font-bold">{ar ? "يوفو فهم أسلوبك" : "Youfo got your style"}</span>
              </div>
            </div>
            <div className="lg:col-span-5 p-6 sm:p-10 space-y-5 text-white flex flex-col justify-center">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-teal-400/35 bg-teal-500/15 px-3 py-1 text-[11px] font-bold text-teal-300">
                <Sparkles className="h-3.5 w-3.5" />
                {ar ? "مصمم لطلاب الجامعات السعودية" : "Built for university students"}
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-bold leading-snug">
                {ar ? "ذاكر بأسلوب يليق بطموحك" : "Study in a style built for your ambition"}
              </h2>
              <p className="text-sm leading-loose text-slate-300">
                {ar
                  ? "كل محاضرة ترفعها تتحول لتجربة تفاعلية مفصّلة عليك — ملخصات، شروحات، خرائط ذهنية، بطاقات، واختبارات تكشف وين تحتاج تركز."
                  : "Every lecture becomes a personalized interactive kit — summaries, guides, mind maps, flashcards and adaptive quizzes."}
              </p>
              <div className="flex flex-wrap gap-2">
                {formats.map(({ Icon, label }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200"
                  >
                    <Icon className="h-4 w-4 text-teal-300" />
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        <section className="space-y-10">
          <motion.div {...reveal} className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold text-[var(--accent-primary)]">
              <Layers className="h-3.5 w-3.5" />
              {ar ? "6 مخرجات من محاضرة وحدة" : "6 outputs from one lecture"}
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[var(--fg-primary)] leading-snug">
              {ar ? "كل اللي تحتاجه عشان تفهم وتحفظ" : "Everything you need to understand and remember"}
            </h2>
          </motion.div>

          <div className="grid gap-4 md:grid-cols-4">
            {bento.map(({ Icon, title, desc, span, tint }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.06, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -5 }}
                className={`group relative overflow-hidden card-surface rounded-3xl p-6 sm:p-7 min-h-[180px] ${span}`}
              >
                <div
                  className={`pointer-events-none absolute -top-16 -end-16 h-48 w-48 rounded-full bg-gradient-to-br ${tint} to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100`}
                />
                <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl brand-gradient text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="relative mt-5 font-display text-lg font-bold text-[var(--fg-primary)]">{title}</h3>
                <p className="relative mt-1.5 text-sm leading-relaxed text-[var(--fg-secondary)]">{desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="space-y-10">
          <motion.div {...reveal} className="text-center space-y-3 max-w-2xl mx-auto">
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[var(--fg-primary)] leading-snug">
              {t.landing.engineTitle}
            </h2>
            <p className="text-sm sm:text-base text-[var(--fg-secondary)] leading-loose">{t.landing.problemDesc}</p>
          </motion.div>

          <div className="relative grid gap-4 md:grid-cols-3">
            <div className="pointer-events-none absolute top-12 inset-x-[16%] hidden md:block h-px bg-gradient-to-r from-transparent via-teal-500/50 to-transparent" />
            {t.landing.engineSteps.map((s, idx) => {
              const Icon = stepIcons[idx] ?? Sparkles;
              return (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.12, duration: 0.55 }}
                  className="relative card-surface rounded-3xl p-6 sm:p-7 text-center space-y-3"
                >
                  <div className="mx-auto relative flex h-14 w-14 items-center justify-center rounded-2xl brand-gradient text-white shadow-[0_10px_30px_rgba(20,184,166,0.35)]">
                    <Icon className="h-6 w-6" />
                    <span className="absolute -top-2 -end-2 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[10px] font-bold text-[var(--fg-primary)]">
                      {idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[var(--fg-primary)]">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-[var(--fg-secondary)]">{s.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section className="space-y-10">
          <motion.div {...reveal} className="text-center space-y-3">
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[var(--fg-primary)]">
              {ar ? "وش يقولون الطلاب؟" : "What students say"}
            </h2>
          </motion.div>
          <div className="yf-marquee overflow-hidden -mx-4 sm:mx-0" dir="ltr">
            <div className="yf-marquee-track gap-4 py-2" style={{ animationDuration: "60s" }}>
              {[...TESTIMONIALS, ...TESTIMONIALS].map((tm, i) => (
                <figure
                  key={i}
                  dir={dir}
                  className="mx-2 w-[290px] sm:w-[360px] shrink-0 card-surface rounded-3xl p-5 sm:p-6 space-y-4"
                >
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-sm leading-loose text-[var(--fg-primary)]">“{tm.quote[locale]}”</blockquote>
                  <figcaption className="flex items-center gap-3 pt-1">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full brand-gradient text-sm font-bold text-white">
                      {tm.name.charAt(0)}
                    </span>
                    <div>
                      <div className="text-sm font-bold text-[var(--fg-primary)]">{tm.name}</div>
                      <div className="text-[11px] text-[var(--fg-muted)]">{tm.major[locale]}</div>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-12">
          <motion.div {...reveal} className="lg:col-span-4 space-y-4 text-center lg:text-start">
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[var(--fg-primary)] leading-snug">
              {ar ? "أسئلة تتكرر" : "Frequently asked"}
            </h2>
            <p className="text-sm text-[var(--fg-secondary)] leading-loose">
              {ar ? "إذا عندك سؤال ثاني، يوفو موجود داخل المنصة يجاوبك." : "Have another question? Youfo answers inside the app."}
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-2 pt-2">
              {t.landing.nfrs.slice(0, 4).map((item, idx) => (
                <span key={idx} className="inline-flex items-center gap-1 rounded-xl subtle-surface px-3 py-1.5 text-xs font-semibold text-[var(--fg-secondary)]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
          <div className="lg:col-span-8 space-y-3">
            {FAQ.map((f, i) => {
              const open = openFaq === i;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className={`card-surface rounded-2xl transition-colors ${open ? "border-teal-500/40" : ""}`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-3 px-5 py-4 text-start"
                    aria-expanded={open}
                  >
                    <span className="text-sm sm:text-[15px] font-bold text-[var(--fg-primary)]">{f.q[locale]}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[var(--fg-muted)] transition-transform duration-300 ${open ? "rotate-180 text-[var(--accent-primary)]" : ""}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm leading-loose text-[var(--fg-secondary)]">{f.a[locale]}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </section>

        <motion.section
          {...reveal}
          className="relative overflow-hidden rounded-[36px] bg-slate-950 px-6 py-14 sm:px-14 sm:py-20 text-center text-white"
        >
          <img
            src="/images/landing/saudi-neon-art.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-30"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/70 to-slate-950" />
          <div className="yf-aurora absolute -bottom-32 start-1/4 h-80 w-80 rounded-full bg-teal-500/30" />
          <div className="relative mx-auto max-w-2xl space-y-6">
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold leading-snug">
              {ar ? "جاهز تذاكر بطريقتك؟" : "Ready to study your way?"}
            </h2>
            <p className="text-sm sm:text-base leading-loose text-slate-300">
              {ar
                ? "سجّل مجاناً، سوّ التقييم الأولي بدقيقتين، وخل يوفو يحوّل أول محاضرة لك الحين."
                : "Sign up free, take the 2-minute assessment, and let Youfo transform your first lecture now."}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate("auth")}
                className="yf-shine inline-flex min-h-[54px] w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-white px-8 text-sm sm:text-base font-bold text-slate-900 shadow-xl active:scale-[0.98] transition-transform"
              >
                <span>{t.landing.ctaStart}</span>
                <Arrow className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => loginDemo("student")}
                className="inline-flex min-h-[54px] w-full sm:w-auto items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-6 text-sm font-semibold text-white backdrop-blur hover:bg-white/10"
              >
                <Play className="h-4 w-4 text-teal-300" />
                <span>{ar ? "جرّب بدون تسجيل" : "Try without signing up"}</span>
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-2 text-xs text-slate-400">
              {(ar ? ["بدون بطاقة بنكية", "إلغاء بأي وقت", "عربي وإنجليزي"] : ["No card required", "Cancel anytime", "Arabic & English"]).map((x) => (
                <span key={x} className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-teal-400" />
                  {x}
                </span>
              ))}
            </div>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
