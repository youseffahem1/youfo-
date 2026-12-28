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
      ? `هلا والله! هذا التلخيص الصوتي السريع والأخير لمحاضرة ${title}. ${summaryParagraph} وأهم النقاط اللي لازم تركز عليها للاختبار: ${summaryPoints.slice(0, 6).join(". ")}. وبس، الله يوفقك وتجيب الفل مارك!`
      : `Welcome! Here is your final audio recap for ${title}. ${summaryParagraph} The key points to remember are: ${summaryPoints.slice(0, 6).join(". ")}. You've got this!`;

  if (!process.env.GROQ_API_KEY) return fallback;

  const prompt =
    locale === "ar"
      ? `اكتب سكريبت بودكاست صوتي مشوّق وواضح ومرتب بلهجة سعودية خفيفة وراقية (بين 120 و220 كلمة) ليكون "التلخيص الأخير" لمحاضرة جامعية قبل الاختبار. بدون رموز أو إيموجي أو تنسيق ماركداون أو نجوم أو أقواس لأن النص سيُقرأ بصوت بشري مباشر.
ابدأ بترحيب حماسي قصير، ثم اشرح زبدة المحاضرة بسلاسة، ثم عدّد أهم النقاط التي تأتي في الاختبار، واختم بتشجيع خفيف.

عنوان المحاضرة: ${title}
الملخص: ${summaryParagraph}
أهم النقاط: ${summaryPoints.slice(0, 10).join(" | ")}`
      : `Write an engaging, clear audio podcast recap script (120-200 words) summarizing this university lecture right before an exam. Plain spoken text only — no markdown, no emojis, no bullets.

Title: ${title}
Summary: ${summaryParagraph}
Key Points: ${summaryPoints.slice(0, 10).join(" | ")}`;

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
        temperature: 0.5,
        max_tokens: 900,
      }),
    });
    if (res.ok) {
      const json = await res.json();
      const text = String(json.choices?.[0]?.message?.content || "")
        .replace(/<think>[\s\S]*?<\/think>/gi, "")
        .replace(/[*#_`~]/g, "")
        .trim();
      if (text.length >= 40) return text;
    }
  } catch {}

  return fallback;
}

async function synthesizeWithGroq(
  script: string,
  locale: "ar" | "en"
): Promise<{ audioBase64: string; mimeType: string; voiceModel: string } | null> {
  if (!process.env.GROQ_API_KEY) return null;

  const candidates =
    locale === "ar"
      ? [
          { model: "canopylabs/orpheus-arabic-saudi", voice: "fahad" },
          { model: "canopylabs/orpheus-arabic-saudi", voice: "noura" },
          { model: "playai-tts-arabic", voice: "Nasser-PlayAI" },
          { model: "playai-tts-arabic", voice: "Amira-PlayAI" },
        ]
      : [
          { model: "canopylabs/orpheus-v1-english", voice: "troy" },
          { model: "playai-tts", voice: "Fritz-PlayAI" },
        ];

  for (const c of candidates) {
    try {
      const res = await fetch("https://api.groq.com/openai/v1/audio/speech", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: c.model,
          input: script.slice(0, 3800),
          voice: c.voice,
          response_format: "wav",
        }),
      });
      if (res.ok) {
        const arrayBuf = await res.arrayBuffer();
        if (arrayBuf.byteLength > 200) {
          const contentType = res.headers.get("content-type") || "audio/wav";
          const base64 = Buffer.from(arrayBuf).toString("base64");
          return { audioBase64: base64, mimeType: contentType, voiceModel: c.model };
        }
      }
    } catch {}
  }

  return null;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      title?: string;
      summaryParagraph?: string;
      summaryPoints?: string[];
      locale?: "ar" | "en";
    };

    const locale: "ar" | "en" = body.locale === "en" ? "en" : "ar";
    const title = (body.title || "").trim() || (locale === "ar" ? "المحاضرة" : "Lecture");
    const summaryParagraph = (body.summaryParagraph || "").trim();
    const summaryPoints = Array.isArray(body.summaryPoints) ? body.summaryPoints : [];

    const script = await generateRecapScript(title, summaryParagraph, summaryPoints, locale);
    const audio = await synthesizeWithGroq(script, locale);

    if (audio) {
      return NextResponse.json({
        ok: true,
        script,
        audioBase64: audio.audioBase64,
        mimeType: audio.mimeType,
        fallbackSpeech: false,
      });
    }

    return NextResponse.json({
      ok: true,
      script,
      audioBase64: null,
      mimeType: null,
      fallbackSpeech: true,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "تعذر إنشاء التلخيص الصوتي حالياً." },
      { status: 500 }
    );
  }
}
