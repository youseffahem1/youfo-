import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, requireAdmin } from "@/lib/server/adminAuth";
import { appendLog, readAdminDb, writeAdminDb } from "@/lib/server/adminStore";
import type { PaymentRecord } from "@/lib/types";

export async function GET(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  const db = readAdminDb();
  return NextResponse.json({ ok: true, payments: db.payments });
}

export async function POST(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  const session = getAdminSession(req)!;

  try {
    const body = (await req.json()) as {
      userId?: string;
      userName?: string;
      amountSar?: number;
      method?: "Mada" | "Visa" | "Apple Pay";
      planName?: string;
      upgradeUser?: boolean;
    };
    const db = readAdminDb();
    const user = body.userId ? db.users.find((u) => u.id === body.userId) : undefined;
    const userName = (body.userName ?? user?.name ?? "").trim();
    if (!userName) {
      return NextResponse.json({ ok: false, error: "اسم المشترك مطلوب." }, { status: 400 });
    }

    const record: PaymentRecord = {
      id: `PAY-${Math.floor(1100 + Math.random() * 8800)}`,
      userId: user?.id ?? body.userId ?? "manual",
      userName,
      planName: body.planName || "Pro — شهري",
      amountSar: Math.max(0, Number(body.amountSar ?? db.settings.proPriceSar) || 0),
      method: body.method === "Visa" || body.method === "Apple Pay" ? body.method : "Mada",
      status: "paid",
      date: new Date().toISOString().slice(0, 10),
    };

    db.payments = [record, ...db.payments];
    if (body.upgradeUser !== false && user) {
      user.plan = "pro";
    }
    appendLog(db, "PAYMENT_CREATE", `${record.id} — ${record.userName} (${record.amountSar} ر.س)`, session.sub);
    writeAdminDb(db);

    return NextResponse.json({ ok: true, payment: record, payments: db.payments, users: db.users, logs: db.logs }, { status: 201 });
  } catch {
    return NextResponse.json({ ok: false, error: "تعذر إضافة العملية المالية." }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  const session = getAdminSession(req)!;

  try {
    const body = (await req.json()) as { id?: string; status?: "paid" | "refunded" };
    if (!body.id) return NextResponse.json({ ok: false, error: "المعرّف مفقود." }, { status: 400 });

    const db = readAdminDb();
    const target = db.payments.find((p) => p.id === body.id);
    if (!target) return NextResponse.json({ ok: false, error: "العملية غير موجودة." }, { status: 404 });

    target.status = body.status ?? (target.status === "paid" ? "refunded" : "paid");
    appendLog(db, `PAYMENT_${target.status.toUpperCase()}`, `${target.id} — ${target.userName}`, session.sub);
    writeAdminDb(db);

    return NextResponse.json({ ok: true, payment: target, payments: db.payments, logs: db.logs });
  } catch {
    return NextResponse.json({ ok: false, error: "تعذر تحديث العملية." }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  const session = getAdminSession(req)!;

  const url = new URL(req.url);
  const id = url.searchParams.get("id") || "";
  if (!id) return NextResponse.json({ ok: false, error: "المعرّف مفقود." }, { status: 400 });

  const db = readAdminDb();
  const target = db.payments.find((p) => p.id === id);
  if (!target) return NextResponse.json({ ok: false, error: "العملية غير موجودة." }, { status: 404 });

  db.payments = db.payments.filter((p) => p.id !== id);
  appendLog(db, "PAYMENT_DELETE", `${target.id} — ${target.userName}`, session.sub);
  writeAdminDb(db);

  return NextResponse.json({ ok: true, payments: db.payments, logs: db.logs });
}
