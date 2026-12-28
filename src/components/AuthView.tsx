"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Crown,
  Eye,
  EyeOff,
  GraduationCap,
  Loader2,
  Lock,
  Mail,
  Shield,
  Sparkles,
  User,
} from "lucide-react";
import { useSystem } from "@/context/SystemContext";
import { getDict } from "@/lib/i18n";
import { detectGenderFromName, isSaraName } from "@/lib/gender";
import { BrandLogo } from "./BrandLogo";

type Mode = "login" | "register" | "forgot";

const MAJORS = ["علوم الحاسب", "الطب", "الهندسة", "إدارة الأعمال", "الأمن السيبراني", "القانون", "الصيدلة"];
const LEVELS = ["المستوى الأول", "المستوى الثالث", "المستوى الخامس", "المستوى السابع"];

const QUOTES = [
  { ar: "رفعت محاضرة 60 سلايد وطلع لي ملخص وخريطة ذهنية بأقل من دقيقة.", en: "A 60-slide lecture became a summary and mind map in under a minute.", by: "عبدالله — علوم حاسب" },
  { ar: "يوفو عرف إني أفهم بالأمثلة، وصار كل شرح يجيني بسيناريو واقعي.", en: "Youfo knew I learn by examples — every explanation comes with a scenario.", by: "نورة — إدارة أعمال" },
  { ar: "الاختبارات تقول لي وين أضعف بالضبط. حسيت إن عندي مدرس خاص.", en: "Quizzes tell me exactly where I'm weak. Like having a private tutor.", by: "فيصل — هندسة" },
];

function inputCls(hasIcon = true) {
  return `peer h-12 w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 ${
    hasIcon ? "ps-11" : "ps-4"
  } pe-4 text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)]/70 transition-[border-color,box-shadow,background-color] duration-200 focus:border-[var(--accent-primary)] focus:bg-[var(--bg-surface)] focus:shadow-[0_0_0_4px_var(--accent-soft)] focus:outline-none`;
}

