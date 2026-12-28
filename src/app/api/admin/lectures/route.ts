import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, requireAdmin } from "@/lib/server/adminAuth";
import { appendLog, readAdminDb, writeAdminDb } from "@/lib/server/adminStore";
import type { LectureItem } from "@/lib/types";

export async function GET(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  const db = readAdminDb();
  return NextResponse.json({ ok: true, lectures: db.lectures });
}

export async function POST(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  const session = getAdminSession(req)!;

  try {
    const body = (await req.json()) as { lecture?: LectureItem };
    if (!body.lecture || !body.lecture.id || !body.lecture.title?.ar) {
      return NextResponse.json({ ok: false, error: "بيانات المحاضرة غير مكتملة." }, { status: 400 });
    }
    const db = readAdminDb();
    db.lectures = [body.lecture, ...db.lectures.filter((l) => l.id !== body.lecture!.id)];
    appendLog(db, "LECTURE_UPLOAD", body.lecture.title.ar, session.sub);
    writeAdminDb(db);

    return NextResponse.json(
      { ok: true, lecture: body.lecture, lectures: db.lectures, logs: db.logs },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ ok: false, error: "تعذر حفظ المحاضرة." }, { status: 400 });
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
  const target = db.lectures.find((l) => l.id === id);
  if (!target) return NextResponse.json({ ok: false, error: "المحاضرة غير موجودة." }, { status: 404 });

  db.lectures = db.lectures.filter((l) => l.id !== id);
  appendLog(db, "LECTURE_DELETE", target.title.ar, session.sub);
  writeAdminDb(db);

  return NextResponse.json({ ok: true, lectures: db.lectures, logs: db.logs });
}
