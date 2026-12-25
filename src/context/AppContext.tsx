"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { INITIAL_LECTURES, SAMPLE_UPLOAD_LECTURE } from "@/lib/data";
import { detectGenderFromName } from "@/lib/gender";
import type {
  AppView,
  LearningDNAProfile,
  LearningStyleId,
  Lecture,
  Locale,
  StudentGender,
  Theme,
  WorkspaceTabId,
} from "@/lib/types";

interface AppContextValue {
  locale: Locale;
  dir: "ltr" | "rtl";
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  view: AppView;
  setView: (view: AppView) => void;
  studentName: string;
  setStudentName: (name: string) => void;
  studentGender: StudentGender;
  setStudentGender: (gender: StudentGender) => void;
  dna: LearningDNAProfile | null;
  saveDna: (scores: Record<LearningStyleId, number>, dominant: LearningStyleId) => void;
  lectures: Lecture[];
  activeLectureId: string;
  activeLecture: Lecture;
  openLecture: (id: string, tab?: WorkspaceTabId) => void;
  workspaceTab: WorkspaceTabId;
  setWorkspaceTab: (tab: WorkspaceTabId) => void;
  streakDays: number;
  addUploadedLecture: (fileName?: string, fileType?: "PDF" | "PPTX" | "MP4") => Lecture;
  updateLectureMastery: (lectureId: string, delta: number) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const STYLE_TO_TAB: Record<LearningStyleId, WorkspaceTabId> = {
  visual: "map",
  applied: "applied",
  story: "recall",
  structured: "notes",
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("ar");
  const [theme, setThemeState] = useState<Theme>("dark");
  const [view, setView] = useState<AppView>("landing");
  const [studentName, setStudentNameState] = useState<string>("");
  const [studentGender, setStudentGenderState] = useState<StudentGender>("male");
  const [dna, setDna] = useState<LearningDNAProfile | null>(null);
  const [lectures, setLectures] = useState<Lecture[]>(INITIAL_LECTURES);
  const [activeLectureId, setActiveLectureId] = useState<string>(INITIAL_LECTURES[0].id);
  const [workspaceTab, setWorkspaceTab] = useState<WorkspaceTabId>("notes");
  const [streakDays] = useState<number>(14);

  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem("noor-theme") as Theme | null;
      if (savedTheme === "dark" || savedTheme === "light") {
        setThemeState(savedTheme);
      } else if (window.matchMedia("(prefers-color-scheme: light)").matches) {
        setThemeState("light");
      }

      const savedLocale = window.localStorage.getItem("noor-locale") as Locale | null;
      if (savedLocale === "en" || savedLocale === "ar") {
        setLocaleState(savedLocale);
      }

      const savedName = window.localStorage.getItem("noor-student-name");
      if (savedName) {
        setStudentNameState(savedName);
      }

      const savedGender = window.localStorage.getItem("youfo-student-gender") as StudentGender | null;
      if (savedGender === "male" || savedGender === "female") {
        setStudentGenderState(savedGender);
      } else if (savedName) {
        setStudentGenderState(detectGenderFromName(savedName));
      }

      const savedDna = window.localStorage.getItem("noor-dna");
      if (savedDna) {
        setDna(JSON.parse(savedDna) as LearningDNAProfile);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      window.localStorage.setItem("noor-theme", theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.dir = locale === "ar" ? "rtl" : "ltr";
    root.lang = locale;
    try {
      window.localStorage.setItem("noor-locale", locale);
    } catch {
      // Ignore storage errors
    }
  }, [locale]);

  const setLocale = useCallback((next: Locale) => setLocaleState(next), []);
  const toggleLocale = useCallback(
    () => setLocaleState((prev) => (prev === "en" ? "ar" : "en")),
    []
  );

  const setTheme = useCallback((next: Theme) => setThemeState(next), []);
  const toggleTheme = useCallback(
    () => setThemeState((prev) => (prev === "dark" ? "light" : "dark")),
    []
  );

  const setStudentName = useCallback((name: string) => {
    const trimmed = name.trim();
    setStudentNameState(trimmed);
    const detected = detectGenderFromName(trimmed);
    setStudentGenderState(detected);
    try {
      window.localStorage.setItem("noor-student-name", trimmed);
      window.localStorage.setItem("youfo-student-gender", detected);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const setStudentGender = useCallback((gender: StudentGender) => {
    setStudentGenderState(gender);
    try {
      window.localStorage.setItem("youfo-student-gender", gender);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const saveDna = useCallback(
    (scores: Record<LearningStyleId, number>, dominant: LearningStyleId) => {
      const profile: LearningDNAProfile = {
        dominant,
        scores,
        completedAt: new Date().toISOString(),
      };
      setDna(profile);
      setWorkspaceTab(STYLE_TO_TAB[dominant]);
      try {
        window.localStorage.setItem("noor-dna", JSON.stringify(profile));
      } catch {
        // Ignore storage errors
      }
    },
    []
  );

  const openLecture = useCallback(
    (id: string, tab?: WorkspaceTabId) => {
      setActiveLectureId(id);
      if (tab) {
        setWorkspaceTab(tab);
      } else if (dna) {
        setWorkspaceTab(STYLE_TO_TAB[dna.dominant]);
      }
      setView("workspace");
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [dna]
  );

  const addUploadedLecture = useCallback(
    (fileName?: string, fileType: "PDF" | "PPTX" | "MP4" = "PDF"): Lecture => {
      const cleanName = fileName
        ? fileName.replace(/\.(pdf|pptx|ppt|mp4|mov|webm)$/i, "").replace(/[_-]+/g, " ").trim()
        : null;

      const created: Lecture = cleanName
        ? {
            ...SAMPLE_UPLOAD_LECTURE,
            id: `lec-upload-${Date.now()}`,
            title: {
              en: cleanName,
              ar: `${cleanName} (ملفك المرفوع)`,
            },
            sourceType: fileType,
            lastStudied: { en: "Just now", ar: "الحين" },
          }
        : {
            ...SAMPLE_UPLOAD_LECTURE,
            id: `lec-quantum-${Date.now()}`,
            lastStudied: { en: "Just now", ar: "الحين" },
          };

      setLectures((prev) => [created, ...prev]);
      setActiveLectureId(created.id);
      return created;
    },
    []
  );

  const updateLectureMastery = useCallback((lectureId: string, delta: number) => {
    setLectures((prev) =>
      prev.map((lec) =>
        lec.id === lectureId
          ? { ...lec, mastery: Math.max(5, Math.min(100, Math.round(lec.mastery + delta))) }
          : lec
      )
    );
  }, []);

  const activeLecture = useMemo(
    () => lectures.find((l) => l.id === activeLectureId) ?? lectures[0],
    [lectures, activeLectureId]
  );

  const value = useMemo<AppContextValue>(
    () => ({
      locale,
      dir: locale === "ar" ? "rtl" : "ltr",
      setLocale,
      toggleLocale,
      theme,
      setTheme,
      toggleTheme,
      view,
      setView,
      studentName,
      setStudentName,
      studentGender,
      setStudentGender,
      dna,
      saveDna,
      lectures,
      activeLectureId,
      activeLecture,
      openLecture,
      workspaceTab,
      setWorkspaceTab,
      streakDays,
      addUploadedLecture,
      updateLectureMastery,
    }),
    [
      locale,
      setLocale,
      toggleLocale,
      theme,
      setTheme,
      toggleTheme,
      view,
      studentName,
      setStudentName,
      studentGender,
      setStudentGender,
      dna,
      saveDna,
      lectures,
      activeLectureId,
      activeLecture,
      openLecture,
      workspaceTab,
      streakDays,
      addUploadedLecture,
      updateLectureMastery,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return ctx;
}
