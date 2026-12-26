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
  const { locale, dir, currentUser, consumeAiQuota, dailyLimitForUser, navigate } = useSystem();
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
            className="no-print fixed inset-0 z-[100] bg-slate-950/50 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: dir === "rtl" ? "-100%" : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: dir === "rtl" ? "-100%" : "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className={`no-print fixed top-0 bottom-0 z-[101] flex h-[100dvh] w-full max-w-md flex-col card-surface shadow-2xl ${
              dir === "rtl" ? "left-0" : "right-0"
            }`}
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] px-4 pt-[max(0.875rem,env(safe-area-inset-top))] pb-3.5 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl brand-gradient text-white">
                  <Bot className="h-5 w-5" />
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
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl subtle-surface text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-2 text-[11px]">
              <span className="inline-flex items-center gap-1 font-semibold text-[var(--fg-secondary)] tabular-nums">
                <Zap className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                {t.nav.quotaLabel}: {remaining}/{limit}
              </span>
              {remaining === 0 && (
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
              className="flex-1 overflow-y-auto overscroll-contain ps-4 pe-3 py-4 space-y-3 scroll-smooth"
              style={{ scrollbarGutter: "stable" }}
            >
              {messages.map((m) => (
                <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                      m.role === "user"
                        ? "brand-gradient text-white"
                        : "subtle-surface text-[var(--fg-primary)]"
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="inline-flex items-center gap-2 rounded-2xl subtle-surface px-3.5 py-2 text-xs text-[var(--fg-muted)]">
                  <Sparkles className="h-3.5 w-3.5 animate-pulse text-[var(--accent-primary)]" />
                  <span>{locale === "ar" ? "جاري تحليل محتوى المحاضرة..." : "Analyzing lecture content..."}</span>
                </div>
              )}
            </div>

            <div className="border-t border-[var(--border-hairline)] px-4 pt-2.5 pb-1 shrink-0">
              <div className="flex gap-1.5 overflow-x-auto pb-1 overscroll-contain">
                {(locale === "ar"
                  ? ["لخصها بـ 3 نقاط", "بسطها كأني مبتدئ", "عطني مثال من الواقع", "اسألني سؤال فخ"]
                  : ["3-bullet summary", "Explain simply", "Real-world example", "Quiz trap"]
                ).map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => sendMessage(chip)}
                    className="shrink-0 rounded-full subtle-surface px-3 py-1.5 text-[11px] font-semibold text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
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
              className="flex items-center gap-2 border-t border-[var(--border-hairline)] p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shrink-0"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.workspace.assistantPlaceholder}
                className="h-10 flex-1 rounded-xl subtle-surface px-3 text-xs sm:text-sm text-[var(--fg-primary)] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl brand-gradient text-white disabled:opacity-45"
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
