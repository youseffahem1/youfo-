"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Headphones, Loader2, Pause, Play, Sparkles, Square } from "lucide-react";
import type { LectureItem, Locale } from "@/lib/types";

const SPEEDS = [0.9, 1, 1.25, 1.5] as const;

export function AudioSummaryCard({
  lecture,
  locale,
}: {
  lecture: LectureItem;
  locale: Locale;
}) {
  const ar = locale === "ar";
  const [loading, setLoading] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [script, setScript] = useState("");
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [useSpeechFallback, setUseSpeechFallback] = useState(false);
  const [speed, setSpeed] = useState<number>(1);
  const [voice, setVoice] = useState<"fahad" | "noura">("fahad");
  const [showScript, setShowScript] = useState(false);
  const [error, setError] = useState("");
  const [termsUrl, setTermsUrl] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const stopAll = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setPlaying(false);
  };

  useEffect(() => {
    stopAll();
    setScript("");
    setAudioUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    setUseSpeechFallback(false);
    setShowScript(false);
    setError("");
    return () => {
      stopAll();
    };
  }, [lecture.id, locale]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
  }, [speed]);

  const speakWithBrowser = (text: string, rate: number) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setError(ar ? "متصفحك لا يدعم القراءة الصوتية." : "Speech not supported in this browser.");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = ar ? "ar-SA" : "en-US";
    utter.rate = rate;
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find((v) =>
      ar ? v.lang.toLowerCase().startsWith("ar") : v.lang.toLowerCase().startsWith("en")
    );
    if (preferred) utter.voice = preferred;
    utter.onend = () => setPlaying(false);
    utter.onerror = () => setPlaying(false);
    setPlaying(true);
    window.speechSynthesis.speak(utter);
  };

  const handleGenerateOrToggle = async () => {
    setError("");
    setTermsUrl(null);

    if (playing) {
      if (audioRef.current && !useSpeechFallback) {
        audioRef.current.pause();
      } else if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.pause();
      }
      setPlaying(false);
      return;
    }

    if (audioUrl && audioRef.current && !useSpeechFallback) {
      audioRef.current.playbackRate = speed;
      await audioRef.current.play().catch(() => {});
      setPlaying(true);
      return;
    }

    if (script && useSpeechFallback) {
      speakWithBrowser(script, speed);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/youfo/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: lecture.title[locale],
          summaryParagraph: lecture.summaryParagraph[locale],
          summaryPoints: lecture.summaryPoints.map((p) => p[locale]),
          locale,
          voice,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        code?: string;
        termsUrl?: string;
        script?: string;
        audioBase64?: string | null;
        mimeType?: string | null;
        fallbackSpeech?: boolean;
        error?: string;
      };
      if (data.script) setScript(data.script);
      if (!res.ok || !data.ok || !data.audioBase64 || !data.mimeType) {
        if (data.code === "TERMS_REQUIRED" && data.termsUrl) {
          setTermsUrl(data.termsUrl);
          setShowScript(true);
        }
        setError(data.error || (ar ? "تعذر توليد الصوت السعودي حالياً." : "Failed to generate Saudi audio."));
        return;
      }

      setShowScript(true);
      const binary = atob(data.audioBase64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      const blob = new Blob([bytes], { type: data.mimeType });
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);
      setUseSpeechFallback(false);

      const audio = new Audio(url);
      audio.playbackRate = speed;
      audio.onended = () => setPlaying(false);
      audioRef.current = audio;
      await audio.play().catch(() => {});
      setPlaying(true);
    } catch {
      setError(ar ? "تعذر الاتصال بالخادم حالياً." : "Connection error.");
    } finally {
      setLoading(false);
    }
  };

  const cycleSpeed = () => {
    const idx = SPEEDS.indexOf(speed as (typeof SPEEDS)[number]);
    const next = SPEEDS[(idx + 1) % SPEEDS.length];
    setSpeed(next);
    if (playing && useSpeechFallback && script) {
      speakWithBrowser(script, next);
    }
  };

  return (
    <div className="no-print relative overflow-hidden rounded-3xl border border-teal-400/30 bg-[#071122]/85 dark:bg-[#071122]/75 p-5 sm:p-6 text-white shadow-[0_18px_50px_rgba(20,184,166,0.2)] backdrop-blur-2xl space-y-4">
      <div aria-hidden className="pointer-events-none absolute -top-16 -end-16 h-48 w-48 rounded-full bg-teal-400/25 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-16 -start-16 h-48 w-48 rounded-full bg-blue-500/25 blur-3xl" />

      <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400 to-blue-500 shadow-[0_0_24px_rgba(45,212,191,0.5)]">
            <Headphones className="h-6 w-6 text-slate-950" />
          </div>
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-teal-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{ar ? "بودكاست المراجعة الأخيرة" : "Final Audio Recap"}</span>
            </div>
            <h3 className="truncate font-display text-base font-bold text-white">
              {ar ? "اسمع تلخيص يوفو الصوتي الرهيب" : "Listen to Youfo's Audio Recap"}
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {ar && (
            <div className="inline-flex rounded-xl border border-white/15 bg-white/10 p-0.5 text-[11px] font-bold">
              {(["fahad", "noura"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => {
                    stopAll();
                    setVoice(v);
                    setAudioUrl((prev) => {
                      if (prev) URL.revokeObjectURL(prev);
                      return null;
                    });
                  }}
                  className={`rounded-lg px-2.5 py-1.5 transition-colors ${
                    voice === v ? "bg-teal-400 text-slate-950" : "text-slate-200 hover:text-white"
                  }`}
                >
                  {v === "fahad" ? "فهد" : "نورة"}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={cycleSpeed}
            className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-white/15 bg-white/10 px-3 text-xs font-mono font-bold text-teal-200 backdrop-blur hover:bg-white/20"
            title={ar ? "سرعة القراءة" : "Playback speed"}
          >
            {speed}x
          </button>

          {script && (
            <button
              type="button"
              onClick={stopAll}
              className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white hover:bg-white/20"
              aria-label="Stop"
            >
              <Square className="h-3.5 w-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={() => void handleGenerateOrToggle()}
            disabled={loading}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-teal-400 to-cyan-400 px-5 text-xs sm:text-sm font-bold text-slate-950 shadow-[0_0_24px_rgba(45,212,191,0.45)] hover:opacity-95 disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>{ar ? "جاري التجهيز..." : "Generating..."}</span>
              </>
            ) : playing ? (
              <>
                <Pause className="h-4 w-4" />
                <span>{ar ? "إيقاف مؤقت" : "Pause"}</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                <span>{script ? (ar ? "استكمال" : "Resume") : ar ? "ولّد واسمع الآن" : "Generate & Play"}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Live Waveform */}
      <div className="relative flex h-10 items-center justify-center gap-1 rounded-2xl border border-white/10 bg-white/[0.04] px-4">
        {Array.from({ length: 28 }).map((_, i) => (
          <motion.span
            key={i}
            animate={
              playing
                ? {
                    height: [8, 12 + ((i * 7) % 22), 10, 26 - ((i * 3) % 14), 8],
                    opacity: [0.6, 1, 0.75, 1, 0.6],
                  }
                : { height: 6, opacity: 0.3 }
            }
            transition={
              playing
                ? {
                    duration: 0.9 + (i % 5) * 0.14,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
                : { duration: 0.25 }
            }
            className="w-1 rounded-full bg-gradient-to-t from-blue-500 via-cyan-400 to-teal-300"
          />
        ))}
      </div>

      {error && (
        <div className="space-y-2 rounded-xl border border-amber-400/35 bg-amber-500/15 px-4 py-3 text-xs text-amber-100">
          <p className="font-semibold leading-relaxed">{error}</p>
          {termsUrl && (
            <a
              href={termsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-lg bg-amber-400 px-3 py-1.5 text-[11px] font-bold text-slate-950 hover:bg-amber-300"
            >
              {ar ? "تفعيل الصوت السعودي الحقيقي (ضغطة وحدة)" : "Enable Saudi Voice (1-click)"}
            </a>
          )}
        </div>
      )}

      {script && (
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowScript((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-300 hover:text-teal-200"
          >
            <span>{showScript ? (ar ? "إخفاء نص التلخيص الصوتي" : "Hide transcript") : ar ? "عرض نص التلخيص الصوتي" : "Show transcript"}</span>
            <ChevronDown className={`h-4 w-4 transition-transform ${showScript ? "rotate-180" : ""}`} />
          </button>
          <AnimatePresence>
            {showScript && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-2.5 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-xs sm:text-sm leading-loose text-slate-200 whitespace-pre-line"
              >
                {script}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
