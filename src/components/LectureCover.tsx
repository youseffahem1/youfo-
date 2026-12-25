"use client";

import React from "react";
import {
  Atom,
  BookOpen,
  Brain,
  Clock,
  Coffee,
  Cpu,
  LayoutTemplate,
  Mic,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from "lucide-react";

const COVER_MAP: Record<
  string,
  {
    from: string;
    to: string;
    Icon: React.ComponentType<{ className?: string }>;
    tag: string;
  }
> = {
  "lec-neural-opt": { from: "#4F46E5", to: "#7C3AED", Icon: Cpu, tag: "ML" },
  "lec-unit-econ": { from: "#059669", to: "#0284C7", Icon: TrendingUp, tag: "SaaS" },
  "lec-neuro-mem": { from: "#7C3AED", to: "#EC4899", Icon: Brain, tag: "MEM" },
  "lec-cyber-social": { from: "#E11D48", to: "#9333EA", Icon: ShieldCheck, tag: "SEC" },
  "lec-money-smart": { from: "#0D9488", to: "#10B981", Icon: Wallet, tag: "SAR" },
  "lec-ux-psych": { from: "#2563EB", to: "#6366F1", Icon: LayoutTemplate, tag: "UX" },
  "story-majlis-algo": { from: "#D97706", to: "#EA580C", Icon: Coffee, tag: "قصة" },
  "lec-time-finals": { from: "#0284C7", to: "#4F46E5", Icon: Clock, tag: "TIME" },
  "lec-presentations": { from: "#9333EA", to: "#DB2777", Icon: Mic, tag: "TALK" },
  "story-freelance-pricing": { from: "#F59E0B", to: "#B45309", Icon: BookOpen, tag: "قصة" },
};

export function LectureCover({
  lectureId,
  size = "md",
}: {
  lectureId: string;
  size?: "sm" | "md";
}) {
  const cfg = COVER_MAP[lectureId] ?? {
    from: "#6366F1",
    to: "#8B5CF6",
    Icon: Atom,
    tag: "KIT",
  };
  const Icon = cfg.Icon;
  const dims =
    size === "sm"
      ? "h-12 w-12 rounded-xl"
      : "h-16 w-16 sm:h-[72px] sm:w-[72px] rounded-2xl";

  return (
    <div
      className={`relative flex shrink-0 flex-col items-center justify-center overflow-hidden text-white shadow-lg ${dims}`}
      style={{
        backgroundImage: `linear-gradient(135deg, ${cfg.from} 0%, ${cfg.to} 100%)`,
      }}
      aria-hidden="true"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.6) 0%, transparent 55%)",
        }}
      />
      <Icon className={size === "sm" ? "h-5 w-5 relative z-10" : "h-6 w-6 sm:h-7 sm:w-7 relative z-10"} />
      <span className="relative z-10 mt-0.5 text-[8px] font-bold tracking-wider uppercase opacity-90">
        {cfg.tag}
      </span>
    </div>
  );
}
