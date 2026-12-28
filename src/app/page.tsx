"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSystem } from "@/context/SystemContext";
import { Navbar } from "@/components/Navbar";
import { LandingView } from "@/components/LandingView";
import { AuthView } from "@/components/AuthView";
import { AssessmentView } from "@/components/AssessmentView";
import { DashboardView } from "@/components/DashboardView";
import { WorkspaceView } from "@/components/WorkspaceView";
import { PricingView } from "@/components/PricingView";
import { AdminView } from "@/components/AdminView";
import { ProfileView } from "@/components/ProfileView";

export default function HomePage() {
  const { page, locale, settings, adminAuthed } = useSystem();
  const showMaintenance = Boolean(settings.maintenanceMode) && !adminAuthed && page !== "admin" && page !== "auth";

  return (
    <div className="relative min-h-screen flex flex-col">
      <div className="academic-backdrop pointer-events-none fixed inset-0 z-0 no-print" aria-hidden="true" />
      <Navbar />

      {settings.announcement && settings.announcement.trim().length > 0 && (
        <div className="no-print relative z-20 border-b border-teal-500/30 bg-gradient-to-r from-teal-600 via-teal-500 to-blue-600 px-4 py-2 text-center text-xs font-semibold text-white">
          {settings.announcement}
        </div>
      )}

      <div className="flex-1 w-full min-w-0">
        {showMaintenance ? (
          <main className="relative z-10 mx-auto flex min-h-[65vh] max-w-lg flex-col items-center justify-center px-4 text-center space-y-4">
            <div className="card-surface rounded-3xl p-8 space-y-3">
              <h1 className="font-display text-2xl font-bold text-[var(--fg-primary)]">
                {locale === "ar" ? "المنصة تحت الصيانة حالياً" : "Platform Under Maintenance"}
              </h1>
              <p className="text-sm text-[var(--fg-secondary)] leading-relaxed">
                {locale === "ar"
                  ? "نعمل حالياً على تحديث المنصة لتجربة أفضل. نعود قريباً!"
                  : "We are upgrading the platform for a better experience. Back shortly!"}
              </p>
            </div>
          </main>
        ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22 }}
            className="w-full min-w-0"
          >
            {page === "landing" && <LandingView />}
            {page === "auth" && <AuthView />}
            {page === "assessment" && <AssessmentView />}
            {page === "dashboard" && <DashboardView />}
            {page === "workspace" && <WorkspaceView />}
            {page === "pricing" && <PricingView />}
            {page === "admin" && <AdminView />}
            {page === "profile" && <ProfileView />}
          </motion.div>
        </AnimatePresence>
        )}
      </div>

      <footer className="no-print relative z-10 border-t border-[var(--border-hairline)] py-6">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-2 px-4 sm:px-6 lg:px-8 text-xs text-[var(--fg-muted)]">
          <span>
            {locale === "ar"
              ? "أكاديميا AI — نظام تعليمي ذكي قائم على الويب لطلاب الجامعات."
              : "Academia AI — Web-Based Intelligent Learning System for University Students."}
          </span>
          <span>
            {locale === "ar"
              ? "تعلم تكيفي هجين • نموذج Freemium • عربي / إنجليزي"
              : "Hybrid Adaptive Engine • Freemium • RTL / LTR"}
          </span>
        </div>
      </footer>
    </div>
  );
}
