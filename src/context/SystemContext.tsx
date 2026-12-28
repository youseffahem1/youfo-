"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  DEFAULT_SETTINGS,
  SEED_COURSES,
  SEED_LECTURES,
  SEED_PAYMENTS,
  SEED_USERS,
} from "@/lib/seed";
import type {
  AppPage,
  AssessmentResult,
  CourseItem,
  LearningMode,
  LectureItem,
  Locale,
  PaymentRecord,
  PlanTier,
  QuizAttempt,
  SystemSettings,
  Theme,
  UserAccount,
} from "@/lib/types";

interface SystemContextValue {
  locale: Locale;
  dir: "rtl" | "ltr";
  toggleLocale: () => void;
  theme: Theme;
  toggleTheme: () => void;
  page: AppPage;
  navigate: (next: AppPage) => void;
  users: UserAccount[];
  currentUser: UserAccount | null;
  login: (email: string) => boolean;
  loginDemo: (role: "student" | "admin") => void;
  registerStudent: (name: string, email: string, major: string, academicLevel: string) => void;
  updateProfile: (patch: Partial<Pick<UserAccount, "name" | "major" | "academicLevel">>) => void;
  logout: () => void;
  saveAssessment: (result: AssessmentResult) => void;
  courses: CourseItem[];
  addCourse: (code: string, titleAr: string, instructorAr: string) => void;
  lectures: LectureItem[];
  activeLectureId: string;
  activeLecture: LectureItem | null;
  openLecture: (id: string, mode?: LearningMode) => void;
  activeMode: LearningMode;
  setActiveMode: (mode: LearningMode) => void;
  uploadLecture: (courseId: string, title: string, sourceType: "PDF" | "PPT" | "VIDEO", fileName: string) => { ok: boolean; error?: string; lecture?: LectureItem };
  addAnalyzedLecture: (lecture: LectureItem) => void;
  attempts: QuizAttempt[];
  recordQuizAttempt: (lectureId: string, correct: number, total: number) => void;
  settings: SystemSettings;
  updateSettings: (patch: Partial<SystemSettings>) => void;
  payments: PaymentRecord[];
  upgradeCurrentToPro: (method: "Mada" | "Visa" | "Apple Pay") => void;
  dailyLimitForUser: (u: UserAccount | null) => number;
  consumeAiQuota: () => boolean;
  adminTogglePlan: (userId: string) => void;
  adminToggleStatus: (userId: string) => void;
  adminResetQuota: (userId: string) => void;
  adminAuthed: boolean;
  adminUsername: string | null;
  loginAsAdminBackend: (username: string, password: string) => Promise<boolean>;
  adminLogoutBackend: () => Promise<void>;
  applyServerSnapshot: (snap: {
    users?: UserAccount[];
    courses?: CourseItem[];
    lectures?: LectureItem[];
    payments?: PaymentRecord[];
    settings?: SystemSettings;
  }) => void;
}

const SystemContext = createContext<SystemContextValue | null>(null);

const STORAGE_KEY = "academia-ai-state-v1";

