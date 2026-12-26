"use client";

import React, { useState } from "react";
import { CheckCircle2, CreditCard, RotateCcw, Settings, Shield, Users } from "lucide-react";
import { useSystem } from "@/context/SystemContext";
import { getDict } from "@/lib/i18n";

export function AdminView() {
  const {
    locale,
    users,
    payments,
    settings,
    updateSettings,
    adminTogglePlan,
    adminToggleStatus,
    adminResetQuota,
    dailyLimitForUser,
  } = useSystem();
  const t = getDict(locale);

  const [tab, setTab] = useState<"users" | "payments" | "settings">("users");
  const [freeLimit, setFreeLimit] = useState(settings.freeDailyLimit);
  const [proLimit, setProLimit] = useState(settings.proDailyLimit);
  const [proPrice, setProPrice] = useState(settings.proPriceSar);
  const [pdfOnly, setPdfOnly] = useState(settings.pdfProOnly);
  const [allowReg, setAllowReg] = useState(settings.allowRegistration);
  const [saved, setSaved] = useState(false);

  const proCount = users.filter((u) => u.plan === "pro").length;
  const aiOpsToday = users.reduce((s, u) => s + u.aiUsedToday, 0);
  const totalRevenue = payments
    .filter((p) => p.status === "paid")
    .reduce((s, p) => s + p.amountSar, 0);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      freeDailyLimit: Math.max(1, Number(freeLimit) || 5),
      proDailyLimit: Math.max(10, Number(proLimit) || 100),
      proPriceSar: Math.max(1, Number(proPrice) || 29),
      pdfProOnly: pdfOnly,
      allowRegistration: allowReg,
    });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2600);
  };

  return (
    <main className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl brand-gradient text-white">
          <Shield className="h-5 w-5" />
        </div>
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--fg-primary)]">
            {t.admin.title}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[var(--fg-secondary)]">
            {t.admin.subtitle}
          </p>
        </div>
      </div>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="card-surface rounded-2xl p-5">
          <div className="text-[11px] font-medium text-[var(--fg-muted)]">{t.admin.kpiUsers}</div>
          <div className="mt-1.5 font-display text-2xl font-bold text-[var(--fg-primary)] tabular-nums">
            {users.length}
          </div>
        </div>
        <div className="card-surface rounded-2xl p-5">
          <div className="text-[11px] font-medium text-[var(--fg-muted)]">{t.admin.kpiPro}</div>
          <div className="mt-1.5 font-display text-2xl font-bold text-[var(--accent-primary)] tabular-nums">
            {proCount}
          </div>
        </div>
        <div className="card-surface rounded-2xl p-5">
          <div className="text-[11px] font-medium text-[var(--fg-muted)]">{t.admin.kpiAiOps}</div>
          <div className="mt-1.5 font-display text-2xl font-bold text-[var(--fg-primary)] tabular-nums">
            {aiOpsToday}
          </div>
        </div>
        <div className="card-surface rounded-2xl p-5">
          <div className="text-[11px] font-medium text-[var(--fg-muted)]">{t.admin.kpiRevenue}</div>
          <div className="mt-1.5 font-display text-2xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
            {totalRevenue} {locale === "ar" ? "ر.س" : "SAR"}
          </div>
        </div>
      </section>

      <div className="flex gap-1.5 overflow-x-auto pb-1 overscroll-contain">
        {[
          { id: "users" as const, label: t.admin.tabs.users, Icon: Users },
          { id: "payments" as const, label: t.admin.tabs.payments, Icon: CreditCard },
          { id: "settings" as const, label: t.admin.tabs.settings, Icon: Settings },
        ].map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`inline-flex shrink-0 min-h-[40px] items-center gap-1.5 rounded-xl px-4 text-xs font-semibold ${
              tab === id
                ? "brand-gradient text-white"
                : "subtle-surface text-[var(--fg-secondary)]"
            }`}
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {tab === "users" && (
        <section className="card-surface overflow-hidden rounded-3xl">
          <div className="overflow-x-auto overscroll-contain">
            <table className="w-full min-w-[680px] text-start text-xs">
              <thead className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--fg-muted)]">
                <tr>
                  <th className="px-4 py-3 text-start font-semibold">{locale === "ar" ? "المستخدم" : "User"}</th>
                  <th className="px-4 py-3 text-start font-semibold">{locale === "ar" ? "الدور" : "Role"}</th>
                  <th className="px-4 py-3 text-start font-semibold">{locale === "ar" ? "الباقة" : "Plan"}</th>
                  <th className="px-4 py-3 text-start font-semibold">{locale === "ar" ? "الاستخدام اليومي" : "Daily Quota"}</th>
                  <th className="px-4 py-3 text-start font-semibold">{locale === "ar" ? "الحالة" : "Status"}</th>
                  <th className="px-4 py-3 text-end font-semibold">{locale === "ar" ? "إجراءات" : "Actions"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-[var(--bg-subtle)]/50">
                    <td className="px-4 py-3">
                      <div className="font-semibold text-[var(--fg-primary)]">{u.name}</div>
                      <div className="text-[11px] text-[var(--fg-muted)]" dir="ltr">
                        {u.email}
                      </div>
                    </td>
                    <td className="px-4 py-3 font-medium text-[var(--fg-secondary)]">
                      {t.roles[u.role]}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          u.plan === "pro"
                            ? "bg-amber-500/15 text-amber-600 dark:text-amber-300"
                            : "subtle-surface text-[var(--fg-secondary)]"
                        }`}
                      >
                        {t.roles[u.plan]}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono tabular-nums text-[var(--fg-primary)]">
                      {u.aiUsedToday}/{dailyLimitForUser(u)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          u.status === "active"
                            ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                            : "bg-rose-500/15 text-rose-600 dark:text-rose-400"
                        }`}
                      >
                        {u.status === "active" ? (locale === "ar" ? "نشط" : "Active") : (locale === "ar" ? "موقوف" : "Suspended")}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => adminTogglePlan(u.id)}
                          className="rounded-lg subtle-surface px-2.5 py-1.5 text-[10px] font-semibold text-[var(--fg-primary)]"
                        >
                          {t.admin.togglePlan}
                        </button>
                        <button
                          type="button"
                          onClick={() => adminResetQuota(u.id)}
                          className="inline-flex items-center gap-1 rounded-lg subtle-surface px-2.5 py-1.5 text-[10px] font-semibold text-[var(--accent-primary)]"
                        >
                          <RotateCcw className="h-3 w-3" />
                          {t.admin.resetQuota}
                        </button>
                        <button
                          type="button"
                          onClick={() => adminToggleStatus(u.id)}
                          className="rounded-lg subtle-surface px-2.5 py-1.5 text-[10px] font-semibold text-[var(--fg-secondary)]"
                        >
                          {t.admin.toggleStatus}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {tab === "payments" && (
        <section className="card-surface overflow-hidden rounded-3xl">
          <div className="overflow-x-auto overscroll-contain">
            <table className="w-full min-w-[540px] text-start text-xs">
              <thead className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--fg-muted)]">
                <tr>
                  <th className="px-4 py-3 text-start font-semibold">ID</th>
                  <th className="px-4 py-3 text-start font-semibold">{locale === "ar" ? "المشترك" : "Subscriber"}</th>
                  <th className="px-4 py-3 text-start font-semibold">{locale === "ar" ? "الطريقة" : "Method"}</th>
                  <th className="px-4 py-3 text-start font-semibold">{locale === "ar" ? "المبلغ" : "Amount"}</th>
                  <th className="px-4 py-3 text-start font-semibold">{locale === "ar" ? "التاريخ" : "Date"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {payments.map((p) => (
                  <tr key={p.id}>
                    <td className="px-4 py-3 font-mono font-semibold text-[var(--fg-primary)]">{p.id}</td>
                    <td className="px-4 py-3 text-[var(--fg-primary)]">{p.userName}</td>
                    <td className="px-4 py-3 text-[var(--fg-secondary)]">{p.method}</td>
                    <td className="px-4 py-3 font-mono font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                      {p.amountSar} {locale === "ar" ? "ر.س" : "SAR"}
                    </td>
                    <td className="px-4 py-3 font-mono text-[var(--fg-muted)]">{p.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {tab === "settings" && (
        <section className="card-surface max-w-2xl rounded-3xl p-6 sm:p-8">
          <form onSubmit={handleSaveSettings} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
                  {t.admin.freeLimitLabel}
                </label>
                <input
                  type="number"
                  min={1}
                  value={freeLimit}
                  onChange={(e) => setFreeLimit(Number(e.target.value))}
                  className="h-11 w-full rounded-xl subtle-surface px-3 text-sm font-mono text-[var(--fg-primary)] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
                  {t.admin.proLimitLabel}
                </label>
                <input
                  type="number"
                  min={10}
                  value={proLimit}
                  onChange={(e) => setProLimit(Number(e.target.value))}
                  className="h-11 w-full rounded-xl subtle-surface px-3 text-sm font-mono text-[var(--fg-primary)] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
                  {t.admin.proPriceLabel}
                </label>
                <input
                  type="number"
                  min={1}
                  value={proPrice}
                  onChange={(e) => setProPrice(Number(e.target.value))}
                  className="h-11 w-full rounded-xl subtle-surface px-3 text-sm font-mono text-[var(--fg-primary)] focus:outline-none"
                />
              </div>
            </div>

            <label className="flex items-center justify-between rounded-xl subtle-surface px-4 py-3 text-xs font-semibold text-[var(--fg-primary)] cursor-pointer">
              <span>{t.admin.pdfGateLabel}</span>
              <input
                type="checkbox"
                checked={pdfOnly}
                onChange={(e) => setPdfOnly(e.target.checked)}
                className="h-4 w-4 accent-teal-600"
              />
            </label>

            <label className="flex items-center justify-between rounded-xl subtle-surface px-4 py-3 text-xs font-semibold text-[var(--fg-primary)] cursor-pointer">
              <span>{t.admin.allowRegLabel}</span>
              <input
                type="checkbox"
                checked={allowReg}
                onChange={(e) => setAllowReg(e.target.checked)}
                className="h-4 w-4 accent-teal-600"
              />
            </label>

            {saved && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                <span>{t.admin.savedToast}</span>
              </div>
            )}

            <button
              type="submit"
              className="h-11 rounded-xl brand-gradient px-6 text-sm font-semibold text-white"
            >
              {t.admin.saveSettings}
            </button>
          </form>
        </section>
      )}
    </main>
  );
}
