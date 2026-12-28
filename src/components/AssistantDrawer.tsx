"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, Sparkles, X, Zap } from "lucide-react";
import { useSystem } from "@/context/SystemContext";
import { getDict } from "@/lib/i18n";
import { detectGenderFromName, isSaraName, pickGender } from "@/lib/gender";
import type { LectureItem } from "@/lib/types";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export function AssistantDrawer({
  open,
  onClose,
  lecture,
}: {
  open: boolean;
  onClose: () => void;
  lecture: LectureItem;
}) {
  const { locale, dir, currentUser, adminAuthed, consumeAiQuota, dailyLimitForUser, navigate } = useSystem();
  const isUnlimited = adminAuthed || currentUser?.role === "admin";
  const t = getDict(locale);

  const [mounted, setMounted] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    const gender = detectGenderFromName(currentUser?.name ?? "");
    const isSara = isSaraName(currentUser?.name ?? "");
    const firstName = currentUser?.name?.split(" ")[0] ?? "";
    const greetingAr = isSara
      ? `يا هلا ومرحبا يا سارة! 👑✨ نوّرتي محاضرة «${lecture.title.ar}» — ما شاء الله عليكِ ذوق وذكاء، اسأليني أي شي وتبشرين بالزبدة!`
      : firstName
        ? pickGender(
            gender,
            `هلا والله يا ${firstName}! أنا يوفو، حاضر لك بمحاضرة «${lecture.title.ar}» — اسألني أي شي وبجاوبك من نفس المحاضرة!`,
            `هلا والله يا ${firstName}! أنا يوفو، حاضرة لكِ بمحاضرة «${lecture.title.ar}» — اسأليني أي شي وبجاوبك من نفس المحاضرة!`
          )
        : `هلا والله! أنا يوفو، مساعدك لمحاضرة «${lecture.title.ar}» — اسألني أي شي وبجاوبك من نفس المحتوى!`;

    setMessages([
      {
        id: `init-${lecture.id}-${locale}`,
        role: "assistant",
        content:
          locale === "ar"
            ? greetingAr
            : `Welcome! I'm Youfo for "${lecture.title.en}". Ask me anything strictly grounded in this lecture.`,
      },
    ]);
  }, [lecture.id, lecture.title.ar, lecture.title.en, locale, currentUser?.name]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, loading]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    if (!consumeAiQuota()) {
      setMessages((prev) => [
        ...prev,
        { id: `u-${Date.now()}`, role: "user", content: trimmed },
        { id: `q-${Date.now()}`, role: "assistant", content: t.workspace.assistantQuotaError },
      ]);
      setInput("");
      return;
    }

    const nextMsgs: Message[] = [...messages, { id: `u-${Date.now()}`, role: "user", content: trimmed }];
    setMessages(nextMsgs);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/youfo/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: nextMsgs.slice(-6).map((m) => ({ role: m.role, content: m.content })),
          lectureTitle: lecture.title[locale],
          lectureSummary: lecture.summaryPoints.map((p) => p[locale]).join(" | "),
          styleLabel: currentUser?.assessment?.preference ?? "structured",
          studentName: currentUser?.name ?? "",
          studentGender: detectGenderFromName(currentUser?.name ?? ""),
          locale,
        }),
      });
      const data = (await res.json()) as { online?: boolean; reply?: string | null };
      if (data.online && data.reply) {
        setMessages((prev) => [
          ...prev,
          { id: `a-${Date.now()}`, role: "assistant", content: data.reply! },
        ]);
        setLoading(false);
        return;
      }
    } catch {}

    const fallback =
      locale === "ar"
        ? `بناءً على محتوى محاضرة «${lecture.title.ar}»:\n\n${lecture.summaryParagraph.ar}\n\n• ${lecture.summaryPoints.map((p) => p[locale]).join("\n• ")}`
        : `Based strictly on "${lecture.title.en}":\n\n${lecture.summaryParagraph.en}\n\n• ${lecture.summaryPoints.map((p) => p[locale]).join("\n• ")}`;

    setMessages((prev) => [
      ...prev,
      { id: `a-${Date.now()}`, role: "assistant", content: fallback },
    ]);
    setLoading(false);
  };

  if (!mounted) return null;

  const limit = dailyLimitForUser(currentUser);
  const remaining = Math.max(0, limit - (currentUser?.aiUsedToday ?? 0));

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="no-print fixed inset-0 z-[100] bg-slate-950/45 backdrop-blur-md"
          />
          <motion.aside
            initial={{ x: dir === "rtl" ? "-100%" : "100%", opacity: 0.6 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: dir === "rtl" ? "-100%" : "100%", opacity: 0.6 }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className={`no-print fixed top-0 bottom-0 z-[101] flex h-[100dvh] w-full max-w-md flex-col overflow-hidden bg-white/70 dark:bg-[#07101f]/68 backdrop-blur-2xl shadow-[0_24px_80px_rgba(15,118,110,0.28)] ${
              dir === "rtl"
                ? "left-0 border-r border-white/35 dark:border-teal-400/20"
                : "right-0 border-l border-white/35 dark:border-teal-400/20"
            }`}
            role="dialog"
            aria-modal="true"
          >
            {/* Ambient Neon Glass Glows */}
            <div aria-hidden className="pointer-events-none absolute -top-20 -end-16 h-60 w-60 rounded-full bg-teal-400/25 blur-3xl" />
            <div aria-hidden className="pointer-events-none absolute bottom-10 -start-16 h-56 w-56 rounded-full bg-blue-500/25 blur-3xl" />

            <div className="relative flex items-center justify-between gap-3 border-b border-slate-900/10 dark:border-white/12 bg-white/40 dark:bg-white/[0.04] px-4 pt-[max(0.875rem,env(safe-area-inset-top))] pb-3.5 shrink-0 backdrop-blur-xl">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl brand-gradient text-white shadow-[0_0_20px_rgba(20,184,166,0.45)]">
                  <Bot className="h-5 w-5" />
                  <span className="absolute -bottom-0.5 -end-0.5 h-3 w-3 rounded-full border-2 border-white dark:border-slate-900 bg-emerald-400" />
                </div>
                <div className="min-w-0">
                  <div className="truncate font-display text-sm font-bold text-[var(--fg-primary)]">
                    {t.workspace.assistantTitle}
                  </div>
                  <div className="truncate text-[11px] text-[var(--fg-muted)]">
                    {t.workspace.assistantGrounded}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-900/10 dark:border-white/15 bg-white/55 dark:bg-white/10 text-[var(--fg-muted)] backdrop-blur-md hover:text-[var(--fg-primary)] hover:bg-white/80 dark:hover:bg-white/20 transition-colors"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex items-center justify-between border-b border-slate-900/8 dark:border-white/10 bg-white/30 dark:bg-white/[0.03] px-4 py-2 text-[11px] backdrop-blur-lg">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--fg-secondary)] tabular-nums">
                <Zap className="h-3.5 w-3.5 text-teal-500" />
                {t.nav.quotaLabel}: {isUnlimited ? "∞" : `${remaining}/${limit}`}
              </span>
              {!isUnlimited && remaining === 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate("pricing");
                  }}
                  className="font-bold text-[var(--accent-primary)] underline"
                >
                  {t.dashboard.upgradeNow}
                </button>
              )}
            </div>

            <div
              ref={scrollRef}
              className="relative flex-1 overflow-y-auto overscroll-contain ps-4 pe-3 py-4 space-y-3 scroll-smooth"
              style={{ scrollbarGutter: "stable" }}
            >
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.22 }}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[88%] whitespace-pre-line rounded-2xl px-4 py-3 text-xs sm:text-[13px] leading-relaxed backdrop-blur-xl ${
                      m.role === "user"
                        ? "brand-gradient text-white shadow-[0_8px_24px_rgba(20,184,166,0.28)] border border-white/20"
                        : "border border-slate-900/10 dark:border-white/14 bg-white/65 dark:bg-white/[0.07] text-[var(--fg-primary)] shadow-[0_4px_20px_rgba(2,6,23,0.08)]"
                    }`}
                  >
                    {m.content}
                  </div>
                </motion.div>
              ))}
              {loading && (
                <div className="inline-flex items-center gap-2 rounded-2xl border border-teal-500/25 bg-white/60 dark:bg-white/[0.07] px-4 py-2.5 text-xs text-[var(--fg-secondary)] backdrop-blur-xl shadow-sm">
                  <Sparkles className="h-3.5 w-3.5 animate-pulse text-teal-400" />
                  <span>{locale === "ar" ? "يوفو يحلل ويكتب لك الرد..." : "Youfo is thinking..."}</span>
                </div>
              )}
            </div>

            <div className="relative border-t border-slate-900/8 dark:border-white/10 bg-white/30 dark:bg-white/[0.03] px-4 pt-2.5 pb-1 shrink-0 backdrop-blur-xl">
              <div className="flex gap-1.5 overflow-x-auto pb-1 overscroll-contain">
                {(locale === "ar"
                  ? ["لخصها بـ 3 نقاط", "بسطها كأني مبتدئ", "عطني مثال من الواقع", "اسألني سؤال فخ"]
                  : ["3-bullet summary", "Explain simply", "Real-world example", "Quiz trap"]
                ).map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => sendMessage(chip)}
                    className="shrink-0 rounded-full border border-slate-900/10 dark:border-white/15 bg-white/60 dark:bg-white/[0.08] px-3 py-1.5 text-[11px] font-semibold text-[var(--fg-primary)] backdrop-blur-md hover:border-teal-400/50 hover:bg-teal-500/15 transition-colors"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="relative flex items-center gap-2 border-t border-slate-900/10 dark:border-white/12 bg-white/45 dark:bg-white/[0.05] p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shrink-0 backdrop-blur-2xl"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.workspace.assistantPlaceholder}
                className="h-11 flex-1 rounded-2xl border border-slate-900/10 dark:border-white/15 bg-white/70 dark:bg-white/[0.08] px-4 text-xs sm:text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] backdrop-blur-md focus:border-teal-400/60 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl brand-gradient text-white shadow-[0_0_20px_rgba(20,184,166,0.4)] hover:opacity-95 disabled:opacity-45 transition-opacity"
                aria-label={t.workspace.assistantSend}
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.aside>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}
