import { NextRequest, NextResponse } from "next/server";
import {
  attachAdminCookie,
  getAdminUsername,
  isAdminConfigured,
  verifyAdminCredentials,
} from "@/lib/server/adminAuth";
import { appendLog, readAdminDb, writeAdminDb } from "@/lib/server/adminStore";

export async function POST(req: NextRequest) {
  try {
    if (!isAdminConfigured()) {
      return NextResponse.json(
        {
          ok: false,
          error: "إعدادات الدخول غير مهيأة على السيرفر — أضف ADMIN_USERNAME و ADMIN_PASSWORD في متغيرات البيئة.",
        },
        { status: 503 }
      );
    }

    const body = (await req.json()) as { username?: string; password?: string };
    const username = typeof body.username === "string" ? body.username : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!verifyAdminCredentials(username, password)) {
      return NextResponse.json(
        { ok: false, error: "بيانات الدخول غير صحيحة." },
        { status: 401 }
      );
    }

    const adminUser = getAdminUsername();
    const db = readAdminDb();
    appendLog(db, "ADMIN_LOGIN", `تسجيل دخول المسؤول (${adminUser})`, adminUser);
    writeAdminDb(db);

    const res = NextResponse.json({ ok: true, username: adminUser });
    attachAdminCookie(res, adminUser);
    return res;
  } catch {
    return NextResponse.json({ ok: false, error: "طلب غير صالح." }, { status: 400 });
  }
}
