"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { SPRING_SNAPPY } from "@/lib/motion";

const QUOTES = {
  noor: {
    src: "/images/mascots/noor-hero.jpg",
    name: { ar: "نور", en: "Noor" },
    lines: {
      ar: [
        "هلا والله! اضغط ع أي نمط تعلم فوق وشوف السحر",
        "كل ما تتدرب أكثر، ترتفع نسبة إتقانك هنا!",
        "تقدر تحول بين العربي والإنجليزي بأي لحظة",
      ],
      en: [
        "Tap any style above to watch the lecture morph!",
        "Practice a bit daily to keep your streak alive.",
        "Switch EN/AR or Dark/Light anytime up top.",
      ],
    },
  },
  sara: {
    src: "/images/mascots/sara-tutor.jpg",
    name: { ar: "سارة", en: "Sara" },
    lines: {
      ar: [
        "تحتاج شرح مبسط؟ افتح زر «اسأل يوفو»!",
        "الخريطة التفاعلية تختصر عليك نص ساعة قراءة",
        "جرب تحفظ ملخصك PDF بضغطة وحدة",
      ],
      en: [
        "Need a simpler take? Open Ask Youfo!",
        "Concept Maps save half an hour of rereading.",
        "Hit Export PDF for a crisp study sheet.",
      ],
    },
  },
  fahad: {
    src: "/images/mascots/fahad-coach.jpg",
    name: { ar: "فهد", en: "Fahad" },
    lines: {
      ar: [
        "وحش! استمر بالسلسلة ولا تخليها توقف 🔥",
        "اختبر نفسك بأسئلة سريعة وبتضبطها",
        "فالك التوفيق والدرجات العالية يا بطل!",
      ],
      en: [
        "Keep that streak blazing! 🔥",
        "Quick active recall beats passive rereading.",
        "You've got this—one section at a time!",
      ],
    },
  },
};

export function FloatingMascotBuddy() {
  const { view, locale, dir } = useApp();
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);

  const key =
    view === "workspace" ? "sara" : view === "dashboard" ? "fahad" : "noor";
  const mascot = QUOTES[key];
  const lines = mascot.lines[locale];

  const handleToggle = () => {
    if (!open) {
      setIdx((prev) => (prev + 1) % lines.length);
      setOpen(true);
    } else {
      setIdx((prev) => (prev + 1) % lines.length);
    }
  };

  return (
    <div
      className={`no-print fixed z-30 flex flex-col gap-2 ${
        view === "workspace" ? "bottom-24 md:bottom-5" : "bottom-5"
      } ${dir === "rtl" ? "left-3 sm:left-6 items-start" : "right-3 sm:right-6 items-end"}`}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            key={`${key}-${idx}`}
            initial={{ opacity: 0, y: 10, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.92 }}
            transition={SPRING_SNAPPY}
            className="surface-glass relative max-w-[230px] rounded-2xl p-3 text-xs leading-relaxed text-[var(--fg-primary)] shadow-xl"
          >
            <div className="mb-1 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 font-display text-[11px] font-bold text-indigo-500 dark:text-indigo-400">
                <Sparkles className="h-3 w-3" />
                {mascot.name[locale]}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)]"
                aria-label="Close"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="font-medium">{lines[idx]}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={handleToggle}
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className="relative h-14 w-14 sm:h-16 sm:w-16 overflow-hidden rounded-full border-2 border-indigo-500/70 bg-[#0d0d14] shadow-[0_10px_30px_rgba(99,102,241,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        aria-label={mascot.name[locale]}
      >
        <img
          src={mascot.src}
          alt={mascot.name[locale]}
          className="h-full w-full object-cover"
          draggable={false}
        />
        <span className="absolute bottom-1 end-1 h-3 w-3 rounded-full border-2 border-[#0d0d14] bg-emerald-400" />
      </motion.button>
    </div>
  );
}