export function SystemProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("ar");
  const [theme, setTheme] = useState<Theme>("light");
  const [page, setPage] = useState<AppPage>("landing");
  const [users, setUsers] = useState<UserAccount[]>(SEED_USERS);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [courses, setCourses] = useState<CourseItem[]>(SEED_COURSES);
  const [lectures, setLectures] = useState<LectureItem[]>(SEED_LECTURES);
  const [activeLectureId, setActiveLectureId] = useState<string>(SEED_LECTURES[0].id);
  const [activeMode, setActiveMode] = useState<LearningMode>("summary");
  const [attempts, setAttempts] = useState<QuizAttempt[]>([
    {
      id: "att-seed-1",
      lectureId: "lec-req",
      courseId: "crs-se",
      score: 90,
      correct: 9,
      total: 10,
      date: "2026-12-23",
    },
    {
      id: "att-seed-2",
      lectureId: "lec-bigo",
      courseId: "crs-ds",
      score: 58,
      correct: 7,
      total: 12,
      date: "2026-12-24",
    },
  ]);
  const [settings, setSettings] = useState<SystemSettings>(DEFAULT_SETTINGS);
  const [payments, setPayments] = useState<PaymentRecord[]>(SEED_PAYMENTS);
  const [adminAuthed, setAdminAuthed] = useState(false);
  const [adminUsername, setAdminUsername] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("academia-theme") as Theme | null;
      if (savedTheme === "dark" || savedTheme === "light") setTheme(savedTheme);
      const savedLocale = localStorage.getItem("academia-locale") as Locale | null;
      if (savedLocale === "ar" || savedLocale === "en") setLocale(savedLocale);

      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.users)) setUsers(parsed.users);
        if (parsed.currentUserId) setCurrentUserId(parsed.currentUserId);
        if (Array.isArray(parsed.courses)) setCourses(parsed.courses);
        if (Array.isArray(parsed.lectures)) setLectures(parsed.lectures);
        if (Array.isArray(parsed.attempts)) setAttempts(parsed.attempts);
        if (parsed.settings) setSettings({ ...DEFAULT_SETTINGS, ...parsed.settings });
        if (Array.isArray(parsed.payments)) setPayments(parsed.payments);
      }
    } catch {}
    setHydrated(true);

    // Check hidden admin URL query (?panel=admin) without advertising it in UI
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("panel") === "admin") {
        setPage("admin");
      }
    } catch {}

    // Sync public settings from backend API (works on Vercel & Render)
    fetch("/api/admin/settings")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.settings) setSettings((prev) => ({ ...prev, ...data.settings }));
      })
      .catch(() => {});

    // Check existing signed HttpOnly admin session cookie
    fetch("/api/admin/session")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.authenticated) {
          setAdminAuthed(true);
          setAdminUsername(data.username || "saz");
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ users, currentUserId, courses, lectures, attempts, settings, payments })
      );
    } catch {}
  }, [hydrated, users, currentUserId, courses, lectures, attempts, settings, payments]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    try {
      localStorage.setItem("academia-theme", theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.dir = locale === "ar" ? "rtl" : "ltr";
    root.lang = locale;
    try {
      localStorage.setItem("academia-locale", locale);
    } catch {}
  }, [locale]);

  const navigate = useCallback((next: AppPage) => {
    setPage(next);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const toggleLocale = useCallback(() => setLocale((p) => (p === "ar" ? "en" : "ar")), []);
  const toggleTheme = useCallback(() => setTheme((p) => (p === "light" ? "dark" : "light")), []);

  const currentUser = useMemo(
    () => users.find((u) => u.id === currentUserId) ?? null,
    [users, currentUserId]
  );

  const dailyLimitForUser = useCallback(
    (u: UserAccount | null) => {
      if (adminAuthed || u?.role === "admin") return 999999;
      if (!u) return settings.freeDailyLimit;
      return u.plan === "pro" ? settings.proDailyLimit : settings.freeDailyLimit;
    },
    [adminAuthed, settings.freeDailyLimit, settings.proDailyLimit]
  );

  const consumeAiQuota = useCallback(() => {
    if (adminAuthed || currentUser?.role === "admin") return true;
    if (!currentUser) return true;
    const limit = dailyLimitForUser(currentUser);
    if (currentUser.aiUsedToday >= limit) return false;
    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id ? { ...u, aiUsedToday: u.aiUsedToday + 1 } : u
      )
    );
    return true;
  }, [adminAuthed, currentUser, dailyLimitForUser]);

  const login = useCallback(
    (email: string) => {
      const normalized = email.trim().toLowerCase();
      const found = users.find((u) => u.email.toLowerCase() === normalized);
      if (found) {
        setCurrentUserId(found.id);
        navigate(found.role === "admin" ? "admin" : "dashboard");
        return true;
      }
      return false;
    },
    [users, navigate]
  );

  const loginDemo = useCallback(
    (role: "student" | "admin") => {
      if (role === "admin") {
        navigate("auth");
        return;
      }
      const found = users.find((u) => u.role === "student") ?? users[0];
      if (!found) return;
      setCurrentUserId(found.id);
      navigate("dashboard");
    },
    [users, navigate]
  );

  const loginAsAdminBackend = useCallback(
    async (username: string, password: string) => {
      try {
        const res = await fetch("/api/admin/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password }),
        });
        if (!res.ok) return false;
        const data = (await res.json()) as { ok?: boolean; username?: string };
        if (!data.ok) return false;
        setAdminAuthed(true);
        setAdminUsername(data.username || username);
        navigate("admin");
        return true;
      } catch {
        return false;
      }
    },
    [navigate]
  );

  const adminLogoutBackend = useCallback(async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } catch {}
    setAdminAuthed(false);
    setAdminUsername(null);
    navigate("landing");
  }, [navigate]);

  const applyServerSnapshot = useCallback(
    (snap: {
      users?: UserAccount[];
      courses?: CourseItem[];
      lectures?: LectureItem[];
      payments?: PaymentRecord[];
      settings?: SystemSettings;
    }) => {
      if (Array.isArray(snap.users)) setUsers(snap.users);
      if (Array.isArray(snap.courses)) setCourses(snap.courses);
      if (Array.isArray(snap.lectures)) setLectures(snap.lectures);
      if (Array.isArray(snap.payments)) setPayments(snap.payments);
      if (snap.settings) setSettings((prev) => ({ ...prev, ...snap.settings }));
    },
    []
  );

  const registerStudent = useCallback(
    (name: string, email: string, major: string, academicLevel: string) => {
      const newUser: UserAccount = {
        id: `usr-${Date.now()}`,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        role: "student",
        plan: "free",
        major: major.trim() || "علوم الحاسب",
        academicLevel: academicLevel.trim() || "المستوى الرابع",
        status: "active",
        aiUsedToday: 0,
        joinedAt: new Date().toISOString().slice(0, 10),
      };
      setUsers((prev) => [newUser, ...prev]);
      setCurrentUserId(newUser.id);
      navigate("assessment");
    },
    [navigate]
  );

  const updateProfile = useCallback(
    (patch: Partial<Pick<UserAccount, "name" | "major" | "academicLevel">>) => {
      if (!currentUserId) return;
      setUsers((prev) =>
        prev.map((u) => (u.id === currentUserId ? { ...u, ...patch } : u))
      );
    },
    [currentUserId]
  );

  const logout = useCallback(() => {
    setCurrentUserId(null);
    navigate("landing");
  }, [navigate]);

  const saveAssessment = useCallback(
    (result: AssessmentResult) => {
      if (!currentUserId) return;
      setUsers((prev) =>
        prev.map((u) =>
          u.id === currentUserId ? { ...u, assessment: result } : u
        )
      );
      setActiveMode(result.recommendedMode);
    },
    [currentUserId]
  );

  const addCourse = useCallback((code: string, titleAr: string, instructorAr: string) => {
    const palette = ["#0F766E", "#2563EB", "#0284C7", "#4F46E5", "#059669"];
    const color = palette[Math.floor(Math.random() * palette.length)];
    const created: CourseItem = {
      id: `crs-${Date.now()}`,
      code: code.trim().toUpperCase() || "NEW101",
      title: { ar: titleAr.trim(), en: titleAr.trim() },
      instructor: { ar: instructorAr.trim() || "أستاذ المادة", en: instructorAr.trim() || "Instructor" },
      color,
    };
    setCourses((prev) => [created, ...prev]);
  }, []);

  const uploadLecture = useCallback(
    (
      courseId: string,
      title: string,
      sourceType: "PDF" | "PPT" | "VIDEO",
      fileName: string
    ) => {
      if (!consumeAiQuota()) {
        return { ok: false, error: "quota" };
      }
      const template = SEED_LECTURES[0];
      const recommended: LearningMode = currentUser?.assessment?.recommendedMode ?? "summary";
      const created: LectureItem = {
        ...template,
        id: `lec-${Date.now()}`,
        courseId,
        title: { ar: title.trim(), en: title.trim() },
        sourceType,
        fileName,
        durationOrPages: sourceType === "VIDEO" ? "32 دقيقة" : sourceType === "PPT" ? "24 شريحة" : "18 صفحة",
        analyzedAt: new Date().toISOString().slice(0, 10),
        recommendedMode: recommended,
        recommendationReason: {
          ar: "تم تحليل الملف واقتراح أسلوب العرض بناءً على تفضيلك في التقييم الأولي؛ ويمكنك تغييره في أي وقت.",
          en: "Analyzed based on your initial assessment preference; switch modes anytime.",
        },
        lastScore: undefined,
      };
      setLectures((prev) => [created, ...prev]);
      setActiveLectureId(created.id);
      setActiveMode(recommended);
      return { ok: true, lecture: created };
    },
    [consumeAiQuota, currentUser]
  );

  const addAnalyzedLecture = useCallback((lecture: LectureItem) => {
    setLectures((prev) => [lecture, ...prev]);
    setActiveLectureId(lecture.id);
    setActiveMode(lecture.recommendedMode);
  }, []);

  const openLecture = useCallback(
    (id: string, mode?: LearningMode) => {
      const target = lectures.find((l) => l.id === id);
      setActiveLectureId(id);
      if (mode) setActiveMode(mode);
      else if (target) setActiveMode(target.recommendedMode);
      navigate("workspace");
    },
    [lectures, navigate]
  );

  const recordQuizAttempt = useCallback(
    (lectureId: string, correct: number, total: number) => {
      const lec = lectures.find((l) => l.id === lectureId);
      if (!lec || total === 0) return;
      const score = Math.round((correct / total) * 100);
      const attempt: QuizAttempt = {
        id: `att-${Date.now()}`,
        lectureId,
        courseId: lec.courseId,
        score,
        correct,
        total,
        date: new Date().toISOString().slice(0, 10),
      };
      setAttempts((prev) => [attempt, ...prev]);

      const nextRecommended: LearningMode =
        score < 65 ? "detailed" : score < 85 ? "examples" : "flashcards";
      const nextReason =
        score < 65
          ? {
              ar: `بناءً على نتيجتك (${score}%) تم تحديث التوصية إلى «الشرح التفصيلي» لتثبيت الأساسيات قبل إعادة الاختبار.`,
              en: `Based on your ${score}% score, we shifted your recommendation to Detailed Guide to reinforce fundamentals.`,
            }
          : score < 85
            ? {
                ar: `أداء جيد (${score}%)! نقترح «الأمثلة التطبيقية» للوصول إلى الإتقان الكامل.`,
                en: `Good score (${score}%)! We recommend Applied Examples to push mastery higher.`,
              }
            : {
                ar: `ممتاز (${score}%)! نوصي بمراجعة سريعة عبر «البطاقات التعليمية» للحفاظ على ثبات المعلومة.`,
                en: `Excellent (${score}%)! Quick Flashcard reviews will lock this in long-term.`,
              };

      setLectures((prev) =>
        prev.map((l) =>
          l.id === lectureId
            ? { ...l, lastScore: score, recommendedMode: nextRecommended, recommendationReason: nextReason }
            : l
        )
      );
    },
    [lectures]
  );

  const upgradeCurrentToPro = useCallback(
    (method: "Mada" | "Visa" | "Apple Pay") => {
      if (!currentUser) return;
      setUsers((prev) =>
        prev.map((u) => (u.id === currentUser.id ? { ...u, plan: "pro" as PlanTier } : u))
      );
      const rec: PaymentRecord = {
        id: `PAY-${Math.floor(1050 + Math.random() * 8900)}`,
        userId: currentUser.id,
        userName: currentUser.name,
        planName: "Pro — شهري",
        amountSar: settings.proPriceSar,
        method,
        status: "paid",
        date: new Date().toISOString().slice(0, 10),
      };
      setPayments((prev) => [rec, ...prev]);
    },
    [currentUser, settings.proPriceSar]
  );

  const updateSettings = useCallback((patch: Partial<SystemSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const adminTogglePlan = useCallback((userId: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId ? { ...u, plan: u.plan === "pro" ? "free" : "pro" } : u
      )
    );
  }, []);

  const adminToggleStatus = useCallback((userId: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId
          ? { ...u, status: u.status === "active" ? "suspended" : "active" }
          : u
      )
    );
  }, []);

  const adminResetQuota = useCallback((userId: string) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, aiUsedToday: 0 } : u))
    );
  }, []);

  const activeLecture = useMemo(
    () => lectures.find((l) => l.id === activeLectureId) ?? lectures[0] ?? null,
    [lectures, activeLectureId]
  );

  const value = useMemo<SystemContextValue>(
    () => ({
      locale,
      dir: locale === "ar" ? "rtl" : "ltr",
      toggleLocale,
      theme,
      toggleTheme,
      page,
      navigate,
      users,
      currentUser,
      login,
      loginDemo,
      registerStudent,
      updateProfile,
      logout,
      saveAssessment,
      courses,
      addCourse,
      lectures,
      activeLectureId,
      activeLecture,
      openLecture,
      activeMode,
      setActiveMode,
      uploadLecture,
      addAnalyzedLecture,
      attempts,
      recordQuizAttempt,
      settings,
      updateSettings,
      payments,
      upgradeCurrentToPro,
      dailyLimitForUser,
      consumeAiQuota,
      adminTogglePlan,
      adminToggleStatus,
      adminResetQuota,
      adminAuthed,
      adminUsername,
      loginAsAdminBackend,
      adminLogoutBackend,
      applyServerSnapshot,
    }),
    [
      locale,
      toggleLocale,
      theme,
      toggleTheme,
      page,
      navigate,
      users,
      currentUser,
      login,
      loginDemo,
      registerStudent,
      updateProfile,
      logout,
      saveAssessment,
      courses,
      addCourse,
      lectures,
      activeLectureId,
      activeLecture,
      openLecture,
      activeMode,
      uploadLecture,
      addAnalyzedLecture,
      attempts,
      recordQuizAttempt,
      settings,
      updateSettings,
      payments,
      upgradeCurrentToPro,
      dailyLimitForUser,
      consumeAiQuota,
      adminTogglePlan,
      adminToggleStatus,
      adminResetQuota,
      adminAuthed,
      adminUsername,
      loginAsAdminBackend,
      adminLogoutBackend,
      applyServerSnapshot,
    ]
  );

  return <SystemContext.Provider value={value}>{children}</SystemContext.Provider>;
}

export function useSystem() {
  const ctx = useContext(SystemContext);
  if (!ctx) throw new Error("useSystem must be used within SystemProvider");
  return ctx;
}
