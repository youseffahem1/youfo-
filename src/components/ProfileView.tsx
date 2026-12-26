"use client";

import React, { useState } from "react";
import { CheckCircle2, Crown, GraduationCap } from "lucide-react";
import { useSystem } from "@/context/SystemContext";
import { getDict } from "@/lib/i18n";

export function ProfileView() {
  const { locale, currentUser, updateProfile, navigate } = useSystem();
  const t = getDict(locale);

  const [name, setName] = useState(currentUser?.name ?? "");
  const [major, setMajor] = useState(currentUser?.major ?? "");
  const [academicLevel, setAcademicLevel] = useState(currentUser?.academicLevel ?? "");
  const [saved, setSaved] = useState(false);

  if (!currentUser) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <button
          type="button"
          onClick={() => navigate("auth")}
          className="rounded-xl brand-gradient px-6 py-2.5 text-sm font-semibold text-white"
        >
          {t.nav.login}
        </button>
      </div>
    );
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, major, academicLevel });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2400);
  };

  return (
    <main className="relative z-10 mx-auto max-w-2xl px-4 py-10 space-y-6">
      <h1 className="font-display text-2xl font-bold text-[var(--fg-primary)]">
        {t.profile.title}
      </h1>

      <div className="card-surface rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
          <div>
            <div className="font-display text-base font-bold text-[var(--fg-primary)]">
              {currentUser.name}
            </div>
            <div className="text-xs text-[var(--fg-muted)]" dir="ltr">
              {currentUser.email}
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold text-[var(--accent-primary)]">
            {currentUser.plan === "pro" ? <Crown className="h-3.5 w-3.5 text-amber-500" /> : <GraduationCap className="h-3.5 w-3.5" />}
            {t.roles[currentUser.plan]}
          </span>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
              {t.auth.fullName}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-11 w-full rounded-xl subtle-surface px-3.5 text-sm text-[var(--fg-primary)] focus:outline-none"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
                {t.auth.major}
              </label>
              <input
                type="text"
                value={major}
                onChange={(e) => setMajor(e.target.value)}
                className="h-11 w-full rounded-xl subtle-surface px-3.5 text-sm text-[var(--fg-primary)] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
                {t.auth.level}
              </label>
              <input
                type="text"
                value={academicLevel}
                onChange={(e) => setAcademicLevel(e.target.value)}
                className="h-11 w-full rounded-xl subtle-surface px-3.5 text-sm text-[var(--fg-primary)] focus:outline-none"
              />
            </div>
          </div>

          {saved && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              <span>{t.profile.saved}</span>
            </div>
          )}

          <div className="flex flex-wrap gap-2 pt-2">
            <button
              type="submit"
              className="h-10 rounded-xl brand-gradient px-5 text-xs font-semibold text-white"
            >
              {t.profile.save}
            </button>
            <button
              type="button"
              onClick={() => navigate("assessment")}
              className="h-10 rounded-xl subtle-surface px-4 text-xs font-semibold text-[var(--fg-primary)]"
            >
              {t.profile.retakeAssessment}
            </button>
            <button
              type="button"
              onClick={() => navigate("pricing")}
              className="h-10 rounded-xl subtle-surface px-4 text-xs font-semibold text-[var(--accent-primary)]"
            >
              {t.profile.switchPlan}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
