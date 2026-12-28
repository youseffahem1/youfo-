import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/server/adminAuth";

export async function GET(req: NextRequest) {
  const session = getAdminSession(req);
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 200 });
  }
  return NextResponse.json({ authenticated: true, username: session.sub }, { status: 200 });
}
