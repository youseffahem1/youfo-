import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/server/adminAuth";
import { getStorageInfo, readAdminDb } from "@/lib/server/adminStore";

export async function GET(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  const db = readAdminDb();
  const storage = getStorageInfo();

  return NextResponse.json({
    ok: true,
    ...db,
    storage,
    health: {
      aiConfigured: Boolean(
        process.env.GROQ_API_KEY || process.env.GEMINI_API_KEY || process.env.OPENROUTER_API_KEY
      ),
      nodeEnv: process.env.NODE_ENV || "development",
      platform: process.env.VERCEL ? "vercel" : process.env.RENDER ? "render" : "local",
    },
  });
}