export function AuthView() {
  const { locale, dir, login, loginDemo, loginAsAdminBackend, registerStudent, settings, navigate } = useSystem();
  const t = getDict(locale);
  const ar = locale === "ar";
  const Back = dir === "rtl" ? ArrowRight : ArrowLeft;
  const Next = dir === "rtl" ? ArrowLeft : ArrowRight;

  const [mode, setMode] = useState<Mode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [major, setMajor] = useState(MAJORS[0]);
  const [level, setLevel] = useState(LEVELS[2]);
  const [error, setError] = useState("");
  const [forgotDone, setForgotDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [quoteIdx, setQuoteIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setQuoteIdx((i) => (i + 1) % QUOTES.length), 5000);
    return () => window.clearInterval(id);
  }, []);

  const trimmedName = name.trim();
  const gender = trimmedName ? detectGenderFromName(trimmedName) : null;
  const sara = trimmedName ? isSaraName(trimmedName) : false;
  const firstName = trimmedName.split(/\s+/)[0] ?? "";

  const greeting = useMemo(() => {
    if (!trimmedName) return "";
    if (sara)
      return ar
        ? `يا هلا وغلا بالملكة ${firstName} 👑 نورتي المنصة كلها، أذكى طالبة بتبدأ رحلتها الحين!`
        : `Welcome, Queen ${firstName} 👑 — the brightest student just arrived!`;
    if (gender === "female")
      return ar ? `هلا والله ${firstName} ✨ جاهزة نخلي المذاكرة أسهل عليك؟` : `Hi ${firstName} ✨ ready to make studying easier?`;
    return ar ? `هلا والله ${firstName} 🔥 جاهز نخلي المذاكرة أسهل عليك؟` : `Hey ${firstName} 🔥 ready to make studying easier?`;
  }, [trimmedName, sara, gender, firstName, ar]);

  const pwStrength = useMemo(() => {
    let s = 0;
    if (password.length >= 6) s++;
    if (password.length >= 10) s++;
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) s++;
    if (/\d/.test(password) || /[^A-Za-z0-9]/.test(password)) s++;
    return s;
  }, [password]);
  const pwLabels = ar ? ["ضعيفة", "مقبولة", "جيدة", "قوية 💪"] : ["Weak", "Fair", "Good", "Strong 💪"];
  const pwColors = ["bg-rose-500", "bg-amber-500", "bg-sky-500", "bg-emerald-500"];

  const switchMode = (m: Mode) => {
    setMode(m);
    setError("");
    setForgotDone(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (mode === "forgot") {
      setLoading(true);
      window.setTimeout(() => {
        setLoading(false);
        setForgotDone(true);
      }, 700);
      return;
    }
    if (mode === "register") {
      if (!settings.allowRegistration) {
        setError(ar ? "التسجيل الجديد مقفل مؤقتاً من إدارة النظام." : "Registration is currently disabled by admin.");
        return;
      }
      if (!trimmedName || !email.trim()) {
        setError(ar ? "عبّ الاسم والإيميل لو سمحت." : "Name and email are required.");
        return;
      }
    }
    setLoading(true);
    if (mode === "login") {
      // Seamlessly check hidden admin backend first when entering a username or unrecognized email
      void (async () => {
        if (!email.includes("@")) {
          const okAdmin = await loginAsAdminBackend(email, password);
          setLoading(false);
          if (!okAdmin) {
            setError(
              ar
                ? "بيانات الدخول غير صحيحة — جرّب الدخول السريع تحت أو سوّ حساب جديد."
                : "Invalid credentials — try quick demo login below or create an account."
            );
          }
          return;
        }
        const ok = login(email);
        if (ok) {
          setLoading(false);
          return;
        }
        const okAdmin = await loginAsAdminBackend(email, password);
        setLoading(false);
        if (!okAdmin) {
          setError(
            ar
              ? "الإيميل هذا مو مسجل عندنا — جرّب الدخول السريع تحت أو سوّ حساب جديد."
              : "Email not found — try quick demo login below or create an account."
          );
        }
      })();
      return;
    }
    window.setTimeout(() => {
      registerStudent(trimmedName, email, major, level);
      setLoading(false);
    }, 650);
  };

  const title =
    mode === "login" ? t.auth.loginTitle : mode === "register" ? t.auth.registerTitle : t.auth.forgotTitle;
  const subtitle =
    mode === "login"
      ? ar
        ? "كمّل من وين وقفت — محاضراتك وتقدمك بانتظارك."
        : "Pick up where you left off — your lectures await."
      : mode === "register"
        ? ar
          ? "دقيقة وحدة وتبدأ رحلة مذاكرة مفصّلة عليك."
          : "One minute to a study journey tailored to you."
        : ar
          ? "حط إيميلك ونرسل لك رابط تعيين كلمة المرور."
          : "Enter your email and we'll send a reset link.";

  return (
    <div className="relative z-10 mx-auto w-full min-w-0 max-w-6xl px-3 sm:px-6 py-4 sm:py-10 lg:py-14 overflow-x-clip">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="grid w-full min-w-0 grid-cols-1 overflow-hidden rounded-[28px] sm:rounded-[32px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[0_30px_90px_rgba(2,6,23,0.18)] lg:grid-cols-2 lg:min-h-[680px]"
      >
        <aside className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-slate-950 p-10 text-white">
          <motion.img
            src="/images/landing/saudi-neon-art.jpg"
            alt=""
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 h-full w-full object-cover opacity-70"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950/30" />
          <div className="yf-aurora absolute -bottom-24 -start-20 h-72 w-72 rounded-full bg-teal-500/40" />

          <div className="relative flex items-center justify-between">
            <BrandLogo size={36} />
            <button
              type="button"
              onClick={() => navigate("landing")}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 text-xs font-semibold backdrop-blur-md hover:bg-white/20"
            >
              <Back className="h-3.5 w-3.5" />
              {ar ? "الرئيسية" : "Home"}
            </button>
          </div>

          <div className="relative space-y-6">
            <div className="flex flex-wrap gap-2">
              {[
                { Icon: BookOpen, l: ar ? "6 مخرجات" : "6 outputs" },
                { Icon: Sparkles, l: ar ? "تعلم تكيفي" : "Adaptive" },
                { Icon: Shield, l: ar ? "خصوصية تامة" : "Private" },
              ].map(({ Icon, l }) => (
                <span
                  key={l}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold backdrop-blur-md"
                >
                  <Icon className="h-3.5 w-3.5 text-teal-300" />
                  {l}
                </span>
              ))}
            </div>
            <h2 className="font-display text-4xl font-extrabold leading-snug">
              {ar ? (
                <>
                  ذاكر أذكى،
                  <br />
                  <span className="bg-gradient-to-r from-teal-300 to-sky-400 bg-clip-text text-transparent">مو أكثر.</span>
                </>
              ) : (
                <>
                  Study smarter,
                  <br />
                  <span className="bg-gradient-to-r from-teal-300 to-sky-400 bg-clip-text text-transparent">not harder.</span>
                </>
              )}
            </h2>
            <div className="relative min-h-[132px] rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={quoteIdx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-3"
                >
                  <p className="text-sm leading-loose text-slate-100">“{QUOTES[quoteIdx][locale]}”</p>
                  <div className="text-xs font-bold text-teal-300">{QUOTES[quoteIdx].by}</div>
                </motion.div>
              </AnimatePresence>
              <div className="absolute bottom-4 end-5 flex gap-1.5">
                {QUOTES.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 rounded-full transition-all duration-300 ${i === quoteIdx ? "w-5 bg-teal-300" : "w-1.5 bg-white/40"}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </aside>

        <section className="relative flex min-w-0 flex-col justify-center p-4 sm:p-10 lg:p-12">
          <div className="pointer-events-none absolute inset-0 yf-grid-bg opacity-40" />

          <div className="relative mx-auto w-full min-w-0 max-w-md space-y-6">
            <div className="flex items-center justify-between lg:hidden">
              <BrandLogo size={32} />
              <button
                type="button"
                onClick={() => navigate("landing")}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full subtle-surface px-3.5 text-xs font-semibold text-[var(--fg-secondary)]"
              >
                <Back className="h-3.5 w-3.5" />
                {ar ? "الرئيسية" : "Home"}
              </button>
            </div>

            {mode !== "forgot" && (
              <div className="relative grid grid-cols-2 rounded-2xl bg-[var(--bg-subtle)] p-1">
                {(["login", "register"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => switchMode(m)}
                    className={`relative min-h-[44px] rounded-xl text-sm font-bold transition-colors ${
                      mode === m ? "text-[var(--fg-primary)]" : "text-[var(--fg-muted)] hover:text-[var(--fg-secondary)]"
                    }`}
                  >
                    {mode === m && (
                      <motion.span
                        layoutId="auth-tab"
                        className="absolute inset-0 rounded-xl bg-[var(--bg-surface)] shadow-sm border border-[var(--border-hairline)]"
                        transition={{ type: "spring", stiffness: 320, damping: 30 }}
                      />
                    )}
                    <span className="relative">{m === "login" ? (ar ? "دخول" : "Sign in") : ar ? "حساب جديد" : "Sign up"}</span>
                  </button>
                ))}
              </div>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                style={{ minWidth: 0 }}
                initial={{ opacity: 0, x: dir === "rtl" ? -16 : 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir === "rtl" ? 16 : -16 }}
                transition={{ type: "spring", stiffness: 320, damping: 30 }}
                className="space-y-6"
              >
                <div className="space-y-1.5">
                  <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--fg-primary)]">{title}</h1>
                  <p className="text-sm text-[var(--fg-secondary)] leading-relaxed">{subtitle}</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {mode === "register" && (
                    <>
                      <div className="space-y-1.5">
                        <label htmlFor="yf-name" className="block text-xs font-bold text-[var(--fg-secondary)]">
                          {t.auth.fullName}
                        </label>
                        <div className="relative">
                          <User className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--fg-muted)] peer-focus:text-[var(--accent-primary)]" />
                          <input
                            id="yf-name"
                            type="text"
                            autoComplete="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder={ar ? "مثلاً: سارة العتيبي" : "e.g. Sara Alotaibi"}
                            className={inputCls()}
                          />
                        </div>
                        <AnimatePresence>
                          {greeting && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="overflow-hidden"
                            >
                              <div
                                className={`mt-2 flex items-start gap-2 rounded-2xl px-3.5 py-2.5 text-xs font-semibold leading-relaxed ${
                                  sara
                                    ? "border border-amber-400/40 bg-gradient-to-r from-amber-400/15 to-pink-500/15 text-amber-700 dark:text-amber-300"
                                    : "border border-teal-500/25 bg-teal-500/10 text-teal-700 dark:text-teal-300"
                                }`}
                              >
                                {sara ? <Crown className="mt-0.5 h-4 w-4 shrink-0" /> : <Sparkles className="mt-0.5 h-4 w-4 shrink-0" />}
                                <span>{greeting}</span>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <div className="space-y-1.5">
                        <span className="block text-xs font-bold text-[var(--fg-secondary)]">{t.auth.major}</span>
                        <div className="flex flex-wrap gap-2">
                          {MAJORS.map((m) => (
                            <button
                              key={m}
                              type="button"
                              onClick={() => setMajor(m)}
                              className={`min-h-[40px] rounded-xl px-3 text-xs font-semibold border transition-colors ${
                                major === m
                                  ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                                  : "border-[var(--border-hairline)] text-[var(--fg-secondary)] hover:border-[var(--border-strong)]"
                              }`}
                            >
                              {m}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <span className="block text-xs font-bold text-[var(--fg-secondary)]">{t.auth.level}</span>
                        <div className="grid grid-cols-4 gap-1.5">
                          {LEVELS.map((l) => (
                            <button
                              key={l}
                              type="button"
                              onClick={() => setLevel(l)}
                              className={`min-h-[40px] rounded-xl px-1 text-[11px] font-semibold border transition-colors ${
                                level === l
                                  ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                                  : "border-[var(--border-hairline)] text-[var(--fg-secondary)] hover:border-[var(--border-strong)]"
                              }`}
                            >
                              {l.replace("المستوى ", "")}
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  <div className="space-y-1.5">
                    <label htmlFor="yf-email" className="block text-xs font-bold text-[var(--fg-secondary)]">
                      {t.auth.email}
                    </label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--fg-muted)]" />
                      <input
                        id="yf-email"
                        type={mode === "login" ? "text" : "email"}
                        autoComplete={mode === "login" ? "username" : "email"}
                        dir="ltr"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="student@university.edu.sa"
                        className={`${inputCls()} text-start`}
                      />
                    </div>
                  </div>

                  {mode !== "forgot" && (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <label htmlFor="yf-pw" className="block text-xs font-bold text-[var(--fg-secondary)]">
                          {t.auth.password}
                        </label>
                        {mode === "login" && (
                          <button
                            type="button"
                            onClick={() => switchMode("forgot")}
                            className="text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                          >
                            {t.auth.toForgot}
                          </button>
                        )}
                      </div>
                      <div className="relative">
                        <Lock className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--fg-muted)]" />
                        <input
                          id="yf-pw"
                          type={showPw ? "text" : "password"}
                          autoComplete={mode === "login" ? "current-password" : "new-password"}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••"
                          className={`${inputCls()} pe-12`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPw((s) => !s)}
                          className="absolute end-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg-primary)]"
                          aria-label={showPw ? "Hide password" : "Show password"}
                        >
                          {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {mode === "register" && password && (
                        <div className="flex items-center gap-2 pt-1">
                          <div className="grid flex-1 grid-cols-4 gap-1">
                            {[0, 1, 2, 3].map((i) => (
                              <span
                                key={i}
                                className={`h-1.5 rounded-full transition-colors duration-300 ${
                                  i < pwStrength ? pwColors[Math.max(0, pwStrength - 1)] : "bg-[var(--bg-subtle)]"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-[11px] font-semibold text-[var(--fg-muted)]">
                            {pwLabels[Math.max(0, pwStrength - 1)]}
                          </span>
                        </div>
                      )}
                    </div>
                  )}

                  <AnimatePresence>
                    {error && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0, x: [0, -6, 6, -4, 4, 0] }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-600 dark:text-rose-400"
                      >
                        {error}
                      </motion.div>
                    )}
                    {forgotDone && mode === "forgot" && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex items-center gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-semibold text-emerald-600 dark:text-emerald-400"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0" />
                        <span>{t.auth.forgotSuccess}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    type="submit"
                    disabled={loading}
                    className="yf-shine group inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl brand-gradient text-sm font-bold text-white shadow-[0_12px_30px_rgba(20,184,166,0.3)] active:scale-[0.99] transition-transform disabled:opacity-80"
                  >
                    {loading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <>
                        <span>
                          {mode === "login" ? t.auth.loginBtn : mode === "register" ? t.auth.registerBtn : t.auth.forgotBtn}
                        </span>
                        <Next className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                      </>
                    )}
                  </button>

                  {mode === "forgot" && (
                    <button
                      type="button"
                      onClick={() => switchMode("login")}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)]"
                    >
                      <Back className="h-4 w-4" />
                      {t.auth.toLogin}
                    </button>
                  )}
                </form>
              </motion.div>
            </AnimatePresence>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-[11px] font-semibold text-[var(--fg-muted)]">
                <span className="h-px flex-1 bg-[var(--border-hairline)]" />
                {t.auth.demoTitle}
                <span className="h-px flex-1 bg-[var(--border-hairline)]" />
              </div>
              <button
                type="button"
                onClick={() => loginDemo("student")}
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 text-xs sm:text-sm font-semibold text-[var(--fg-primary)] hover:border-teal-500/50 hover:bg-teal-500/5 transition-colors"
              >
                <GraduationCap className="h-4 w-4 text-teal-600 dark:text-teal-400 transition-transform group-hover:scale-110" />
                <span className="truncate">{t.auth.demoStudent}</span>
              </button>
              <p className="text-center text-[11px] text-[var(--fg-muted)]">
                {ar ? "بياناتك محمية ومشفرة 🔒" : "Your data is protected and encrypted 🔒"}
              </p>
            </div>
          </div>
        </section>
      </motion.div>
    </div>
  );
}
