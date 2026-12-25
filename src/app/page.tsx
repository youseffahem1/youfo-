"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { getCopy } from "@/lib/copy";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { AmbientMesh } from "@/components/AmbientMesh";
import { Navbar } from "@/components/Navbar";
import { HeroLanding } from "@/components/HeroLanding";
import { OnboardingQuiz } from "@/components/OnboardingQuiz";
import { CommandDashboard } from "@/components/CommandDashboard";
import { StudyWorkspace } from "@/components/StudyWorkspace";
import { FloatingMascotBuddy } from "@/components/FloatingMascotBuddy";

export default function HomePage() {
  const { view, locale, activeLectureId } = useApp();
  const t = getCopy(locale);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [view, activeLectureId]);

  return (
    <div className="relative min-h-screen flex flex-col">
      <AmbientMesh />
      {view !== "onboarding" && <Navbar />}

      <div className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
          >
            {view === "landing" && <HeroLanding />}
            {view === "onboarding" && <OnboardingQuiz />}
            {view === "dashboard" && <CommandDashboard />}
            {view === "workspace" && <StudyWorkspace />}
          </motion.div>
        </AnimatePresence>
      </div>

      {view !== "onboarding" && view !== "workspace" && (
        <footer className="relative z-10 border-t border-[var(--border-hairline)] py-6 no-print">
          <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-2 px-4 sm:px-6 lg:px-8 text-xs text-[var(--fg-muted)]">
            <span>{t.footer.note}</span>
            <span>{t.footer.shortcutTip}</span>
          </div>
        </footer>
      )}

      {view !== "onboarding" && <FloatingMascotBuddy />}
    </div>
  );
}
