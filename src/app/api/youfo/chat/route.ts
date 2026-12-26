import { NextRequest, NextResponse } from "next/server";

const LM_STUDIO_BASE = (process.env.LM_STUDIO_URL || "http://127.0.0.1:1234").replace(/\/+$/, "");

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface ChatRequestBody {
  message: string;
  history?: ChatMessage[];
  lectureTitle?: string;
  lectureSummary?: string;
  styleLabel?: string;
  studentName?: string;
  studentGender?: "male" | "female";
  locale?: "ar" | "en";
}

function cleanOutput(raw: string): string {
  return raw.replace(/<think>[\s\S]*?<\/think>/gi, "").trim();
}

async function callOpenAICompatible(
  url: string,
  apiKey: string | null,
  model: string,
  messages: { role: string; content: string }[],
  timeoutMs = 25000
): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (apiKey) headers.Authorization = `Bearer ${apiKey}`;

    const res = await fetch(url, {
      method: "POST",
      headers,
      signal: controller.signal,
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.7,
        max_tokens: 550,
      }),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const text = cleanOutput(json.choices?.[0]?.message?.content || "");
    return text || null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function callGemini(
  apiKey: string,
  model: string,
  systemPrompt: string,
  history: ChatMessage[],
  message: string
): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25000);
  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const contents = [
      ...history.slice(-6).map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      })),
      { role: "user", parts: [{ text: message }] },
    ];

    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: { temperature: 0.7, maxOutputTokens: 550 },
      }),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const text = cleanOutput(
      json.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("") || ""
    );
    return text || null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ChatRequestBody;
    const {
      message,
      history = [],
      lectureTitle = "",
      lectureSummary = "",
      styleLabel = "",
      studentName = "",
      studentGender = "male",
      locale = "ar",
    } = body;

    if (!message || !message.trim()) {
      return NextResponse.json({ error: "Empty message" }, { status: 400 });
    }

    const isSara =
      studentName.trim().split(/\s+/)[0]?.replace(/ة/g, "ه").toLowerCase() === "ساره" ||
      ["sara", "sarah", "سارا"].includes(studentName.trim().split(/\s+/)[0]?.toLowerCase() || "");

    const addressAr = isSara
      ? `الطالبة اسمها «سارة» — رحّب بها بحفاوة وامدح ذوقها وذكاءها وهمتها بأسلوب سعودي راقي وخفيف ومحبب (مثلاً: يا سارة يا مبدعة، يا بطلة، تبارك الله عليكِ)، وخاطبها دائماً بصيغة المؤنث.`
      : studentName
        ? studentGender === "female"
          ? `خاطب الطالبة باسمها «${studentName}» وبصيغة المؤنث السعودية (مثل: يا بطلة، جاهزة، لكِ، تبشري).`
          : `خاطب الطالب باسمه «${studentName}» وبصيغة المذكر السعودية (مثل: يا بطل، جاهز، لك، أبشر).`
        : studentGender === "female"
          ? `خاطب الطالبة بصيغة المؤنث السعودية (مثل: يا بطلة، جاهزة، تبشري).`
          : `خاطب الطالب بصيغة المذكر السعودية (مثل: يا بطل، جاهز، أبشر).`;

    const systemPrompt =
      locale === "ar"
        ? `أنت «يوفو» — خوي الطالب الذكي للمذاكرة، تتكلم بلهجة سعودية طبيعية راقية وخفيفة ودمك خفيف ومحترم (ممنوع تماماً تذكر كلمة "groq" أو "gemini" أو "openai" أو "موديل" أو "ذكاء اصطناعي" أو "AI").
${addressAr}
أسلوب تعلم الطالب الحالي: ${styleLabel || "بصري"}.
المحاضرة الحالية: ${lectureTitle}.
ملخص المحاضرة: ${lectureSummary}.
جاوب بدقة وبناءً على محتوى المحاضرة بأسلوب منظم ومرتب بنقاط واضحة.`
        : `You are "Youfo" — a witty, friendly, crystal-clear smart study buddy. Never mention "Groq", "Gemini", "OpenAI", "AI", or "language model".
${studentName ? `Address the student as "${studentName}".` : ""}
Student's study style: ${styleLabel || "Visual"}.
Current lecture: ${lectureTitle}.
Lecture summary: ${lectureSummary}.
Answer strictly grounded in the lecture content, clearly and concisely.`;

    const messages = [
      { role: "system", content: systemPrompt },
      ...history.slice(-6).map((h) => ({ role: h.role, content: h.content })),
      { role: "user", content: message.trim() },
    ];

    // 1. Groq Free Tier (best speed for Vercel)
    if (process.env.GROQ_API_KEY) {
      const model = process.env.GROQ_MODEL || "openai/gpt-oss-120b";
      const reply = await callOpenAICompatible(
        "https://api.groq.com/openai/v1/chat/completions",
        process.env.GROQ_API_KEY,
        model,
        messages
      );
      if (reply) {
        return NextResponse.json({ online: true, provider: "groq", reply, model });
      }
    }

    // 2. Google Gemini Free Tier
    if (process.env.GEMINI_API_KEY) {
      const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
      const reply = await callGemini(
        process.env.GEMINI_API_KEY,
        model,
        systemPrompt,
        history,
        message.trim()
      );
      if (reply) {
        return NextResponse.json({ online: true, provider: "gemini", reply, model });
      }
    }

    // 3. OpenRouter Free Models
    if (process.env.OPENROUTER_API_KEY) {
      const model = process.env.OPENROUTER_MODEL || "meta-llama/llama-3.3-70b-instruct:free";
      const reply = await callOpenAICompatible(
        "https://openrouter.ai/api/v1/chat/completions",
        process.env.OPENROUTER_API_KEY,
        model,
        messages
      );
      if (reply) {
        return NextResponse.json({ online: true, provider: "openrouter", reply, model });
      }
    }

    // 4. Local LM Studio fallback (when running on developer PC)
    const statusCtrl = new AbortController();
    const statusTimer = setTimeout(() => statusCtrl.abort(), 1800);
    let localModel: string | null = null;
    try {
      const mRes = await fetch(`${LM_STUDIO_BASE}/v1/models`, {
        signal: statusCtrl.signal,
        cache: "no-store",
      });
      if (mRes.ok) {
        const mJson = (await mRes.json()) as { data?: { id: string }[] };
        const ids = (mJson.data || []).map((m) => m.id);
        localModel =
          ids.find((id) => id.toLowerCase().includes("qwen2.5-7b")) ||
          ids.find((id) => id.toLowerCase().includes("qwen")) ||
          ids[0] ||
          null;
      }
    } catch {
      localModel = null;
    } finally {
      clearTimeout(statusTimer);
    }

    if (localModel) {
      const reply = await callOpenAICompatible(
        `${LM_STUDIO_BASE}/v1/chat/completions`,
        null,
        localModel,
        messages,
        35000
      );
      if (reply) {
        return NextResponse.json({
          online: true,
          provider: "lmstudio",
          reply,
          model: localModel,
        });
      }
    }

    return NextResponse.json({ online: false, provider: null, reply: null, model: null });
  } catch {
    return NextResponse.json({ online: false, provider: null, reply: null, model: null });
  }
}
