import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, requireAdmin } from "@/lib/server/adminAuth";
import { appendLog, readAdminDb, writeAdminDb } from "@/lib/server/adminStore";
import type { CourseItem } from "@/lib/types";

export async function GET(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  const db = readAdminDb();
  return NextResponse.json({ ok: true, courses: db.courses });
}

export async function POST(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  const session = getAdminSession(req)!;

  try {
    const body = (await req.json()) as {
      code?: string;
      titleAr?: string;
      titleEn?: string;
      instructor?: string;
      color?: string;
    };
    const titleAr = (body.titleAr ?? "").trim();
    if (!titleAr) {
      return NextResponse.json({ ok: false, error: "اسم المادة مطلوب." }, { status: 400 });
    }

    const db = readAdminDb();
    const course: CourseItem = {
      id: `crs-${Date.now()}`,
      code: (body.code ?? "NEW101").trim().toUpperCase() || "NEW101",
      title: { ar: titleAr, en: (body.titleEn ?? titleAr).trim() || titleAr },
      instructor: {
        ar: (body.instructor ?? "أستاذ المادة").trim() || "أستاذ المادة",
        en: (body.instructor ?? "Instructor").trim() || "Instructor",
      },
      color: body.color || "#0F766E",
    };
    db.courses = [course, ...db.courses];
    appendLog(db, "COURSE_CREATE", `${course.code} — ${course.title.ar}`, session.sub);
    writeAdminDb(db);

    return NextResponse.json({ ok: true, course, courses: db.courses, logs: db.logs }, { status: 201 });
  } catch {
    return NextResponse.json({ ok: false, error: "تعذر إنشاء المادة." }, { status: 400 });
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
  const target = db.courses.find((c) => c.id === id);
  if (!target) return NextResponse.json({ ok: false, error: "المادة غير موجودة." }, { status: 404 });

  db.courses = db.courses.filter((c) => c.id !== id);
  db.lectures = db.lectures.filter((l) => l.courseId !== id);
  appendLog(db, "COURSE_DELETE", `${target.code} — ${target.title.ar}`, session.sub);
  writeAdminDb(db);

  return NextResponse.json({ ok: true, courses: db.courses, lectures: db.lectures, logs: db.logs });
}
