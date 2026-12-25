"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookOpenText,
  BrainCircuit,
  Briefcase,
  FileDown,
  FileText,
  Network,
  PanelLeftClose,
  PanelLeftOpen,
  Presentation,
  Sparkles,
  Video,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getCopy } from "@/lib/copy";
import { LEARNING_STYLES } from "@/lib/data";
import { pickGender } from "@/lib/gender";
import { EASE_OUT_EXPO, SPRING_SNAPPY } from "@/lib/motion";
import type { WorkspaceTabId } from "@/lib/types";
import { StructuredNotesView } from "./workspace/StructuredNotesView";
import { ConceptMapView } from "./workspace/ConceptMapView";
import { AppliedScenariosView } from "./workspace/AppliedScenariosView";
import { ActiveRecallView } from "./workspace/ActiveRecallView";
import { AiTutorPanel } from "./AiTutorPanel";

export function StudyWorkspace() {
  const {
    locale,
    dir,
    studentGender,
    setView,
    lectures,
    activeLecture,
    openLecture,
    workspaceTab,
    setWorkspaceTab,
    dna,
  } = useApp();
  const t = getCopy(locale);

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [tutorOpen, setTutorOpen] = useState(false);
  const BackIcon = dir === "rtl" ? ArrowRight : ArrowLeft;
  const dnaMeta = dna ? LEARNING_STYLES[dna.dominant] : null;

  // Sticky mini reading progress bar synced to page scroll
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const tabs: {
    id: WorkspaceTabId;
    label: string;
    Icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: "notes", label: t.workspace.tabs.notes, Icon: BookOpenText },
    { id: "map", label: t.workspace.tabs.map, Icon: Network },
    { id: "applied", label: t.workspace.tabs.applied, Icon: Briefcase },
    { id: "recall", label: t.workspace.tabs.recall, Icon: BrainCircuit },
  ];

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 pt-5 pb-28 md:pb-16 print-page-reset">
      {/* Sticky mini reading progress bar */}
      <div
        className="no-print fixed top-0 inset-x-0 z-50 h-1 bg-transparent pointer-events-none"
        aria-hidden="true"
      >
        <motion.div
          className="h-full origin-left rtl:origin-right accent-gradient shadow-[0_0_12px_rgba(99,102,241,0.55)]"
          style={{ scaleX: smoothProgress }}
        />
      </div>

      {/* Print-only executive header */}
      <div className="print-only mb-6 border-b border-zinc-200 pb-4">
        <div className="flex items-center justify-between text-xs text-zinc-500">
          <span>
            {t.brand} — {t.brandSub}
          </span>
          <span>
            {activeLecture.subject[locale]} • {activeLecture.sourceType}
          </span>
        </div>
        <h1 className="mt-2 text-2xl font-bold text-zinc-950">
          {activeLecture.title[locale]}
        </h1>
        <p className="mt-1 text-sm text-zinc-600">{activeLecture.subtitle[locale]}</p>
      </div>

      <div className="flex gap-5 items-start">
        {/* Collapsible Desktop Sidebar */}
        <aside
          className={`no-print hidden lg:flex flex-col shrink-0 transition-[width] duration-200 ${
            sidebarOpen ? "w-72" : "w-14"
          }`}
        >
          <div className="surface-glass sticky top-24 max-h-[calc(100vh-120px)] flex flex-col rounded-3xl p-3">
            <div className="flex items-center justify-between gap-2 px-1 pb-2.5 border-b border-[var(--border-hairline)] shrink-0">
              {sidebarOpen && (
                <button
                  type="button"
                  onClick={() => setView("dashboard")}
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
                >
                  <BackIcon className="h-3.5 w-3.5" />
                  <span>{t.workspace.backToDashboard}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setSidebarOpen((s) => !s)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-xl text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg-primary)] ms-auto"
                aria-label={locale === "ar" ? "طي أو فتح القائمة" : "Toggle sidebar"}
              >
                {sidebarOpen ? (
                  <PanelLeftClose className="h-4 w-4" />
                ) : (
                  <PanelLeftOpen className="h-4 w-4" />
                )}
              </button>
            </div>

            {sidebarOpen ? (
              <div className="mt-3 flex-1 overflow-y-auto overscroll-contain space-y-1.5 pe-0.5">
                <div className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-widest text-[var(--fg-muted)]">
                  {t.workspace.libraryLabel} ({lectures.length})
                </div>
                {lectures.map((lec) => {
                  const isActive = lec.id === activeLecture.id;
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
                      onClick={() => openLecture(lec.id, workspaceTab)}
                      className={`flex w-full min-h-[52px] items-start gap-2.5 rounded-2xl border p-2.5 text-start transition-colors ${
                        isActive
                          ? "border-indigo-500/40 bg-indigo-500/10"
                          : "border-transparent hover:bg-[var(--bg-subtle)]"
                      }`}
                    >
                      <Icon
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isActive
                            ? "text-indigo-500 dark:text-indigo-400"
                            : isStory
                              ? "text-amber-500"
                              : "text-[var(--fg-muted)]"
                        }`}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-xs font-semibold text-[var(--fg-primary)]">
                          {lec.title[locale]}
                        </div>
                        <div className="mt-1 flex items-center justify-between text-[10px] text-[var(--fg-muted)]">
                          <span>{isStory ? (locale === "ar" ? "رواية" : "Story") : lec.sourceType}</span>
                          <span className="font-mono font-semibold tabular-nums text-[var(--fg-secondary)]">
                            {lec.mastery}%
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="mt-3 flex-1 overflow-y-auto overscroll-contain flex flex-col items-center gap-2">
                {lectures.map((lec) => {
                  const isActive = lec.id === activeLecture.id;
                  return (
                    <button
                      key={lec.id}
                      type="button"
                      onClick={() => openLecture(lec.id, workspaceTab)}
                      title={lec.title[locale]}
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[11px] font-bold transition-colors ${
                        isActive
                          ? "bg-indigo-500 text-white"
                          : "text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg-primary)]"
                      }`}
                    >
                      {lec.title[locale].slice(0, 1).toUpperCase()}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </aside>

        {/* Main Workspace Stage */}
        <section className="min-w-0 flex-1 space-y-5">
          {/* Streamlined Lecture Header */}
          <div className="surface-glass no-print rounded-3xl p-4 sm:p-6">
            {/* Row 1: Subject pill + file metadata + live mastery badge */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <span className="inline-flex items-center rounded-full border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-600 dark:text-indigo-300">
                  {activeLecture.subject[locale]}
                </span>
                <span className="text-[11px] text-[var(--fg-muted)]">
                  {activeLecture.sourceType} • {activeLecture.pageCount} {t.workspace.pagesLabel}
                </span>
                {dnaMeta && (
                  <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px] font-medium text-[var(--fg-secondary)]">
                    <Sparkles className="h-2.5 w-2.5 text-indigo-400" />
                    {dnaMeta.shortLabel[locale]}
                  </span>
                )}
              </div>

              <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 text-[11px]">
                <span className="text-[var(--fg-muted)]">
                  {locale === "ar" ? "إتقانك" : "Mastery"}
                </span>
                <span className="font-mono font-bold text-indigo-500 dark:text-indigo-400 tabular-nums">
                  {activeLecture.mastery}%
                </span>
              </div>
            </div>

            {/* Row 2: Crisp title & subtitle */}
            <div className="mt-3.5 sm:mt-4">
              <h1 className="font-display text-xl sm:text-3xl font-bold text-[var(--fg-primary)] leading-snug">
                {activeLecture.title[locale]}
              </h1>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[var(--fg-secondary)] max-w-3xl">
                {activeLecture.subtitle[locale]}
              </p>
            </div>

            {/* Row 3: Clean, non-crowded action bar */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setView("dashboard")}
                className="inline-flex lg:hidden min-h-[40px] items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--fg-secondary)] active:scale-[0.98]"
              >
                <BackIcon className="h-3.5 w-3.5" />
                <span>{t.workspace.backToDashboard}</span>
              </button>

              <button
                type="button"
                onClick={() => setTutorOpen(true)}
                className="inline-flex min-h-[40px] flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl border border-indigo-500/40 bg-indigo-500/12 px-3.5 text-xs font-semibold text-indigo-600 dark:text-indigo-300 hover:bg-indigo-500/20 active:scale-[0.98]"
              >
                <img
                  src="/images/mascots/sara-tutor.jpg"
                  alt="Youfo"
                  className="h-5 w-5 rounded-full object-cover border border-indigo-400/60"
                  draggable={false}
                />
                <span>
                  {locale === "ar"
                    ? pickGender(studentGender, "اسأل يوفو", "اسألي يوفو")
                    : t.workspace.askAi}
                </span>
              </button>

              <button
                type="button"
                onClick={handlePrintPdf}
                className="inline-flex min-h-[40px] flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-xl accent-gradient px-3.5 text-xs font-semibold text-white shadow-[0_4px_20px_rgba(99,102,241,0.3)] hover:opacity-95 active:scale-[0.98]"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>{t.workspace.exportPdf}</span>
              </button>
            </div>

            {/* Quick lecture switcher strip (mobile & tablet) */}
            <div className="mt-4 flex lg:hidden gap-1.5 overflow-x-auto overscroll-contain pb-1">
              {lectures.map((lec) => {
                const isActive = lec.id === activeLecture.id;
                return (
                  <button
                    key={lec.id}
                    type="button"
                    onClick={() => openLecture(lec.id, workspaceTab)}
                    className={`shrink-0 max-w-[200px] min-h-[36px] truncate rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                      isActive
                        ? "border-indigo-500 bg-indigo-500/15 text-indigo-600 dark:text-indigo-300"
                        : "border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--fg-secondary)]"
                    }`}
                  >
                    {lec.title[locale]}
                  </button>
                );
              })}
            </div>

            {/* Dynamic Style Switcher Pill Bar (Desktop / Tablet) */}
            <div className="mt-5 hidden md:flex items-center gap-1.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1.5">
              {tabs.map(({ id, label, Icon }) => {
                const active = workspaceTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setWorkspaceTab(id)}
                    className={`relative flex flex-1 min-h-[40px] items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "text-[var(--fg-primary)]"
                        : "text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="workspace-tab-pill"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-sm"
                      />
                    )}
                    <Icon
                      className={`relative z-10 h-4 w-4 ${
                        active ? "text-indigo-500 dark:text-indigo-400" : ""
                      }`}
                    />
                    <span className="relative z-10 truncate">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animated Tab Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeLecture.id}-${workspaceTab}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
            >
              {workspaceTab === "notes" && <StructuredNotesView lecture={activeLecture} />}
              {workspaceTab === "map" && <ConceptMapView lecture={activeLecture} />}
              {workspaceTab === "applied" && <AppliedScenariosView lecture={activeLecture} />}
              {workspaceTab === "recall" && <ActiveRecallView lecture={activeLecture} />}
            </motion.div>
          </AnimatePresence>
        </section>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        className="no-print fixed bottom-0 inset-x-0 z-40 border-t border-[var(--border-hairline)] bg-[var(--bg-glass)] backdrop-blur-xl px-2 pb-[env(safe-area-inset-bottom)] md:hidden"
        aria-label={locale === "ar" ? "أوضاع المذاكرة" : "Study mode navigation"}
      >
        <div className="grid grid-cols-4 gap-1 py-2">
          {tabs.map(({ id, label, Icon }) => {
            const active = workspaceTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setWorkspaceTab(id)}
                className={`flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[10px] font-semibold transition-colors ${
                  active
                    ? "text-indigo-500 dark:text-indigo-400 bg-indigo-500/10"
                    : "text-[var(--fg-muted)]"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="truncate max-w-full px-1">{label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Youfo Tutor Drawer */}
      <AiTutorPanel
        open={tutorOpen}
        onClose={() => setTutorOpen(false)}
        lecture={activeLecture}
      />
    </div>
  );
}
