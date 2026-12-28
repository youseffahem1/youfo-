import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, requireAdmin } from "@/lib/server/adminAuth";
import { appendLog, readAdminDb, writeAdminDb } from "@/lib/server/adminStore";

export async function GET(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  const db = readAdminDb();
  return NextResponse.json({ ok: true, lectures: db.lectures });
}

export async function DELETE(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  const session = getAdminSession(req)!;

  const url = new URL(req.url);
  const id = url.searchParams.get("id") || "";
  if (!id) return NextResponse.json({ ok: false, error: "المعرّف مفقود." }, { status: 400 });

  const db = readAdminDb();
  const target = db.lectures.find((l) => l.id === id);
  if (!target) return NextResponse.json({ ok: false, error: "المحاضرة غير موجودة." }, { status: 404 });

  db.lectures = db.lectures.filter((l) => l.id !== id);
  appendLog(db, "LECTURE_DELETE", target.title.ar, session.sub);
  writeAdminDb(db);

  return NextResponse.json({ ok: true, lectures: db.lectures, logs: db.logs });
}
