"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Activity,
  BookOpen,
  CheckCircle2,
  CloudUpload,
  CreditCard,
  Download,
  ExternalLink,
  FileText,
  FolderPlus,
  LayoutDashboard,
  Loader2,
  Lock,
  LogOut,
  Megaphone,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Server,
  Settings,
  Shield,
  Trash2,
  Upload,
  UserPlus,
  Users,
  Wrench,
} from "lucide-react";
import { useSystem } from "@/context/SystemContext";
import { getDict } from "@/lib/i18n";
import { ModalPortal } from "./ModalPortal";
import type {
  AdminLogEntry,
  CourseItem,
  LectureItem,
  PaymentRecord,
  PlanTier,
  SystemSettings,
  UserAccount,
  UserRole,
} from "@/lib/types";

type AdminTab = "overview" | "users" | "content" | "payments" | "settings" | "logs";

interface HealthInfo {
  aiConfigured: boolean;
  nodeEnv: string;
  platform: string;
}

interface StorageInfo {
  mode: string;
  persistentDisk: boolean;
}

export function AdminView() {
  const {
    locale,
    adminAuthed,
    adminUsername,
    loginAsAdminBackend,
    adminLogoutBackend,
    applyServerSnapshot,
    dailyLimitForUser,
    addAnalyzedLecture,
    openLecture,
  } = useSystem();
  const t = getDict(locale);
  const ar = locale === "ar";

  // Hidden login gate state
  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginErr, setLoginErr] = useState("");
  const [loginBusy, setLoginBusy] = useState(false);

  // Dashboard state from real backend
  const [tab, setTab] = useState<AdminTab>("overview");
  const [loading, setLoading] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: "ok" | "err"; msg: string } | null>(null);

  const [users, setUsers] = useState<UserAccount[]>([]);
  const [courses, setCourses] = useState<CourseItem[]>([]);
  const [lectures, setLectures] = useState<LectureItem[]>([]);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [logs, setLogs] = useState<AdminLogEntry[]>([]);
  const [storage, setStorage] = useState<StorageInfo>({ mode: "file", persistentDisk: false });
  const [health, setHealth] = useState<HealthInfo>({ aiConfigured: false, nodeEnv: "production", platform: "local" });

  // Settings form state
  const [freeLimit, setFreeLimit] = useState(5);
  const [proLimit, setProLimit] = useState(100);
  const [proPrice, setProPrice] = useState(29);
  const [pdfOnly, setPdfOnly] = useState(true);
  const [allowReg, setAllowReg] = useState(true);
  const [maintenance, setMaintenance] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  // Filters
  const [userSearch, setUserSearch] = useState("");
  const [userFilter, setUserFilter] = useState<"all" | "pro" | "free" | "suspended">("all");
  const [lectureSearch, setLectureSearch] = useState("");

  // Modals
  const [addUserOpen, setAddUserOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newMajor, setNewMajor] = useState("علوم الحاسب");
  const [newLevel, setNewLevel] = useState("المستوى الرابع");
  const [newPlan, setNewPlan] = useState<PlanTier>("free");
  const [newRole, setNewRole] = useState<UserRole>("student");

  const [addCourseOpen, setAddCourseOpen] = useState(false);
  const [courseCode, setCourseCode] = useState("");
  const [courseTitle, setCourseTitle] = useState("");
  const [courseInst, setCourseInst] = useState("");

  const [addPayOpen, setAddPayOpen] = useState(false);
  const [payUserId, setPayUserId] = useState("");
  const [payUserName, setPayUserName] = useState("");
  const [payAmount, setPayAmount] = useState(29);
  const [payMethod, setPayMethod] = useState<"Mada" | "Visa" | "Apple Pay">("Mada");
  const [payUpgrade, setPayUpgrade] = useState(true);

  const [uploadOpen, setUploadOpen] = useState(false);
  const [uTitle, setUTitle] = useState("");
  const [uCourseId, setUCourseId] = useState("");
  const [uType, setUType] = useState<"PDF" | "PPT" | "VIDEO">("PDF");
  const [uFileObj, setUFileObj] = useState<File | null>(null);
  const [uRawText, setURawText] = useState("");
  const [uLoading, setULoading] = useState(false);
  const [uError, setUError] = useState("");

  const notify = useCallback((type: "ok" | "err", msg: string) => {
    setToast({ type, msg });
    window.setTimeout(() => setToast(null), 3000);
  }, []);

  const syncSettingsFields = useCallback((s: SystemSettings) => {
    setFreeLimit(s.freeDailyLimit);
    setProLimit(s.proDailyLimit);
    setProPrice(s.proPriceSar);
    setPdfOnly(s.pdfProOnly);
    setAllowReg(s.allowRegistration);
    setMaintenance(Boolean(s.maintenanceMode));
    setAnnouncement(s.announcement ?? "");
  }, []);

  const loadOverview = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/overview", { cache: "no-store" });
      if (!res.ok) {
        notify("err", ar ? "تعذر جلب بيانات لوحة الإدارة." : "Failed to load admin overview.");
        return;
      }
      const data = await res.json();
      setUsers(data.users ?? []);
      setCourses(data.courses ?? []);
      setLectures(data.lectures ?? []);
      setPayments(data.payments ?? []);
      setLogs(data.logs ?? []);
      if (data.storage) setStorage(data.storage);
      if (data.health) setHealth(data.health);
      if (data.settings) {
        syncSettingsFields(data.settings);
        setPayAmount(data.settings.proPriceSar ?? 29);
      }
      applyServerSnapshot({
        users: data.users,
        courses: data.courses,
        lectures: data.lectures,
        payments: data.payments,
        settings: data.settings,
      });
    } catch {
      notify("err", ar ? "تعذر الاتصال بالخادم." : "Could not reach server.");
    } finally {
      setLoading(false);
    }
  }, [applyServerSnapshot, ar, notify, syncSettingsFields]);

  useEffect(() => {
    if (adminAuthed) {
      void loadOverview();
    }
  }, [adminAuthed, loadOverview]);

  const handleGateLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginErr("");
    setLoginBusy(true);
    const ok = await loginAsAdminBackend(loginUser, loginPass);
    setLoginBusy(false);
    if (!ok) {
      setLoginErr(ar ? "بيانات الدخول غير صحيحة." : "Invalid credentials.");
    } else {
      setLoginUser("");
      setLoginPass("");
    }
  };

  // Filtered lists
  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    return users.filter((u) => {
      if (userFilter === "pro" && u.plan !== "pro") return false;
      if (userFilter === "free" && u.plan !== "free") return false;
      if (userFilter === "suspended" && u.status !== "suspended") return false;
      if (!q) return true;
      return (
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.major.toLowerCase().includes(q)
      );
    });
  }, [users, userSearch, userFilter]);

  const filteredLectures = useMemo(() => {
    const q = lectureSearch.trim().toLowerCase();
    if (!q) return lectures;
    return lectures.filter(
      (l) =>
        l.title.ar.toLowerCase().includes(q) ||
        l.title.en.toLowerCase().includes(q) ||
        l.fileName.toLowerCase().includes(q)
    );
  }, [lectures, lectureSearch]);

  const proCount = users.filter((u) => u.plan === "pro").length;
  const suspendedCount = users.filter((u) => u.status === "suspended").length;
  const aiOpsToday = users.reduce((s, u) => s + u.aiUsedToday, 0);
  const totalRevenue = payments
    .filter((p) => p.status === "paid")
    .reduce((s, p) => s + p.amountSar, 0);

  // Actions
  const mutateUser = async (
    id: string,
    payload: { action?: "togglePlan" | "toggleStatus" | "resetQuota"; patch?: Partial<UserAccount> }
  ) => {
    setBusyId(id);
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...payload }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify("err", data.error || (ar ? "فشلت العملية" : "Action failed"));
        return;
      }
      setUsers(data.users);
      if (data.logs) setLogs(data.logs);
      applyServerSnapshot({ users: data.users });
      notify("ok", ar ? "تم تحديث المستخدم" : "User updated");
    } finally {
      setBusyId(null);
    }
  };

  const deleteUser = async (id: string) => {
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/users?id=${encodeURIComponent(id)}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        notify("err", data.error || (ar ? "تعذر الحذف" : "Delete failed"));
        return;
      }
      setUsers(data.users);
      if (data.logs) setLogs(data.logs);
      applyServerSnapshot({ users: data.users });
      notify("ok", ar ? "تم حذف المستخدم" : "User deleted");
    } finally {
      setBusyId(null);
    }
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newName,
        email: newEmail,
        major: newMajor,
        academicLevel: newLevel,
        plan: newPlan,
        role: newRole,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      notify("err", data.error || (ar ? "تعذر إضافة المستخدم" : "Could not add user"));
      return;
    }
    setUsers(data.users);
    if (data.logs) setLogs(data.logs);
    applyServerSnapshot({ users: data.users });
    setNewName("");
    setNewEmail("");
    setAddUserOpen(false);
    notify("ok", ar ? "تمت إضافة المستخدم بنجاح" : "User added");
  };

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/courses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: courseCode, titleAr: courseTitle, instructor: courseInst }),
    });
    const data = await res.json();
    if (!res.ok) {
      notify("err", data.error || (ar ? "تعذر إضافة المادة" : "Could not add course"));
      return;
    }
    setCourses(data.courses);
    if (data.logs) setLogs(data.logs);
    applyServerSnapshot({ courses: data.courses });
    setCourseCode("");
    setCourseTitle("");
    setCourseInst("");
    setAddCourseOpen(false);
    notify("ok", ar ? "تمت إضافة المادة" : "Course added");
  };

  const deleteCourse = async (id: string) => {
    const res = await fetch(`/api/admin/courses?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) return notify("err", data.error || "Error");
    setCourses(data.courses);
    setLectures(data.lectures);
    if (data.logs) setLogs(data.logs);
    applyServerSnapshot({ courses: data.courses, lectures: data.lectures });
    notify("ok", ar ? "تم حذف المادة ومحاضراتها" : "Course deleted");
  };

  const deleteLecture = async (id: string) => {
    const res = await fetch(`/api/admin/lectures?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) return notify("err", data.error || "Error");
    setLectures(data.lectures);
    if (data.logs) setLogs(data.logs);
    applyServerSnapshot({ lectures: data.lectures });
    notify("ok", ar ? "تم حذف المحاضرة" : "Lecture deleted");
  };

  const openUploadModal = () => {
    setUCourseId(courses[0]?.id ?? "crs-ds");
    setUError("");
    setUploadOpen(true);
  };

  const handleAdminUploadLecture = async (e: React.FormEvent) => {
    e.preventDefault();
    setUError("");
    if (!uTitle.trim()) {
      setUError(ar ? "أدخل عنوان المحاضرة أولاً." : "Enter lecture title first.");
      return;
    }
    if (!uFileObj && uRawText.trim().length < 20) {
      setUError(ar ? "ارفع ملفاً (PDF/PPTX/MP4/TXT) أو الصق نص المحاضرة." : "Upload a file or paste lecture text.");
      return;
    }
    setULoading(true);
    try {
      const fd = new FormData();
      fd.append("title", uTitle.trim());
      fd.append("courseId", uCourseId || courses[0]?.id || "crs-ds");
      fd.append("sourceType", uType);
      fd.append("preferredMode", "summary");
      if (uFileObj) fd.append("file", uFileObj);
      if (uRawText.trim()) fd.append("rawText", uRawText.trim());

      const res = await fetch("/api/youfo/analyze", { method: "POST", body: fd });
      const data = (await res.json()) as { lecture?: LectureItem; error?: string };
      if (!res.ok || !data.lecture) {
        setUError(data.error || (ar ? "تعذر تحليل المحاضرة." : "Failed to analyze lecture."));
        return;
      }

      const saveRes = await fetch("/api/admin/lectures", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lecture: data.lecture }),
      });
      const saveData = await saveRes.json();
      if (saveRes.ok && saveData.lectures) {
        setLectures(saveData.lectures);
        if (saveData.logs) setLogs(saveData.logs);
        applyServerSnapshot({ lectures: saveData.lectures });
      } else {
        setLectures((prev) => [data.lecture!, ...prev]);
      }

      addAnalyzedLecture(data.lecture);
      setUTitle("");
      setUFileObj(null);
      setURawText("");
      setUploadOpen(false);
      notify("ok", ar ? "تم تحليل وحفظ المحاضرة بنجاح! (حصة غير محدودة)" : "Lecture analyzed & saved!");
    } catch {
      setUError(ar ? "تعذر الاتصال بخدمة التحليل." : "Connection error.");
    } finally {
      setULoading(false);
    }
  };

  const handleCreatePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/payments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: payUserId || undefined,
        userName: payUserName || undefined,
        amountSar: Number(payAmount) || 0,
        method: payMethod,
        upgradeUser: payUpgrade,
      }),
    });
    const data = await res.json();
    if (!res.ok) return notify("err", data.error || "Error");
    setPayments(data.payments);
    if (data.users) setUsers(data.users);
    if (data.logs) setLogs(data.logs);
    applyServerSnapshot({ payments: data.payments, users: data.users });
    setPayUserId("");
    setPayUserName("");
    setAddPayOpen(false);
    notify("ok", ar ? "تم تسجيل العملية المالية" : "Payment recorded");
  };

  const togglePaymentStatus = async (id: string) => {
    const res = await fetch("/api/admin/payments", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    const data = await res.json();
    if (!res.ok) return notify("err", data.error || "Error");
    setPayments(data.payments);
    if (data.logs) setLogs(data.logs);
    applyServerSnapshot({ payments: data.payments });
    notify("ok", ar ? "تم تحديث حالة الدفعة" : "Payment updated");
  };

  const deletePayment = async (id: string) => {
    const res = await fetch(`/api/admin/payments?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) return notify("err", data.error || "Error");
    setPayments(data.payments);
    if (data.logs) setLogs(data.logs);
    applyServerSnapshot({ payments: data.payments });
    notify("ok", ar ? "تم حذف العملية" : "Payment deleted");
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        freeDailyLimit: Number(freeLimit) || 5,
        proDailyLimit: Number(proLimit) || 100,
        proPriceSar: Number(proPrice) || 29,
        pdfProOnly: pdfOnly,
        allowRegistration: allowReg,
        maintenanceMode: maintenance,
        announcement,
      }),
    });
    const data = await res.json();
    if (!res.ok) return notify("err", data.error || "Error");
    if (data.settings) {
      syncSettingsFields(data.settings);
      applyServerSnapshot({ settings: data.settings });
    }
    if (data.logs) setLogs(data.logs);
    notify("ok", ar ? "تم حفظ الإعدادات على السيرفر" : "Settings saved to server");
  };

  const clearLogs = async () => {
    const res = await fetch("/api/admin/logs", { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) return notify("err", data.error || "Error");
    setLogs(data.logs ?? []);
    notify("ok", ar ? "تم مسح السجل" : "Logs cleared");
  };

  const exportBackup = () => {
    const blob = new Blob(
      [JSON.stringify({ users, courses, lectures, payments, logs, exportedAt: new Date().toISOString() }, null, 2)],
      { type: "application/json" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `youfo-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Hidden login gate (zero hints)
  if (!adminAuthed) {
    return (
      <main className="relative z-10 mx-auto flex min-h-[calc(100vh-140px)] max-w-md items-center px-4 py-12">
        <div className="card-surface w-full rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl brand-gradient text-white">
              <Lock className="h-5 w-5" />
            </div>
            <h1 className="font-display text-xl font-bold text-[var(--fg-primary)]">
              {ar ? "تسجيل دخول الإدارة" : "Administration Sign In"}
            </h1>
          </div>

          <form onSubmit={handleGateLogin} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
                {ar ? "اسم المستخدم" : "Username"}
              </label>
              <input
                type="text"
                dir="ltr"
                required
                autoComplete="username"
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                className="h-12 w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 px-4 text-sm text-[var(--fg-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
                {ar ? "كلمة المرور" : "Password"}
              </label>
              <input
                type="password"
                dir="ltr"
                required
                autoComplete="current-password"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                className="h-12 w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 px-4 text-sm text-[var(--fg-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
            </div>
            {loginErr && (
              <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs font-semibold text-rose-600 dark:text-rose-400">
                {loginErr}
              </div>
            )}
            <button
              type="submit"
              disabled={loginBusy}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl brand-gradient text-sm font-bold text-white disabled:opacity-60"
            >
              {loginBusy && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{ar ? "دخول" : "Sign In"}</span>
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="relative z-10 mx-auto w-full min-w-0 max-w-7xl px-3 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3 min-w-0">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl brand-gradient text-white shadow-lg">
            <Shield className="h-6 w-6" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-xl sm:text-3xl font-extrabold text-[var(--fg-primary)]">
                {ar ? "لوحة التحكم الكاملة" : "Admin Command Center"}
              </h1>
              <span className="rounded-full bg-teal-500/15 px-2.5 py-0.5 text-[10px] font-bold text-[var(--accent-primary)]">
                {adminUsername}
              </span>
            </div>
            <p className="mt-1 text-xs text-[var(--fg-secondary)]">
              {ar
                ? `متصل بالخادم (${health.platform}) • تخزين: ${storage.mode}`
                : `Connected (${health.platform}) • storage: ${storage.mode}`}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={openUploadModal}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl brand-gradient px-4 text-xs font-bold text-white shadow-sm"
          >
            <Upload className="h-4 w-4" />
            <span>{ar ? "رفع محاضرة" : "Upload Lecture"}</span>
          </button>
          <button
            type="button"
            onClick={() => void loadOverview()}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl subtle-surface px-3.5 text-xs font-semibold text-[var(--fg-primary)]"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            <span>{ar ? "تحديث" : "Refresh"}</span>
          </button>
          <button
            type="button"
            onClick={exportBackup}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl subtle-surface px-3.5 text-xs font-semibold text-[var(--fg-primary)]"
          >
            <Download className="h-4 w-4" />
            <span>{ar ? "نسخة JSON" : "Export"}</span>
          </button>
          <button
            type="button"
            onClick={() => void adminLogoutBackend()}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 text-xs font-semibold text-rose-600 dark:text-rose-400"
          >
            <LogOut className="h-4 w-4" />
            <span>{ar ? "خروج" : "Logout"}</span>
          </button>
        </div>
      </div>

      {toast && (
        <div
          className={`flex items-center gap-2 rounded-2xl border px-4 py-3 text-xs font-semibold ${
            toast.type === "ok"
              ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : "border-rose-500/35 bg-rose-500/10 text-rose-700 dark:text-rose-300"
          }`}
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{toast.msg}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 overscroll-x-contain">
        {[
          { id: "overview" as const, label: ar ? "نظرة عامة" : "Overview", Icon: LayoutDashboard },
          { id: "users" as const, label: `${t.admin.tabs.users} (${users.length})`, Icon: Users },
          { id: "content" as const, label: ar ? "المواد والمحاضرات" : "Content", Icon: BookOpen },
          { id: "payments" as const, label: t.admin.tabs.payments, Icon: CreditCard },
          { id: "settings" as const, label: t.admin.tabs.settings, Icon: Settings },
          { id: "logs" as const, label: ar ? "السجل" : "Audit Log", Icon: Activity },
        ].map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`inline-flex shrink-0 min-h-[42px] items-center gap-1.5 rounded-xl px-4 text-xs font-semibold transition-colors ${
              tab === id ? "brand-gradient text-white shadow-sm" : "subtle-surface text-[var(--fg-secondary)]"
            }`}
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* OVERVIEW */}
      {tab === "overview" && (
        <div className="space-y-5">
          <section className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            {[
              { label: t.admin.kpiUsers, value: users.length, color: "text-[var(--fg-primary)]" },
              { label: t.admin.kpiPro, value: proCount, color: "text-amber-500" },
              { label: ar ? "المواد الدراسية" : "Courses", value: courses.length, color: "text-sky-500" },
              { label: ar ? "المحاضرات" : "Lectures", value: lectures.length, color: "text-[var(--accent-primary)]" },
              { label: t.admin.kpiAiOps, value: aiOpsToday, color: "text-[var(--fg-primary)]" },
              { label: t.admin.kpiRevenue, value: `${totalRevenue} ${ar ? "ر.س" : "SAR"}`, color: "text-emerald-500" },
            ].map((kpi) => (
              <div key={kpi.label} className="card-surface rounded-2xl p-4 sm:p-5">
                <div className="text-[11px] font-medium text-[var(--fg-muted)]">{kpi.label}</div>
                <div className={`mt-1.5 font-display text-2xl sm:text-3xl font-extrabold tabular-nums ${kpi.color}`}>
                  {kpi.value}
                </div>
              </div>
            ))}
          </section>

          <section className="grid gap-4 lg:grid-cols-2">
            <div className="card-surface rounded-3xl p-5 space-y-3">
              <div className="flex items-center gap-2 font-display text-sm font-bold text-[var(--fg-primary)]">
                <Server className="h-4 w-4 text-[var(--accent-primary)]" />
                <span>{ar ? "حالة الخادم والمنصة" : "System Health"}</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl subtle-surface p-3">
                  <div className="text-[var(--fg-muted)]">{ar ? "البيئة" : "Platform"}</div>
                  <div className="mt-1 font-bold uppercase text-[var(--fg-primary)]">{health.platform}</div>
                </div>
                <div className="rounded-xl subtle-surface p-3">
                  <div className="text-[var(--fg-muted)]">{ar ? "خدمة التحليل" : "Analysis API"}</div>
                  <div className={`mt-1 font-bold ${health.aiConfigured ? "text-emerald-500" : "text-amber-500"}`}>
                    {health.aiConfigured ? (ar ? "متصلة ✅" : "Connected") : (ar ? "غير مفعّلة" : "Missing key")}
                  </div>
                </div>
                <div className="rounded-xl subtle-surface p-3">
                  <div className="text-[var(--fg-muted)]">{ar ? "وضع الصيانة" : "Maintenance"}</div>
                  <div className={`mt-1 font-bold ${maintenance ? "text-amber-500" : "text-emerald-500"}`}>
                    {maintenance ? (ar ? "مفعّل ⚠️" : "ON") : (ar ? "متاح للجميع" : "OFF")}
                  </div>
                </div>
                <div className="rounded-xl subtle-surface p-3">
                  <div className="text-[var(--fg-muted)]">{ar ? "حسابات موقوفة" : "Suspended"}</div>
                  <div className="mt-1 font-bold text-[var(--fg-primary)] tabular-nums">{suspendedCount}</div>
                </div>
              </div>
            </div>

            <div className="card-surface rounded-3xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold text-[var(--fg-primary)]">
                  {ar ? "آخر العمليات" : "Recent Activity"}
                </span>
                <button type="button" onClick={() => setTab("logs")} className="text-xs font-semibold text-[var(--accent-primary)]">
                  {ar ? "عرض الكل" : "View all"}
                </button>
              </div>
              <div className="space-y-2">
                {logs.slice(0, 5).map((l) => (
                  <div key={l.id} className="flex items-center justify-between gap-2 rounded-xl subtle-surface px-3 py-2 text-xs">
                    <span className="truncate font-medium text-[var(--fg-primary)]">{l.target}</span>
                    <span className="shrink-0 font-mono text-[10px] text-[var(--fg-muted)]">{l.action}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* USERS */}
      {tab === "users" && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 min-w-0">
              <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--fg-muted)]" />
              <input
                type="text"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                placeholder={ar ? "ابحث بالاسم أو الإيميل أو التخصص..." : "Search name, email, or major..."}
                className="h-11 w-full rounded-xl subtle-surface ps-10 pe-4 text-xs sm:text-sm text-[var(--fg-primary)] focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={() => setAddUserOpen(true)}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl brand-gradient px-4 text-xs font-bold text-white"
            >
              <UserPlus className="h-4 w-4" />
              <span>{ar ? "إضافة مستخدم" : "Add User"}</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(["all", "pro", "free", "suspended"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setUserFilter(f)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                  userFilter === f ? "brand-gradient text-white" : "subtle-surface text-[var(--fg-secondary)]"
                }`}
              >
                {f === "all"
                  ? ar ? "الكل" : "All"
                  : f === "pro"
                    ? "Pro"
                    : f === "free"
                      ? ar ? "مجاني" : "Free"
                      : ar ? "موقوف" : "Suspended"}
              </button>
            ))}
          </div>

          <div className="card-surface overflow-hidden rounded-3xl">
            <div className="overflow-x-auto overscroll-contain">
              <table className="w-full min-w-[740px] text-start text-xs">
                <thead className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--fg-muted)]">
                  <tr>
                    <th className="px-4 py-3 text-start font-semibold">{ar ? "المستخدم" : "User"}</th>
                    <th className="px-4 py-3 text-start font-semibold">{ar ? "الدور" : "Role"}</th>
                    <th className="px-4 py-3 text-start font-semibold">{ar ? "الباقة" : "Plan"}</th>
                    <th className="px-4 py-3 text-start font-semibold">{ar ? "الاستخدام" : "Quota"}</th>
                    <th className="px-4 py-3 text-start font-semibold">{ar ? "الحالة" : "Status"}</th>
                    <th className="px-4 py-3 text-end font-semibold">{ar ? "إجراءات" : "Actions"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)]">
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className={busyId === u.id ? "opacity-60" : "hover:bg-[var(--bg-subtle)]/40"}>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-[var(--fg-primary)]">{u.name}</div>
                        <div className="text-[11px] text-[var(--fg-muted)]" dir="ltr">{u.email}</div>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() =>
                            void mutateUser(u.id, {
                              patch: { role: u.role === "admin" ? "student" : "admin" },
                            })
                          }
                          className="rounded-lg subtle-surface px-2.5 py-1 text-[10px] font-bold text-[var(--fg-secondary)]"
                        >
                          {t.roles[u.role]}
                        </button>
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
                          {u.status === "active" ? (ar ? "نشط" : "Active") : (ar ? "موقوف" : "Suspended")}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => void mutateUser(u.id, { action: "togglePlan" })}
                            className="rounded-lg subtle-surface px-2.5 py-1.5 text-[10px] font-semibold text-[var(--fg-primary)]"
                          >
                            {t.admin.togglePlan}
                          </button>
                          <button
                            type="button"
                            onClick={() => void mutateUser(u.id, { action: "resetQuota" })}
                            className="inline-flex items-center gap-1 rounded-lg subtle-surface px-2.5 py-1.5 text-[10px] font-semibold text-[var(--accent-primary)]"
                          >
                            <RotateCcw className="h-3 w-3" />
                            {t.admin.resetQuota}
                          </button>
                          <button
                            type="button"
                            onClick={() => void mutateUser(u.id, { action: "toggleStatus" })}
                            className="rounded-lg subtle-surface px-2.5 py-1.5 text-[10px] font-semibold text-[var(--fg-secondary)]"
                          >
                            {t.admin.toggleStatus}
                          </button>
                          <button
                            type="button"
                            onClick={() => void deleteUser(u.id)}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500/20"
                            aria-label="Delete user"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* CONTENT: COURSES & LECTURES */}
      {tab === "content" && (
        <section className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-[var(--fg-primary)]">
                {ar ? `المواد الدراسية (${courses.length})` : `Courses (${courses.length})`}
              </h2>
              <button
                type="button"
                onClick={() => setAddCourseOpen(true)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl brand-gradient px-4 text-xs font-bold text-white"
              >
                <FolderPlus className="h-4 w-4" />
                <span>{ar ? "إضافة مادة" : "Add Course"}</span>
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((c) => (
                <div key={c.id} className="card-surface flex items-center justify-between gap-3 rounded-2xl p-4">
                  <div className="min-w-0">
                    <span
                      className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white"
                      style={{ backgroundColor: c.color }}
                    >
                      {c.code}
                    </span>
                    <div className="mt-1.5 truncate text-sm font-bold text-[var(--fg-primary)]">{c.title[locale]}</div>
                    <div className="truncate text-[11px] text-[var(--fg-muted)]">{c.instructor[locale]}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void deleteCourse(c.id)}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-500/10 text-rose-500"
                    aria-label="Delete course"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-[var(--fg-primary)]">
                {ar ? `المحاضرات (${lectures.length})` : `Lectures (${lectures.length})`}
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={lectureSearch}
                  onChange={(e) => setLectureSearch(e.target.value)}
                  placeholder={ar ? "بحث في المحاضرات..." : "Search lectures..."}
                  className="h-10 w-full sm:w-56 rounded-xl subtle-surface px-3.5 text-xs text-[var(--fg-primary)] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={openUploadModal}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl brand-gradient px-4 text-xs font-bold text-white"
                >
                  <Upload className="h-4 w-4" />
                  <span>{ar ? "رفع وتحليل محاضرة" : "Upload & Analyze"}</span>
                </button>
              </div>
            </div>
            <div className="grid gap-2.5">
              {filteredLectures.map((l) => (
                <div key={l.id} className="card-surface flex items-center justify-between gap-3 rounded-2xl p-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                      <FileText className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold text-[var(--fg-primary)]">{l.title[locale]}</div>
                      <div className="truncate text-[11px] text-[var(--fg-muted)]">
                        {l.sourceType} • {l.fileName} • {l.durationOrPages}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => openLecture(l.id)}
                      className="inline-flex h-9 items-center gap-1 rounded-xl subtle-surface px-3 text-[11px] font-semibold text-[var(--accent-primary)]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">{ar ? "فتح" : "Open"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void deleteLecture(l.id)}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-500/10 text-rose-500"
                      aria-label="Delete lecture"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PAYMENTS */}
      {tab === "payments" && (
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="text-sm font-bold text-[var(--fg-primary)]">
              {ar ? `إجمالي المدفوع: ${totalRevenue} ر.س` : `Total Revenue: ${totalRevenue} SAR`}
            </div>
            <button
              type="button"
              onClick={() => setAddPayOpen(true)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl brand-gradient px-4 text-xs font-bold text-white"
            >
              <Plus className="h-4 w-4" />
              <span>{ar ? "تسجيل دفعة" : "Add Payment"}</span>
            </button>
          </div>
          <div className="card-surface overflow-hidden rounded-3xl">
            <div className="overflow-x-auto overscroll-contain">
              <table className="w-full min-w-[620px] text-start text-xs">
                <thead className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--fg-muted)]">
                  <tr>
                    <th className="px-4 py-3 text-start font-semibold">ID</th>
                    <th className="px-4 py-3 text-start font-semibold">{ar ? "المشترك" : "Subscriber"}</th>
                    <th className="px-4 py-3 text-start font-semibold">{ar ? "الطريقة" : "Method"}</th>
                    <th className="px-4 py-3 text-start font-semibold">{ar ? "المبلغ" : "Amount"}</th>
                    <th className="px-4 py-3 text-start font-semibold">{ar ? "الحالة" : "Status"}</th>
                    <th className="px-4 py-3 text-end font-semibold">{ar ? "إجراءات" : "Actions"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)]">
                  {payments.map((p) => (
                    <tr key={p.id}>
                      <td className="px-4 py-3 font-mono font-semibold text-[var(--fg-primary)]">{p.id}</td>
                      <td className="px-4 py-3 text-[var(--fg-primary)]">{p.userName}</td>
                      <td className="px-4 py-3 text-[var(--fg-secondary)]">{p.method}</td>
                      <td className="px-4 py-3 font-mono font-bold text-emerald-500 tabular-nums">
                        {p.amountSar} {ar ? "ر.س" : "SAR"}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                            p.status === "paid"
                              ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                              : "bg-rose-500/15 text-rose-600 dark:text-rose-400"
                          }`}
                        >
                          {p.status === "paid" ? (ar ? "مدفوع" : "Paid") : (ar ? "مسترجع" : "Refunded")}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => void togglePaymentStatus(p.id)}
                            className="rounded-lg subtle-surface px-2.5 py-1.5 text-[10px] font-semibold text-[var(--fg-primary)]"
                          >
                            {p.status === "paid" ? (ar ? "استرجاع" : "Refund") : (ar ? "تأكيد" : "Mark Paid")}
                          </button>
                          <button
                            type="button"
                            onClick={() => void deletePayment(p.id)}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-rose-500/10 text-rose-500"
                            aria-label="Delete payment"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* SETTINGS */}
      {tab === "settings" && (
        <section className="card-surface max-w-2xl rounded-3xl p-5 sm:p-8">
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
                  min={1}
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
                  min={0}
                  value={proPrice}
                  onChange={(e) => setProPrice(Number(e.target.value))}
                  className="h-11 w-full rounded-xl subtle-surface px-3 text-sm font-mono text-[var(--fg-primary)] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[var(--fg-secondary)]">
                <Megaphone className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                <span>{ar ? "شريط إعلان عام لجميع المستخدمين (اتركه فارغاً لإخفائه)" : "Global Announcement Banner"}</span>
              </label>
              <input
                type="text"
                value={announcement}
                onChange={(e) => setAnnouncement(e.target.value)}
                placeholder={ar ? "مثال: عرض الاختبارات النهائية — خصم 30% على Pro!" : "e.g. Finals promo — 30% off Pro!"}
                className="h-11 w-full rounded-xl subtle-surface px-3.5 text-xs sm:text-sm text-[var(--fg-primary)] focus:outline-none"
              />
            </div>

            <label className="flex items-center justify-between rounded-xl subtle-surface px-4 py-3 text-xs font-semibold text-[var(--fg-primary)] cursor-pointer">
              <span>{t.admin.pdfGateLabel}</span>
              <input type="checkbox" checked={pdfOnly} onChange={(e) => setPdfOnly(e.target.checked)} className="h-4 w-4 accent-teal-600" />
            </label>

            <label className="flex items-center justify-between rounded-xl subtle-surface px-4 py-3 text-xs font-semibold text-[var(--fg-primary)] cursor-pointer">
              <span>{t.admin.allowRegLabel}</span>
              <input type="checkbox" checked={allowReg} onChange={(e) => setAllowReg(e.target.checked)} className="h-4 w-4 accent-teal-600" />
            </label>

            <label className="flex items-center justify-between rounded-xl border border-amber-500/30 bg-amber-500/8 px-4 py-3 text-xs font-semibold text-amber-700 dark:text-amber-300 cursor-pointer">
              <span className="inline-flex items-center gap-2">
                <Wrench className="h-4 w-4" />
                {ar ? "تفعيل وضع الصيانة (يُخفي الموقع عن الزوار مؤقتاً)" : "Enable Maintenance Mode"}
              </span>
              <input type="checkbox" checked={maintenance} onChange={(e) => setMaintenance(e.target.checked)} className="h-4 w-4 accent-amber-500" />
            </label>

            <button type="submit" className="min-h-[46px] rounded-xl brand-gradient px-6 text-sm font-bold text-white shadow-sm">
              {t.admin.saveSettings}
            </button>
          </form>
        </section>
      )}

      {/* LOGS */}
      {tab === "logs" && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-[var(--fg-primary)]">
              {ar ? `سجل العمليات (${logs.length})` : `Audit Log (${logs.length})`}
            </span>
            <button
              type="button"
              onClick={() => void clearLogs()}
              className="rounded-xl bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-500"
            >
              {ar ? "مسح السجل" : "Clear Logs"}
            </button>
          </div>
          <div className="card-surface divide-y divide-[var(--border-hairline)] overflow-hidden rounded-3xl">
            {logs.map((l) => (
              <div key={l.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-4 py-3 text-xs">
                <div className="min-w-0">
                  <span className="font-mono text-[10px] font-bold text-[var(--accent-primary)] me-2">{l.action}</span>
                  <span className="font-medium text-[var(--fg-primary)]">{l.target}</span>
                </div>
                <div className="shrink-0 font-mono text-[10px] text-[var(--fg-muted)]">
                  {l.actor} • {new Date(l.at).toLocaleString(ar ? "ar-SA" : "en-US")}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* MODAL: ADD USER */}
      <ModalPortal open={addUserOpen} onClose={() => setAddUserOpen(false)} title={ar ? "إضافة مستخدم جديد" : "Add User"}>
        <form onSubmit={handleCreateUser} className="space-y-3.5">
          <input required value={newName} onChange={(e) => setNewName(e.target.value)} placeholder={ar ? "الاسم الكامل" : "Full name"} className="h-11 w-full rounded-xl subtle-surface px-3.5 text-sm text-[var(--fg-primary)] focus:outline-none" />
          <input required type="email" dir="ltr" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} placeholder="user@university.edu.sa" className="h-11 w-full rounded-xl subtle-surface px-3.5 text-sm text-[var(--fg-primary)] focus:outline-none" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input value={newMajor} onChange={(e) => setNewMajor(e.target.value)} placeholder={ar ? "التخصص" : "Major"} className="h-11 w-full rounded-xl subtle-surface px-3.5 text-xs text-[var(--fg-primary)] focus:outline-none" />
            <input value={newLevel} onChange={(e) => setNewLevel(e.target.value)} placeholder={ar ? "المستوى" : "Level"} className="h-11 w-full rounded-xl subtle-surface px-3.5 text-xs text-[var(--fg-primary)] focus:outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <select value={newPlan} onChange={(e) => setNewPlan(e.target.value as PlanTier)} className="h-11 w-full rounded-xl subtle-surface px-3 text-xs text-[var(--fg-primary)] focus:outline-none">
              <option value="free">{ar ? "مجاني" : "Free"}</option>
              <option value="pro">Pro</option>
            </select>
            <select value={newRole} onChange={(e) => setNewRole(e.target.value as UserRole)} className="h-11 w-full rounded-xl subtle-surface px-3 text-xs text-[var(--fg-primary)] focus:outline-none">
              <option value="student">{ar ? "طالب" : "Student"}</option>
              <option value="admin">{ar ? "أدمن" : "Admin"}</option>
            </select>
          </div>
          <button type="submit" className="h-11 w-full rounded-xl brand-gradient text-sm font-bold text-white">
            {ar ? "حفظ المستخدم" : "Save User"}
          </button>
        </form>
      </ModalPortal>

      {/* MODAL: ADD COURSE */}
      <ModalPortal open={addCourseOpen} onClose={() => setAddCourseOpen(false)} title={ar ? "إضافة مادة دراسية" : "Add Course"}>
        <form onSubmit={handleCreateCourse} className="space-y-3.5">
          <input required value={courseTitle} onChange={(e) => setCourseTitle(e.target.value)} placeholder={ar ? "اسم المادة" : "Course name"} className="h-11 w-full rounded-xl subtle-surface px-3.5 text-sm text-[var(--fg-primary)] focus:outline-none" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input dir="ltr" value={courseCode} onChange={(e) => setCourseCode(e.target.value)} placeholder="CS305" className="h-11 w-full rounded-xl subtle-surface px-3.5 text-sm text-[var(--fg-primary)] focus:outline-none" />
            <input value={courseInst} onChange={(e) => setCourseInst(e.target.value)} placeholder={ar ? "أستاذ المادة" : "Instructor"} className="h-11 w-full rounded-xl subtle-surface px-3.5 text-sm text-[var(--fg-primary)] focus:outline-none" />
          </div>
          <button type="submit" className="h-11 w-full rounded-xl brand-gradient text-sm font-bold text-white">
            {ar ? "حفظ المادة" : "Save Course"}
          </button>
        </form>
      </ModalPortal>

      {/* MODAL: UPLOAD & ANALYZE LECTURE (UNLIMITED FOR ADMIN) */}
      <ModalPortal open={uploadOpen} onClose={() => !uLoading && setUploadOpen(false)} title={ar ? "رفع وتحليل محاضرة (حصة غير محدودة)" : "Upload & Analyze Lecture (Unlimited)"}>
        <form onSubmit={handleAdminUploadLecture} className="space-y-4 min-w-0">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
              {ar ? "عنوان المحاضرة" : "Lecture Title"}
            </label>
            <input
              required
              value={uTitle}
              onChange={(e) => setUTitle(e.target.value)}
              placeholder={ar ? "مثال: مقدمة في الذكاء وهياكل البيانات" : "e.g. Intro to Data Structures"}
              className="h-12 w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 px-4 text-sm text-[var(--fg-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
                {ar ? "المادة الدراسية" : "Course"}
              </label>
              <select
                value={uCourseId}
                onChange={(e) => setUCourseId(e.target.value)}
                className="h-12 w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 px-3 text-xs sm:text-sm text-[var(--fg-primary)] focus:outline-none"
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.code} — {c.title[locale]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
                {ar ? "نوع الملف" : "File Type"}
              </label>
              <select
                value={uType}
                onChange={(e) => setUType(e.target.value as "PDF" | "PPT" | "VIDEO")}
                className="h-12 w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 px-3 text-xs sm:text-sm text-[var(--fg-primary)] focus:outline-none"
              >
                <option value="PDF">PDF</option>
                <option value="PPT">PPT / PPTX</option>
                <option value="VIDEO">VIDEO (MP4)</option>
              </select>
            </div>
          </div>

          <label
            className={`flex min-h-[116px] w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-4 text-center transition-colors ${
              uFileObj
                ? "border-emerald-500/50 bg-emerald-500/8"
                : "border-[var(--border-strong)] bg-[var(--bg-subtle)]/40 hover:border-[var(--accent-primary)]"
            }`}
          >
            <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${uFileObj ? "bg-emerald-500/15 text-emerald-500" : "bg-[var(--accent-soft)] text-[var(--accent-primary)]"}`}>
              {uFileObj ? <CheckCircle2 className="h-5 w-5" /> : <CloudUpload className="h-5 w-5" />}
            </span>
            <span className="max-w-full truncate px-2 text-xs sm:text-sm font-bold text-[var(--fg-primary)]">
              {uFileObj ? uFileObj.name : ar ? "اضغط واختر ملف المحاضرة" : "Tap to choose lecture file"}
            </span>
            <span className="text-[11px] text-[var(--fg-muted)]">PDF • PPTX • MP4 • MP3 • TXT</span>
            <input
              type="file"
              accept=".pdf,.ppt,.pptx,.txt,.md,.mp4,.mov,.mp3"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) {
                  setUFileObj(f);
                  if (!uTitle) setUTitle(f.name.replace(/\.(pdf|ppt|pptx|txt|md|mp4|mov|mp3)$/i, ""));
                  const lower = f.name.toLowerCase();
                  if (lower.endsWith(".ppt") || lower.endsWith(".pptx")) setUType("PPT");
                  else if (lower.endsWith(".mp4") || lower.endsWith(".mov") || lower.endsWith(".mp3")) setUType("VIDEO");
                  else setUType("PDF");
                }
              }}
              className="sr-only"
            />
          </label>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[var(--fg-secondary)]">
              {ar ? "أو الصق نص المحاضرة مباشرة:" : "Or paste lecture text directly:"}
            </label>
            <textarea
              rows={4}
              value={uRawText}
              onChange={(e) => setURawText(e.target.value)}
              placeholder={ar ? "الصق النص أو السلايدات هنا..." : "Paste lecture text here..."}
              className="w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 p-3.5 text-xs sm:text-sm text-[var(--fg-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
            />
          </div>

          {uError && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs font-semibold text-rose-600 dark:text-rose-400">
              {uError}
            </div>
          )}

          <button
            type="submit"
            disabled={uLoading}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl brand-gradient text-sm font-bold text-white disabled:opacity-60"
          >
            {uLoading && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>{uLoading ? (ar ? "جاري التحليل الشامل مع يوفو..." : "Analyzing...") : (ar ? "ابدأ التحليل والحفظ" : "Analyze & Save")}</span>
          </button>
        </form>
      </ModalPortal>

      {/* MODAL: ADD PAYMENT */}
      <ModalPortal open={addPayOpen} onClose={() => setAddPayOpen(false)} title={ar ? "تسجيل دفعة يدوياً" : "Add Manual Payment"}>
        <form onSubmit={handleCreatePayment} className="space-y-3.5">
          <select value={payUserId} onChange={(e) => setPayUserId(e.target.value)} className="h-11 w-full rounded-xl subtle-surface px-3 text-xs text-[var(--fg-primary)] focus:outline-none">
            <option value="">{ar ? "— اختر مستخدم مسجل أو اكتب الاسم تحت —" : "— Select user or type name below —"}</option>
            {users.map((u) => (
              <option key={u.id} value={u.id}>{u.name} ({u.email})</option>
            ))}
          </select>
          <input value={payUserName} onChange={(e) => setPayUserName(e.target.value)} placeholder={ar ? "اسم المشترك (اختياري إذا اخترت مستخدم)" : "Subscriber name"} className="h-11 w-full rounded-xl subtle-surface px-3.5 text-xs text-[var(--fg-primary)] focus:outline-none" />
          <div className="grid grid-cols-2 gap-3">
            <input type="number" min={0} value={payAmount} onChange={(e) => setPayAmount(Number(e.target.value))} className="h-11 w-full rounded-xl subtle-surface px-3 text-sm font-mono text-[var(--fg-primary)] focus:outline-none" />
            <select value={payMethod} onChange={(e) => setPayMethod(e.target.value as "Mada" | "Visa" | "Apple Pay")} className="h-11 w-full rounded-xl subtle-surface px-3 text-xs text-[var(--fg-primary)] focus:outline-none">
              <option value="Mada">Mada</option>
              <option value="Visa">Visa</option>
              <option value="Apple Pay">Apple Pay</option>
            </select>
          </div>
          <label className="flex items-center justify-between rounded-xl subtle-surface px-3.5 py-2.5 text-xs font-semibold text-[var(--fg-primary)]">
            <span>{ar ? "ترقية المستخدم إلى Pro تلقائياً" : "Auto-upgrade user to Pro"}</span>
            <input type="checkbox" checked={payUpgrade} onChange={(e) => setPayUpgrade(e.target.checked)} className="h-4 w-4 accent-teal-600" />
          </label>
          <button type="submit" className="h-11 w-full rounded-xl brand-gradient text-sm font-bold text-white">
            {ar ? "تسجيل الدفعة" : "Record Payment"}
          </button>
        </form>
      </ModalPortal>
    </main>
  );
}
