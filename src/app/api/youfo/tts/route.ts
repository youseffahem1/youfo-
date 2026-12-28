import { NextRequest, NextResponse } from "next/server";

export const maxDuration = 60;

async function generateRecapScript(
  title: string,
  summaryParagraph: string,
  summaryPoints: string[],
  locale: "ar" | "en"
): Promise<string> {
  const fallback =
    locale === "ar"
      ? `هلا والله! هذا التلخيص الصوتي السريع لمحاضرة ${title}. الزبدة هي: ${summaryParagraph.slice(0, 350)}. وأهم النقاط اللي لازم تمسكها للاختبار: ${summaryPoints.slice(0, 4).join(". ")}. وبالتوفيق، وفالك الفل مارك!`
      : `Welcome! Here is your final audio recap for ${title}. ${summaryParagraph.slice(0, 350)}. Key points: ${summaryPoints.slice(0, 4).join(". ")}.`;

  if (!process.env.GROQ_API_KEY) return fallback;

  const prompt =
    locale === "ar"
      ? `اكتب سكريبت تلخيص صوتي سريع، ممتع وطبيعي جداً باللهجة السعودية البيضاء (بين 220 و300 حرف فقط — جملتين إلى ثلاث جمل مركزة تعطي الزبدة كاملة للاختبار). بدون أي إيموجي أو نجوم أو أقواس أو ماركداون.

عنوان المحاضرة: ${title}
الملخص: ${summaryParagraph.slice(0, 900)}
أهم النقاط: ${summaryPoints.slice(0, 5).join(" | ")}`
      : `Write a crisp, punchy audio recap script (200-280 chars max, plain spoken text only, no markdown or emojis).

Title: ${title}
Summary: ${summaryParagraph.slice(0, 900)}
Key Points: ${summaryPoints.slice(0, 5).join(" | ")}`;

  try {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || "openai/gpt-oss-120b",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.55,
        max_tokens: 700,
      }),
    });
    if (res.ok) {
      const json = await res.json();
      const text = String(json.choices?.[0]?.message?.content || "")
        .replace(/<think>[\s\S]*?<\/think>/gi, "")
        .replace(/[*#_`~()[\]{}]/g, "")
        .replace(/[\u{1F300}-\u{1FAFF}]/gu, "")
        .trim();
      if (text.length >= 30) return text;
    }
  } catch {}

  return fallback;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      title?: string;
      summaryParagraph?: string;
      summaryPoints?: string[];
      locale?: "ar" | "en";
      voice?: "fahad" | "noura" | "sultan" | "lulwa";
    };

    const locale: "ar" | "en" = body.locale === "en" ? "en" : "ar";
    const title = (body.title || "").trim() || (locale === "ar" ? "المحاضرة" : "Lecture");
    const summaryParagraph = (body.summaryParagraph || "").trim();
    const summaryPoints = Array.isArray(body.summaryPoints) ? body.summaryPoints : [];
    const requestedVoice = body.voice || "fahad";

    const script = await generateRecapScript(title, summaryParagraph, summaryPoints, locale);

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json({
        ok: false,
        script,
        error: "مفتاح الخدمة غير مضاف على السيرفر.",
      }, { status: 503 });
    }

    const model = locale === "ar" ? "canopylabs/orpheus-arabic-saudi" : "canopylabs/orpheus-v1-english";
    const voice = locale === "ar" ? requestedVoice : "troy";

    const res = await fetch("https://api.groq.com/openai/v1/audio/speech", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model,
        input: script.slice(0, 320),
        voice,
        response_format: "wav",
      }),
    });

    if (res.ok) {
      const arrayBuf = await res.arrayBuffer();
      if (arrayBuf.byteLength > 200) {
        const contentType = res.headers.get("content-type") || "audio/wav";
        const base64 = Buffer.from(arrayBuf).toString("base64");
        return NextResponse.json({
          ok: true,
          script,
          audioBase64: base64,
          mimeType: contentType,
          voiceUsed: voice,
          fallbackSpeech: false,
        });
      }
    }

    const errText = await res.text().catch(() => "");
    if (errText.includes("model_terms_required")) {
      return NextResponse.json({
        ok: false,
        code: "TERMS_REQUIRED",
        termsUrl: "https://console.groq.com/playground?model=canopylabs%2Forpheus-arabic-saudi",
        script,
        error: "لتفعيل الصوت السعودي الحقيقي، اضغط رابط الموافقة على شروط الصوت مرة واحدة فقط.",
      }, { status: 400 });
    }

    if (res.status === 429 || errText.includes("rate_limit_exceeded")) {
      return NextResponse.json({
        ok: false,
        code: "RATE_LIMIT",
        script,
        error: "وصلت الحد اليومي المجاني للصوت السعودي (3,600 حرف/يوم) — يتجدد تلقائياً خلال ساعات، وتقدر تقرأ التلخيص المكتوب بالأسفل الحين!",
      }, { status: 429 });
    }

    return NextResponse.json({
      ok: false,
      script,
      error: "تعذر توليد الصوت السعودي حالياً — جرّب مرة ثانية.",
    }, { status: 502 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "تعذر إنشاء التلخيص الصوتي حالياً." },
      { status: 500 }
    );
  }
}
