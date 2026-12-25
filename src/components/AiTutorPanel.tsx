"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Send, Sparkles, X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getCopy } from "@/lib/copy";
import { LEARNING_STYLES } from "@/lib/data";
import { SPRING_LAYOUT } from "@/lib/motion";
import type { ChatMessage, Lecture } from "@/lib/types";

interface AiTutorPanelProps {
  open: boolean;
  onClose: () => void;
  lecture: Lecture;
}

function buildAdaptiveReply(
  prompt: string,
  lecture: Lecture,
  locale: "en" | "ar",
  styleId: "visual" | "applied" | "story" | "structured"
): string {
  const lower = prompt.toLowerCase();
  const takeaways = lecture.keyTakeaways.map((k) => k[locale]);
  const firstNote = lecture.notes[0];
  const firstScenario = lecture.scenarios[0];
  const firstQuiz = lecture.quiz[0];

  if (locale === "ar") {
    const styleLabel = LEARNING_STYLES[styleId].shortLabel.ar;
    if (lower.includes("لخص") || lower.includes("3 نقاط") || lower.includes("زبدة")) {
      return `أبشر، هذي زبدة «${lecture.title.ar}» على أسلوبك (${styleLabel}):\n\n• ${takeaways[0] ?? ""}\n• ${takeaways[1] ?? ""}${takeaways[2] ? `\n• ${takeaways[2]}` : ""}\n\nإذا تبي أفصل لك وحدة منها قولي رقمها بس!`;
    }
    if (lower.includes("مبتدئ") || lower.includes("ببساطة") || lower.includes("بسط")) {
      return `تخيل الموضوع كذا بكل بساطة:\n\n${firstNote ? firstNote.body.ar : takeaways[0]}\n\n💡 الخلاصة السريعة: ${takeaways[0]}`;
    }
    if (lower.includes("مثال") || lower.includes("واقع") || lower.includes("حياة")) {
      if (firstScenario) {
        return `شف هالمثال من الواقع عشان تثبت صح:\n\n📌 ${firstScenario.title.ar}\n${firstScenario.context.ar}\n\nالمشكلة: ${firstScenario.challenge.ar}\nالحل الصح: ${firstScenario.solution.ar}`;
      }
      return `تطبيق مباشر على «${lecture.title.ar}»: ${takeaways[0]}`;
    }
    if (lower.includes("فخ") || lower.includes("اختبار") || lower.includes("سؤال")) {
      if (firstQuiz) {
        return `🎯 هذا سؤال فخ دايم يجي:\n\n${firstQuiz.question.ar}\n\nالإجابة الصح: ${firstQuiz.options[firstQuiz.correctIndex].ar}\nليش؟ ${firstQuiz.explanation.ar}`;
      }
      return `انتبه لهالنقطة بالاختبار: ${takeaways[0]}`;
    }
    return `سؤال ممتاز على «${lecture.title.ar}»! بحكم إن أسلوبك (${styleLabel}):\n\n${firstNote?.callout?.text.ar ?? takeaways[0]}\n\nتحب أختبرك بسؤال سريع عليها ولا أعطيك مثال ثاني من الواقع؟`;
  }

  // English replies
  const styleLabel = LEARNING_STYLES[styleId].shortLabel.en;
  if (lower.includes("3") || lower.includes("summar")) {
    return `Here is the 3-point breakdown of "${lecture.title.en}" tuned for ${styleLabel}:\n\n• ${takeaways[0] ?? ""}\n• ${takeaways[1] ?? ""}${takeaways[2] ? `\n• ${takeaways[2]}` : ""}\n\nWant me to zoom into any of those?`;
  }
  if (lower.includes("beginner") || lower.includes("simple") || lower.includes("eli5")) {
    return `Let's make it super simple:\n\n${firstNote ? firstNote.body.en : takeaways[0]}\n\nCore takeaway: ${takeaways[0]}`;
  }
  if (lower.includes("analog") || lower.includes("real") || lower.includes("example")) {
    if (firstScenario) {
      return `Real-world case to lock it in:\n\n• ${firstScenario.title.en}\n${firstScenario.context.en}\n\nChallenge: ${firstScenario.challenge.en}\nSolution: ${firstScenario.solution.en}`;
    }
    return `Applied intuition for "${lecture.title.en}": ${takeaways[0]}`;
  }
  if (lower.includes("trap") || lower.includes("exam") || lower.includes("quiz")) {
    if (firstQuiz) {
      return `Classic exam trap from this lecture:\n\n${firstQuiz.question.en}\n\nCorrect answer: ${firstQuiz.options[firstQuiz.correctIndex].en}\nWhy: ${firstQuiz.explanation.en}`;
    }
    return `Watch this detail closely: ${takeaways[0]}`;
  }
  return `Great question about "${lecture.title.en}"! Since you learn best via ${styleLabel}:\n\n${firstNote?.callout?.text.en ?? takeaways[0]}\n\nWant a quick practice question or a real-world analogy next?`;
}

