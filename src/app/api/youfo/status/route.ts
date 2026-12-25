import { NextResponse } from "next/server";

const LM_STUDIO_BASE = (process.env.LM_STUDIO_URL || "http://127.0.0.1:1234").replace(/\/+$/, "");

export async function GET() {
  // 1. Check Cloud Free-Tier Providers (for Vercel deployment)
  if (process.env.GROQ_API_KEY) {
    return NextResponse.json({
      online: true,
      provider: "groq",
      models: [process.env.GROQ_MODEL || "llama-3.3-70b-versatile"],
      activeModel: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
    });
  }

  if (process.env.GEMINI_API_KEY) {
    return NextResponse.json({
      online: true,
      provider: "gemini",
      models: [process.env.GEMINI_MODEL || "gemini-2.0-flash"],
      activeModel: process.env.GEMINI_MODEL || "gemini-2.0-flash",
    });
  }

  if (process.env.OPENROUTER_API_KEY) {
    return NextResponse.json({
      online: true,
      provider: "openrouter",
      models: [process.env.OPENROUTER_MODEL || "meta-llama/llama-3.3-70b-instruct:free"],
      activeModel: process.env.OPENROUTER_MODEL || "meta-llama/llama-3.3-70b-instruct:free",
    });
  }

  // 2. Otherwise check Local LM Studio
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1800);
    const res = await fetch(`${LM_STUDIO_BASE}/v1/models`, {
      signal: controller.signal,
      cache: "no-store",
    });
    clearTimeout(timer);

    if (!res.ok) {
      return NextResponse.json({ online: false, provider: null, models: [], activeModel: null });
    }

    const data = (await res.json()) as { data?: { id: string }[] };
    const models = (data.data || []).map((m) => m.id);
    const preferred =
      models.find((id) => id.toLowerCase().includes("qwen2.5-7b")) ||
      models.find((id) => id.toLowerCase().includes("qwen")) ||
      models[0] ||
      null;

    return NextResponse.json({
      online: models.length > 0,
      provider: models.length > 0 ? "lmstudio" : null,
      models,
      activeModel: preferred,
    });
  } catch {
    return NextResponse.json({ online: false, provider: null, models: [], activeModel: null });
  }
}
