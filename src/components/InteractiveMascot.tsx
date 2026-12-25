"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { SPRING_SNAPPY } from "@/lib/motion";

export type MascotId = "noor" | "sara" | "fahad";

const MASCOT_META: Record<
  MascotId,
  {
    src: string;
    name: { ar: string; en: string };
    role: { ar: string; en: string };
    accent: string;
    lines: { ar: string[]; en: string[] };
  }
> = {
  noor: {
    src: "/images/mascots/noor-hero.jpg",
    name: { ar: "نور", en: "Noor" },
    role: { ar: "رفيقك الذكي", en: "Smart Guide" },
    accent: "#6366F1",
    lines: {
      ar: [
        "هلا والله! جاهز يوفو يضبّط محاضرتك؟",
        "ارفع أي ملف ويوفو يطلع لك الزبدة ✨",
        "ترا الفهم الصح أسهل مما تتخيل!",
        "كل خطوة صغيرة تقرّبك للفل مارك!",
      ],
      en: [
        "Hey! Ready for Youfo to reshape your lecture?",
        "Drop any file and let Youfo do the magic ✨",
        "Smart studying beats long cramming.",
        "Every small win stacks up fast!",
      ],
    },
  },
  sara: {
    src: "/images/mascots/sara-tutor.jpg",
    name: { ar: "سارة", en: "Sara" },
    role: { ar: "مساعدة يوفو", en: "Youfo Tutor" },
    accent: "#8B5CF6",
    lines: {
      ar: [
        "أي فقرة مو واضحة؟ اضغط اسأل يوفو!",
        "أبسط لك أصعب فكرة بـ 3 نقاط بس",
        "جرب تربط الفكرة بمثال من حياتك اليومية!",
        "سؤالك ذكي دايم، لا تتردد تسأل",
      ],
      en: [
        "Stuck on a concept? Tap Ask Youfo!",
        "I can shrink any tough topic into 3 lines.",
        "Link new ideas to everyday analogies!",
        "No silly questions here—ask away.",
      ],
    },
  },
  fahad: {
    src: "/images/mascots/fahad-coach.jpg",
    name: { ar: "فهد", en: "Fahad" },
    role: { ar: "مدرب الحماس", en: "Streak Coach" },
    accent: "#F59E0B",
    lines: {
      ar: [
        "كفو عليك! حافظ على سلسلتك 🔥",
        "باقي لك بطاقتين وتقفل جلسة اليوم!",
        "اختبر نفسك قبل النوم وبتثبت صح",
        "همتك عالية يا بطل، كمّل كذا!",
      ],
      en: [
        "Nice momentum! Protect that streak 🔥",
        "Two more cards to crush today's goal!",
        "Quick quiz before sleep locks memory in.",
        "Keep rolling—you've got this!",
      ],
    },
  },
};

const SPARK_ANGLES = [0, 60, 120, 180, 240, 300];

interface InteractiveMascotProps {
  id: MascotId;
  size?: "sm" | "md" | "lg";
  initialQuote?: string;
  showBubble?: boolean;
  showLabel?: boolean;
  className?: string;
}

export function InteractiveMascot({
  id,
  size = "md",
  initialQuote,
  showBubble = true,
  showLabel = false,
  className = "",
}: InteractiveMascotProps) {
  const { locale } = useApp();
  const meta = MASCOT_META[id];
  const lines = meta.lines[locale];

  const [quoteIdx, setQuoteIdx] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const [bubbleVisible, setBubbleVisible] = useState(showBubble);

  const dims =
    size === "sm"
      ? "h-12 w-12 sm:h-14 sm:w-14 rounded-2xl"
      : size === "lg"
        ? "h-24 w-24 sm:h-40 sm:w-40 rounded-[24px] sm:rounded-[30px]"
        : "h-18 w-18 sm:h-28 sm:w-28 rounded-2xl sm:rounded-3xl";

  const handleTap = () => {
    setQuoteIdx((prev) => (prev + 1) % lines.length);
    setBurstKey((k) => k + 1);
    setBubbleVisible(true);
  };

  const activeText = burstKey === 0 && initialQuote ? initialQuote : lines[quoteIdx];

  return (
    <div className={`relative inline-flex flex-col items-center gap-2 ${className}`}>
      {/* Speech Bubble */}
      <AnimatePresence mode="wait">
        {bubbleVisible && (
          <motion.div
            key={`${id}-${quoteIdx}-${locale}`}
            initial={{ opacity: 0, y: 6, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.94 }}
            transition={SPRING_SNAPPY}
            className="relative max-w-[160px] sm:max-w-[220px] rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 sm:px-3 py-1.5 sm:py-2 text-center text-[10px] sm:text-xs font-medium leading-snug text-[var(--fg-primary)] shadow-lg"
          >
            <span>{activeText}</span>
            <span
              className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-e border-[var(--border-strong)] bg-[var(--bg-surface)]"
              aria-hidden="true"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mascot Frame with floating idle & click pop */}
      <div className="relative">
        {/* Sparkle burst on click */}
        <AnimatePresence>
          {burstKey > 0 && (
            <div
              key={burstKey}
              className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
              aria-hidden="true"
            >
              {SPARK_ANGLES.map((deg, idx) => {
                const rad = (deg * Math.PI) / 180;
                const dist = size === "lg" ? 76 : size === "md" ? 56 : 38;
                return (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 1, x: 0, y: 0, scale: 0.6 }}
                    animate={{
                      opacity: 0,
                      x: Math.cos(rad) * dist,
                      y: Math.sin(rad) * dist,
                      scale: 1.2,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: "easeOut" }}
                    className="absolute text-amber-400"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                  </motion.span>
                );
              })}
            </div>
          )}
        </AnimatePresence>

        {/* Soft ambient halo */}
        <div
          className="pointer-events-none absolute -inset-2 rounded-[34px] blur-2xl opacity-35"
          style={{ backgroundColor: meta.accent }}
          aria-hidden="true"
        />

        <motion.button
          type="button"
          onClick={handleTap}
          animate={{ y: [0, -6, 0] }}
          transition={{
            y: {
              duration: 3.4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: id === "sara" ? 0.5 : id === "fahad" ? 1 : 0,
            },
          }}
          whileHover={{ scale: 1.06, rotate: id === "sara" ? -2.5 : 2.5 }}
          whileTap={{ scale: 0.92 }}
          className={`relative z-10 overflow-hidden border-2 bg-[#0d0d14] shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${dims}`}
          style={{ borderColor: `${meta.accent}88` }}
          aria-label={`${meta.name[locale]} — ${meta.role[locale]}`}
          title={locale === "ar" ? "اضغط عليه يتفاعل معك!" : "Tap to interact!"}
        >
          <img
            src={meta.src}
            alt={meta.name[locale]}
            className="h-full w-full object-cover"
            draggable={false}
          />
        </motion.button>
      </div>

      {showLabel && (
        <div className="text-center leading-tight">
          <div className="font-display text-xs font-bold text-[var(--fg-primary)]">
            {meta.name[locale]}
          </div>
          <div className="text-[10px] font-medium text-[var(--fg-muted)]">
            {meta.role[locale]}
          </div>
        </div>
      )}
    </div>
  );
}
