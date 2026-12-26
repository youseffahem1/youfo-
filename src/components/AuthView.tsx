"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, GraduationCap, Shield } from "lucide-react";
import { useSystem } from "@/context/SystemContext";
import { getDict } from "@/lib/i18n";
import { BrandLogo } from "./BrandLogo";

export function AuthView() {
  const { locale, login, loginDemo, registerStudent, settings } = useSystem();
  const t = getDict(locale);

  const [mode, setMode] = useState<"login" | "register" | "forgot">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [major, setMajor] = useState("علوم الحاسب");
  const [level, setLevel] = useState("المستوى الخامس");
  const [error, setError] = useState("");
  const [forgotDone, setForgotDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (mode === "login") {
      const ok = login(email);
      if (!ok) {
        setError(
          locale === "ar"
            ? "البريد غير مسجل — جرّب الدخول السريع بالأسفل أو أنشئ حساباً جديداً."
            : "Email not found — use quick demo login below or create a new account."
        );
      }
      return;
    }
    if (mode === "register") {
      if (!settings.allowRegistration) {
        setError(
          locale === "ar"
            ? "التسجيل الجديد مغلق مؤقتاً من إعدادات مسؤول النظام."
            : "Registration is currently disabled by system admin."
        );
        return;
      }
      if (!name.trim() || !email.trim()) {
        setError(locale === "ar" ? "يرجى تعبئة الاسم والبريد الإلكتروني." : "Name and email are required.");
        return;
      }
      registerStudent(name, email, major, level);
      return;
    }
    setForgotDone(true);
  };

  return (
    <div className="relative z-10 mx-auto flex min-h-[calc(100vh-80px)] max-w-md items-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-surface w-full rounded-3xl p-6 sm:p-8 space-y-6"
      >
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <BrandLogo size={40} />
          </div>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-[var(--fg-primary)]">
            {mode === "login"
              ? t.auth.loginTitle
              : mode === "register"
                ? t.auth.registerTitle
                : t.auth.forgotTitle}
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
                  {t.auth.fullName}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-11 w-full rounded-xl subtle-surface px-3.5 text-sm text-[var(--fg-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
                    {t.auth.major}
                  </label>
                  <input
                    type="text"
                    value={major}
                    onChange={(e) => setMajor(e.target.value)}
                    className="h-11 w-full rounded-xl subtle-surface px-3 text-xs text-[var(--fg-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
                    {t.auth.level}
                  </label>
                  <input
                    type="text"
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    className="h-11 w-full rounded-xl subtle-surface px-3 text-xs text-[var(--fg-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
              {t.auth.email}
            </label>
            <input
              type="email"
              required
              dir="ltr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@university.edu.sa"
              className="h-11 w-full rounded-xl subtle-surface px-3.5 text-sm text-[var(--fg-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
            />
          </div>

          {mode !== "forgot" && (
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
                {t.auth.password}
              </label>
              <input
                type="password"
                required
                dir="ltr"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="h-11 w-full rounded-xl subtle-surface px-3.5 text-sm text-[var(--fg-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-600 dark:text-rose-400">
              {error}
            </div>
          )}

          {forgotDone && mode === "forgot" && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{t.auth.forgotSuccess}</span>
            </div>
          )}

          <button
            type="submit"
            className="h-11 w-full rounded-xl brand-gradient text-sm font-semibold text-white shadow-sm hover:opacity-95"
          >
            {mode === "login"
              ? t.auth.loginBtn
              : mode === "register"
                ? t.auth.registerBtn
                : t.auth.forgotBtn}
          </button>
        </form>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          {mode === "login" ? (
            <>
              <button
                type="button"
                onClick={() => {
                  setMode("register");
                  setError("");
                }}
                className="font-semibold text-[var(--accent-primary)]"
              >
                {t.auth.toRegister}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("forgot");
                  setForgotDone(false);
                }}
                className="text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
              >
                {t.auth.toForgot}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setError("");
              }}
              className="font-semibold text-[var(--accent-primary)]"
            >
              {t.auth.toLogin}
            </button>
          )}
        </div>

        <div className="border-t border-[var(--border-hairline)] pt-5 space-y-2.5">
          <div className="text-center text-[11px] font-semibold text-[var(--fg-muted)]">
            {t.auth.demoTitle}
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => loginDemo("student")}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl subtle-surface px-3 text-xs font-semibold text-[var(--fg-primary)] hover:border-[var(--border-strong)]"
            >
              <GraduationCap className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              <span>{t.auth.demoStudent}</span>
            </button>
            <button
              type="button"
              onClick={() => loginDemo("admin")}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl subtle-surface px-3 text-xs font-semibold text-[var(--fg-primary)] hover:border-[var(--border-strong)]"
            >
              <Shield className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span>{t.auth.demoAdmin}</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
