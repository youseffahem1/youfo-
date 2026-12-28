import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, requireAdmin } from "@/lib/server/adminAuth";
import { appendLog, readAdminDb, writeAdminDb } from "@/lib/server/adminStore";
import type { SystemSettings } from "@/lib/types";

export async function GET() {
  const db = readAdminDb();
  return NextResponse.json({ ok: true, settings: db.settings });
}

export async function PATCH(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  const session = getAdminSession(req)!;
  try {
    const body = (await req.json()) as Partial<SystemSettings>;
    const db = readAdminDb();

    const next: SystemSettings = {
      freeDailyLimit:
        typeof body.freeDailyLimit === "number"
          ? Math.max(1, Math.min(1000, Math.round(body.freeDailyLimit)))
          : db.settings.freeDailyLimit,
      proDailyLimit:
        typeof body.proDailyLimit === "number"
          ? Math.max(1, Math.min(10000, Math.round(body.proDailyLimit)))
          : db.settings.proDailyLimit,
      proPriceSar:
        typeof body.proPriceSar === "number"
          ? Math.max(0, Math.min(9999, Math.round(body.proPriceSar)))
          : db.settings.proPriceSar,
      pdfProOnly:
        typeof body.pdfProOnly === "boolean" ? body.pdfProOnly : db.settings.pdfProOnly,
      allowRegistration:
        typeof body.allowRegistration === "boolean"
          ? body.allowRegistration
          : db.settings.allowRegistration,
      maintenanceMode:
        typeof body.maintenanceMode === "boolean"
          ? body.maintenanceMode
          : Boolean(db.settings.maintenanceMode),
      announcement:
        typeof body.announcement === "string"
          ? body.announcement.trim().slice(0, 280)
          : db.settings.announcement ?? "",
    };

    db.settings = next;
    appendLog(db, "SETTINGS_UPDATE", "تحديث إعدادات النظام والحدود", session.sub);
    writeAdminDb(db);

    return NextResponse.json({ ok: true, settings: next, logs: db.logs });
  } catch {
    return NextResponse.json({ ok: false, error: "تعذر تحديث الإعدادات." }, { status: 400 });
  }
}
