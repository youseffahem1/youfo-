import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, requireAdmin } from "@/lib/server/adminAuth";
import { appendLog, readAdminDb, writeAdminDb } from "@/lib/server/adminStore";

export async function DELETE(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  const session = getAdminSession(req)!;

  const db = readAdminDb();
  db.logs = [];
  appendLog(db, "LOGS_CLEARED", "تم مسح سجل العمليات", session.sub);
  writeAdminDb(db);

  return NextResponse.json({ ok: true, logs: db.logs });
}