export function AiTutorPanel({ open, onClose, lecture }: AiTutorPanelProps) {
  const { locale, dir, studentName, studentGender, dna } = useApp();
  const t = getCopy(locale);
  const styleId = dna?.dominant ?? "visual";
  const styleMeta = LEARNING_STYLES[styleId];

  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [mounted, setMounted] = useState(false);
  const [liveStatus, setLiveStatus] = useState<{
    checked: boolean;
    online: boolean;
    model: string | null;
  }>({ checked: false, online: false, model: null });
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock background page scroll while drawer is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    let active = true;
    fetch("/api/youfo/status")
      .then((r) => r.json())
      .then((d: { online?: boolean; activeModel?: string | null }) => {
        if (!active) return;
        setLiveStatus({
          checked: true,
          online: Boolean(d.online),
          model: d.activeModel ?? null,
        });
      })
      .catch(() => {
        if (!active) return;
        setLiveStatus({ checked: true, online: false, model: null });
      });
    return () => {
      active = false;
    };
  }, [open]);

  useEffect(() => {
    setMessages([
      {
        id: `welcome-${lecture.id}-${locale}`,
        role: "assistant",
        content: t.workspace.tutor.welcome,
        timestamp: "",
      },
    ]);
  }, [lecture.id, locale, t.workspace.tutor.welcome]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, thinking]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const sendPrompt = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || thinking) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
      timestamp: "",
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setThinking(true);

    try {
      const res = await fetch("/api/youfo/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: nextHistory.slice(-6).map((m) => ({
            role: m.role,
            content: m.content,
          })),
          lectureTitle: lecture.title[locale],
          lectureSummary: lecture.keyTakeaways.map((k) => k[locale]).join(" | "),
          styleLabel: styleMeta.label[locale],
          studentName,
          studentGender,
          locale,
        }),
      });
      const data = (await res.json()) as {
        online?: boolean;
        reply?: string | null;
        model?: string | null;
      };

      if (data.online && data.reply) {
        setLiveStatus({ checked: true, online: true, model: data.model ?? null });
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            content: data.reply!,
            timestamp: "",
          },
        ]);
        setThinking(false);
        return;
      }
    } catch {
      // Fall through to built-in smart reply
    }

    const fallbackText = buildAdaptiveReply(trimmed, lecture, locale, styleId);
    setLiveStatus((prev) => ({ ...prev, checked: true, online: false }));
    setMessages((prev) => [
      ...prev,
      {
        id: `a-${Date.now()}`,
        role: "assistant",
        content: fallbackText,
        timestamp: "",
      },
    ]);
    setThinking(false);
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="no-print fixed inset-0 z-[100] bg-black/55 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: dir === "rtl" ? "-100%" : "100%", opacity: 0.9 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: dir === "rtl" ? "-100%" : "100%", opacity: 0.9 }}
            transition={SPRING_LAYOUT}
            className={`no-print fixed top-0 bottom-0 z-[101] flex h-[100dvh] w-full max-w-md flex-col border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl ${
              dir === "rtl" ? "left-0 border-r" : "right-0 border-l"
            }`}
            role="dialog"
            aria-modal="true"
            aria-label={t.workspace.tutor.title}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] px-4 pt-[max(0.875rem,env(safe-area-inset-top))] pb-3.5 sm:px-5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-indigo-500/50 bg-[#0d0d14] shadow-[0_0_20px_rgba(99,102,241,0.35)]">
                  <img
                    src="/images/mascots/sara-tutor.jpg"
                    alt="Sara"
                    className="h-full w-full object-cover"
                    draggable={false}
                  />
                  <span className="absolute bottom-0.5 end-0.5 h-2.5 w-2.5 rounded-full border border-[#0d0d14] bg-emerald-400" />
                </div>
                <div className="min-w-0">
                  <div className="truncate font-display text-sm font-bold text-[var(--fg-primary)]">
                    {t.workspace.tutor.title}
                  </div>
                  <div className="truncate text-[11px] text-[var(--fg-muted)] flex items-center gap-1.5">
                    <span
                      className={`inline-block h-1.5 w-1.5 rounded-full ${
                        liveStatus.online ? "bg-emerald-400" : "bg-amber-400"
                      }`}
                    />
                    <span className="truncate">
                      {liveStatus.online
                        ? locale === "ar"
                          ? `متصل لايف • ${liveStatus.model?.split("/").pop()?.slice(0, 18) ?? "LM Studio"}`
                          : `Live • ${liveStatus.model?.split("/").pop()?.slice(0, 18) ?? "LM Studio"}`
                        : locale === "ar"
                          ? "الوضع السريع (شغّل LM Studio للرد الحي)"
                          : "Fast mode (Start LM Studio for live chat)"}
                    </span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)]"
                aria-label={t.workspace.tutor.close}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                      msg.role === "user"
                        ? "accent-gradient text-white rounded-ee-md"
                        : "border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--fg-primary)] rounded-es-md"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {thinking && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2.5 justify-start"
                >
                  <motion.div
                    animate={{ y: [0, -4, 0], scale: [1, 1.06, 1] }}
                    transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
                    className="h-9 w-9 shrink-0 overflow-hidden rounded-xl border border-indigo-500/60 bg-[#0d0d14] shadow-[0_0_16px_rgba(99,102,241,0.4)]"
                  >
                    <img
                      src="/images/mascots/sara-tutor.jpg"
                      alt="Youfo"
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                  <div className="inline-flex items-center gap-1.5 rounded-2xl border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-2 text-xs font-medium text-indigo-500 dark:text-indigo-300">
                    <Sparkles className="h-3.5 w-3.5 animate-spin" />
                    <span>
                      {locale === "ar"
                        ? "لحظة، يوفو يطبخ لك الزبدة..."
                        : "Hold on, Youfo is cooking it up..."}
                    </span>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Quick Prompt Chips */}
            <div className="border-t border-[var(--border-hairline)] px-4 pt-3 pb-2">
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {t.workspace.tutor.quickChips.map((chip, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => sendPrompt(chip)}
                    className="shrink-0 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1.5 text-[11px] font-medium text-[var(--fg-secondary)] hover:border-indigo-500/50 hover:text-[var(--fg-primary)]"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendPrompt(input);
              }}
              className="flex items-center gap-2 border-t border-[var(--border-hairline)] p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.workspace.tutor.placeholder}
                className="h-10 flex-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 text-xs sm:text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:border-indigo-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || thinking}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl accent-gradient text-white disabled:opacity-45"
                aria-label={t.workspace.tutor.send}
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
