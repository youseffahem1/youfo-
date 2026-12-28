import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, requireAdmin } from "@/lib/server/adminAuth";
import { appendLog, readAdminDb, writeAdminDb } from "@/lib/server/adminStore";
import type { PlanTier, UserAccount, UserRole } from "@/lib/types";

export async function GET(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  const db = readAdminDb();
  return NextResponse.json({ ok: true, users: db.users });
}

export async function POST(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  const session = getAdminSession(req)!;

  try {
    const body = (await req.json()) as {
      name?: string;
      email?: string;
      role?: UserRole;
      plan?: PlanTier;
      major?: string;
      academicLevel?: string;
    };
    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim().toLowerCase();
    if (!name || !email) {
      return NextResponse.json({ ok: false, error: "الاسم والبريد مطلوبان." }, { status: 400 });
    }

    const db = readAdminDb();
    if (db.users.some((u) => u.email.toLowerCase() === email)) {
      return NextResponse.json({ ok: false, error: "البريد مسجل مسبقاً." }, { status: 409 });
    }

    const created: UserAccount = {
      id: `usr-${Date.now()}`,
      name,
      email,
      role: body.role === "admin" ? "admin" : "student",
      plan: body.plan === "pro" ? "pro" : "free",
      major: (body.major ?? "").trim() || "علوم الحاسب",
      academicLevel: (body.academicLevel ?? "").trim() || "المستوى الرابع",
      status: "active",
      aiUsedToday: 0,
      joinedAt: new Date().toISOString().slice(0, 10),
    };

    db.users = [created, ...db.users];
    appendLog(db, "USER_CREATE", `${created.name} (${created.email})`, session.sub);
    writeAdminDb(db);

    return NextResponse.json({ ok: true, user: created, users: db.users, logs: db.logs }, { status: 201 });
  } catch {
    return NextResponse.json({ ok: false, error: "تعذر إنشاء المستخدم." }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  const session = getAdminSession(req)!;

  try {
    const body = (await req.json()) as {
      id?: string;
      action?: "togglePlan" | "toggleStatus" | "resetQuota" | "update";
      patch?: Partial<Pick<UserAccount, "name" | "major" | "academicLevel" | "role" | "plan" | "status" | "aiUsedToday">>;
    };
    if (!body.id) {
      return NextResponse.json({ ok: false, error: "معرّف المستخدم مفقود." }, { status: 400 });
    }

    const db = readAdminDb();
    const target = db.users.find((u) => u.id === body.id);
    if (!target) {
      return NextResponse.json({ ok: false, error: "المستخدم غير موجود." }, { status: 404 });
    }

    let logAction = "USER_UPDATE";
    if (body.action === "togglePlan") {
      target.plan = target.plan === "pro" ? "free" : "pro";
      logAction = `PLAN_${target.plan.toUpperCase()}`;
    } else if (body.action === "toggleStatus") {
      target.status = target.status === "active" ? "suspended" : "active";
      logAction = `STATUS_${target.status.toUpperCase()}`;
    } else if (body.action === "resetQuota") {
      target.aiUsedToday = 0;
      logAction = "QUOTA_RESET";
    } else if (body.patch) {
      if (typeof body.patch.name === "string" && body.patch.name.trim()) target.name = body.patch.name.trim();
      if (typeof body.patch.major === "string") target.major = body.patch.major.trim();
      if (typeof body.patch.academicLevel === "string") target.academicLevel = body.patch.academicLevel.trim();
      if (body.patch.role === "admin" || body.patch.role === "student") target.role = body.patch.role;
      if (body.patch.plan === "free" || body.patch.plan === "pro") target.plan = body.patch.plan;
      if (body.patch.status === "active" || body.patch.status === "suspended") target.status = body.patch.status;
      if (typeof body.patch.aiUsedToday === "number") target.aiUsedToday = Math.max(0, Math.round(body.patch.aiUsedToday));
    }

    appendLog(db, logAction, `${target.name} (${target.email})`, session.sub);
    writeAdminDb(db);

    return NextResponse.json({ ok: true, user: target, users: db.users, logs: db.logs });
  } catch {
    return NextResponse.json({ ok: false, error: "تعذر تحديث المستخدم." }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  const session = getAdminSession(req)!;

  const url = new URL(req.url);
  let id = url.searchParams.get("id") || "";
  if (!id) {
    try {
      const body = (await req.json()) as { id?: string };
      id = body.id || "";
    } catch {}
  }
  if (!id) {
    return NextResponse.json({ ok: false, error: "معرّف المستخدم مفقود." }, { status: 400 });
  }

  const db = readAdminDb();
  const existing = db.users.find((u) => u.id === id);
  if (!existing) {
    return NextResponse.json({ ok: false, error: "المستخدم غير موجود." }, { status: 404 });
  }

  db.users = db.users.filter((u) => u.id !== id);
  appendLog(db, "USER_DELETE", `${existing.name} (${existing.email})`, session.sub);
  writeAdminDb(db);

  return NextResponse.json({ ok: true, users: db.users, logs: db.logs });
}
