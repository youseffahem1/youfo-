"use client";

import React from "react";
import { motion } from "framer-motion";
import { Languages, Moon, Sparkles, Sun } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getCopy } from "@/lib/copy";
import { LEARNING_STYLES } from "@/lib/data";
import { SPRING_SNAPPY } from "@/lib/motion";
import { BrandMark } from "./BrandMark";
import type { AppView } from "@/lib/types";

export function Navbar() {
  const { locale, toggleLocale, theme, toggleTheme, view, setView, dna } = useApp();
  const t = getCopy(locale);

  const navItems: { id: AppView; label: string }[] = [
    { id: "landing", label: t.nav.overview },
    { id: "dashboard", label: t.nav.dashboard },
    { id: "workspace", label: t.nav.workspace },
  ];

  const dnaMeta = dna ? LEARNING_STYLES[dna.dominant] : null;

  return (
    <header className="sticky top-0 z-40 w-full no-print">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 pt-2.5 sm:pt-3">
        <nav
          className="surface-glass rounded-2xl px-2.5 sm:px-4"
          aria-label="Primary navigation"
        >
          <div className="flex h-13 sm:h-14 items-center justify-between gap-2">
            {/* Brand */}
            <button
              type="button"
              onClick={() => setView("landing")}
              className="flex items-center gap-2 rounded-xl px-1 py-1 text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 shrink-0"
            >
              <BrandMark size={26} />
              <div className="flex flex-col leading-none">
                <span className="font-display text-sm font-bold tracking-tight text-[var(--fg-primary)]">
                  {t.brand}
                </span>
                <span className="hidden sm:block text-[10px] font-medium text-[var(--fg-muted)] mt-0.5">
                  {t.brandSub}
                </span>
              </div>
            </button>

            {/* Center desktop view switcher */}
            <div className="hidden md:flex items-center gap-1 rounded-xl p-1 surface-subtle">
              {navItems.map((item) => {
                const active = view === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setView(item.id)}
                    className={`relative rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "text-[var(--fg-primary)]"
                        : "text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {dnaMeta && (
                <button
                  type="button"
                  onClick={() => setView("onboarding")}
                  className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--fg-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)]"
                  title={t.nav.retakeDna}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: dnaMeta.accentHex }}
                  />
                  <span>{dnaMeta.shortLabel[locale]}</span>
                </button>
              )}

              <button
                type="button"
                onClick={toggleLocale}
                className="inline-flex h-9 items-center gap-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 text-xs font-semibold text-[var(--fg-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)]"
                aria-label="Toggle language"
              >
                <Languages className="h-3.5 w-3.5" />
                <span>{t.nav.langSwitch}</span>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--fg-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)]"
                aria-label={theme === "dark" ? t.nav.lightMode : t.nav.darkMode}
              >
                {theme === "dark" ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setView(dna ? "dashboard" : "onboarding")}
                className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-xl accent-gradient px-3.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:opacity-95 active:scale-[0.98]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{dna ? t.nav.dashboard : t.nav.startLearning}</span>
              </button>
            </div>
          </div>

          {/* Mobile compact segmented nav bar */}
          <div className="flex md:hidden items-center gap-1 border-t border-[var(--border-hairline)] py-1.5">
            {navItems.map((item) => {
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setView(item.id)}
                  className={`relative flex-1 rounded-lg py-1.5 text-[11px] font-semibold transition-colors ${
                    active
                      ? "bg-[var(--bg-subtle)] text-[var(--fg-primary)] border border-[var(--border-hairline)]"
                      : "text-[var(--fg-muted)]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </header>
  );
}
