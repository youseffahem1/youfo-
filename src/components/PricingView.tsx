"use client";

import React, { useState } from "react";
import { Check, CreditCard, Crown, Lock } from "lucide-react";
import { useSystem } from "@/context/SystemContext";
import { getDict } from "@/lib/i18n";
import { ModalPortal } from "./ModalPortal";

export function PricingView() {
  const { locale, currentUser, settings, upgradeCurrentToPro, navigate } = useSystem();
  const t = getDict(locale);

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [method, setMethod] = useState<"Mada" | "Visa" | "Apple Pay">("Mada");
  const [paidSuccess, setPaidSuccess] = useState(false);

  const isPro = currentUser?.plan === "pro";

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      setCheckoutOpen(false);
      navigate("auth");
      return;
    }
    upgradeCurrentToPro(method);
    setPaidSuccess(true);
    setCheckoutOpen(false);
  };

  return (
    <main className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h1 className="font-display text-2xl sm:text-4xl font-bold text-[var(--fg-primary)]">
          {t.pricing.title}
        </h1>
        <p className="text-xs sm:text-sm text-[var(--fg-secondary)]">
          {t.pricing.subtitle}
        </p>
      </div>

      {paidSuccess && (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center text-sm font-semibold text-emerald-700 dark:text-emerald-300">
          {t.pricing.paymentSuccess}
        </div>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        <div className="card-surface rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div>
              <h2 className="font-display text-xl font-bold text-[var(--fg-primary)]">
                {t.pricing.freeTitle}
              </h2>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="font-display text-3xl font-bold text-[var(--fg-primary)] tabular-nums">
                  {t.pricing.freePrice}
                </span>
                <span className="text-xs text-[var(--fg-muted)]">{t.pricing.perMonth}</span>
              </div>
            </div>

            <ul className="space-y-2.5 text-xs sm:text-sm text-[var(--fg-secondary)]">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[var(--accent-primary)] shrink-0" />
                <span>
                  {locale === "ar"
                    ? "الوصول الكامل لجميع المخرجات الـ 6 داخل المحاضرة"
                    : "All 6 learning outputs inside every lecture"}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[var(--accent-primary)] shrink-0" />
                <span>
                  {locale === "ar"
                    ? `حد يومي ${settings.freeDailyLimit} عمليات ذكاء اصطناعي`
                    : `${settings.freeDailyLimit} daily AI operations`}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[var(--accent-primary)] shrink-0" />
                <span>
                  {locale === "ar"
                    ? "الاختبارات وتحليل نقاط القوة والضعف"
                    : "Quizzes and strengths/weaknesses tracking"}
                </span>
              </li>
              <li className="flex items-center gap-2 text-[var(--fg-muted)] line-through">
                <Lock className="h-4 w-4 shrink-0" />
                <span>
                  {locale === "ar"
                    ? "تصدير الملفات بصيغة PDF"
                    : "Clean PDF Export"}
                </span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            disabled
            className="h-11 w-full rounded-xl subtle-surface text-xs sm:text-sm font-semibold text-[var(--fg-muted)]"
          >
            {currentUser && !isPro ? t.pricing.currentPlan : t.pricing.freeTitle}
          </button>
        </div>

        <div className="relative overflow-hidden rounded-3xl border-2 border-[var(--accent-primary)] bg-[var(--bg-surface)] p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-lg">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-[var(--fg-primary)]">
                {t.pricing.proTitle}
              </h2>
              <Crown className="h-6 w-6 text-amber-500" />
            </div>
            <div className="flex items-baseline gap-1">
              <span className="font-display text-3xl font-bold text-[var(--accent-primary)] tabular-nums">
                {settings.proPriceSar} {locale === "ar" ? "ر.س" : "SAR"}
              </span>
              <span className="text-xs text-[var(--fg-muted)]">{t.pricing.perMonth}</span>
            </div>

            <ul className="space-y-2.5 text-xs sm:text-sm text-[var(--fg-primary)]">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[var(--accent-primary)] shrink-0" />
                <span>
                  {locale === "ar"
                    ? `حد يومي موسّع (${settings.proDailyLimit} عملية ذكية)`
                    : `Expanded quota (${settings.proDailyLimit} daily AI operations)`}
                </span>
              </li>
              <li className="flex items-center gap-2 font-semibold">
                <Check className="h-4 w-4 text-[var(--accent-primary)] shrink-0" />
                <span>
                  {locale === "ar"
                    ? "تصدير PDF غير محدود للملخصات والشروحات"
                    : "Unlimited clean PDF exports"}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[var(--accent-primary)] shrink-0" />
                <span>
                  {locale === "ar"
                    ? "أولوية تحليل الملفات الكبيرة والفيديو"
                    : "Priority analysis for slides and videos"}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[var(--accent-primary)] shrink-0" />
                <span>
                  {locale === "ar"
                    ? "تحديثات تكيفية مستمرة طوال الفصل الدراسي"
                    : "Continuous adaptive updates all semester"}
                </span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            disabled={Boolean(isPro)}
            onClick={() => setCheckoutOpen(true)}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl brand-gradient text-xs sm:text-sm font-semibold text-white shadow-sm disabled:opacity-60"
          >
            <CreditCard className="h-4 w-4" />
            <span>{isPro ? t.pricing.currentPlan : t.pricing.selectPro}</span>
          </button>
        </div>
      </div>

      <ModalPortal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        title={t.pricing.checkoutTitle}
      >
        <form onSubmit={handlePay} className="space-y-4">
          <div className="rounded-xl subtle-surface p-4 flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--fg-secondary)]">
              {t.pricing.proTitle}
            </span>
            <span className="font-display text-base font-bold text-[var(--accent-primary)] tabular-nums">
              {settings.proPriceSar} {locale === "ar" ? "ر.س" : "SAR"}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {(["Mada", "Visa", "Apple Pay"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMethod(m)}
                className={`h-11 rounded-xl border text-xs font-bold ${
                  method === m
                    ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                    : "subtle-surface text-[var(--fg-secondary)]"
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <button
            type="submit"
            className="h-11 w-full rounded-xl brand-gradient text-sm font-semibold text-white"
          >
            {t.pricing.payBtn}
          </button>
        </form>
      </ModalPortal>
    </main>
  );
}
