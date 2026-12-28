"use client";

import React from "react";
import {
  Crown,
  Languages,
  LogOut,
  Moon,
  Shield,
  Sun,
  User,
  Zap,
} from "lucide-react";
import { useSystem } from "@/context/SystemContext";
import { getDict } from "@/lib/i18n";
import { BrandLogo } from "./BrandLogo";
import type { AppPage } from "@/lib/types";

export function Navbar() {
  const {
    locale,
    toggleLocale,
    theme,
    toggleTheme,
    page,
    navigate,
    currentUser,
    dailyLimitForUser,
    logout,
    adminAuthed,
    adminLogoutBackend,
  } = useSystem();
  const t = getDict(locale);

  const navLinks: { id: AppPage; label: string; show: boolean }[] = [
    { id: "landing", label: t.nav.home, show: !currentUser },
    { id: "dashboard", label: t.nav.dashboard, show: Boolean(currentUser) },
    { id: "workspace", label: t.nav.workspace, show: Boolean(currentUser) },
    { id: "pricing", label: t.nav.pricing, show: true },
    { id: "admin", label: t.nav.admin, show: adminAuthed },
  ];

  const limit = dailyLimitForUser(currentUser);
  const used = currentUser?.aiUsedToday ?? 0;

  return (
    <header className="no-print sticky top-0 z-40 w-full border-b border-[var(--border-hairline)] glass-bar">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3.5 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigate(currentUser ? (currentUser.role === "admin" ? "admin" : "dashboard") : "landing")}
          className="flex items-center gap-2.5 text-start shrink-0"
        >
          <BrandLogo size={32} />
          <div className="leading-tight">
            <div className="font-display text-sm font-bold text-[var(--fg-primary)]">
              {t.brand}
            </div>
            <div className="hidden sm:block text-[10px] font-medium text-[var(--fg-muted)]">
              {t.brandSub}
            </div>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
          {navLinks
            .filter((l) => l.show)
            .map((link) => {
              const active = page === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => navigate(link.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                      : "text-[var(--fg-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg-primary)]"
                  }`}
                >
                  {link.id === "admin" && <Shield className="inline h-3.5 w-3.5 me-1" />}
                  {link.label}
                </button>
              );
            })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {currentUser && currentUser.role === "student" && (
            <button
              type="button"
              onClick={() => navigate("pricing")}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full subtle-surface px-2.5 py-1 text-[11px] font-semibold text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] tabular-nums"
              title={t.nav.quotaLabel}
            >
              {currentUser.plan === "pro" ? (
                <Crown className="h-3.5 w-3.5 text-amber-500" />
              ) : (
                <Zap className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
              )}
              <span>
                {Math.max(0, limit - used)}/{limit}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex h-9 items-center gap-1 rounded-xl subtle-surface px-2.5 text-xs font-semibold text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
            aria-label="Switch language"
          >
            <Languages className="h-3.5 w-3.5" />
            <span>{t.nav.langSwitch}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl subtle-surface text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
            aria-label={theme === "dark" ? t.nav.light : t.nav.dark}
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {adminAuthed && !currentUser ? (
            <button
              type="button"
              onClick={() => adminLogoutBackend()}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl subtle-surface px-3 text-xs font-semibold text-rose-500 hover:bg-rose-500/10"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{t.nav.logout}</span>
            </button>
          ) : currentUser ? (
            <>
              <button
                type="button"
                onClick={() => navigate("profile")}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl subtle-surface px-2.5 text-xs font-semibold text-[var(--fg-primary)]"
                aria-label={t.nav.profile}
              >
                <User className="h-3.5 w-3.5" />
                <span className="hidden lg:inline max-w-[110px] truncate">
                  {currentUser.name.split(" ")[0]}
                </span>
              </button>
              <button
                type="button"
                onClick={logout}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl subtle-surface text-[var(--fg-muted)] hover:text-rose-600"
                aria-label={t.nav.logout}
                title={t.nav.logout}
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => navigate("auth")}
              className="inline-flex h-9 items-center rounded-xl brand-gradient px-3.5 text-xs font-semibold text-white shadow-sm hover:opacity-95"
            >
              {t.nav.login}
            </button>
          )}
        </div>
      </div>

      {currentUser && (
        <div className="flex md:hidden items-center gap-1 overflow-x-auto border-t border-[var(--border-hairline)] px-3 py-1.5 overscroll-contain">
          {navLinks
            .filter((l) => l.show)
            .map((link) => {
              const active = page === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => navigate(link.id)}
                  className={`shrink-0 rounded-lg px-3 py-1.5 text-[11px] font-semibold ${
                    active
                      ? "bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                      : "text-[var(--fg-secondary)]"
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
        </div>
      )}
    </header>
  );
}
