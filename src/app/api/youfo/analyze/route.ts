import { NextRequest, NextResponse } from "next/server";
import JSZip from "jszip";
import { extractText } from "unpdf";
import type { LearningMode, LectureItem } from "@/lib/types";

const LM_STUDIO_BASE = (process.env.LM_STUDIO_URL || "http://127.0.0.1:1234").replace(/\/+$/, "");

export const maxDuration = 60;

async function extractPptxText(buffer: Uint8Array): Promise<string> {
  const zip = await JSZip.loadAsync(buffer);
  const slideFiles = Object.keys(zip.files)
    .filter((name) => /^ppt\/slides\/slide\d+\.xml$/i.test(name))
    .sort((a, b) => {
      const na = parseInt(a.match(/slide(\d+)\.xml/i)?.[1] || "0", 10);
      const nb = parseInt(b.match(/slide(\d+)\.xml/i)?.[1] || "0", 10);
      return na - nb;
    });

  const chunks: string[] = [];
  for (const name of slideFiles) {
    const xml = await zip.files[name].async("text");
    const texts = Array.from(xml.matchAll(/<a:t[^>]*>([\s\S]*?)<\/a:t>/g)).map((m) =>
      m[1]
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .trim()
    );
    const cleaned = texts.filter(Boolean).join(" ");
    if (cleaned) chunks.push(cleaned);
  }
  return chunks.join("\n\n");
}

function normalizeArabicPdfText(input: string): string {
  if (!/[\uFB50-\uFDFF\uFE70-\uFEFF]/.test(input)) return input;
  return input
    .split(/\r?\n/)
    .map((line) => {
      if (!/[\uFB50-\uFDFF\uFE70-\uFEFF]/.test(line)) return line;
      const tokens = line.trim().split(/(\s+)/);
      const out: string[] = [];
      for (const tok of tokens) {
        if (!tok.trim()) {
          out.push(tok);
          continue;
        }
        const hasAr = /[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(tok);
        if (!hasAr) {
          out.push(tok);
        } else {
          // Keep combining diacritics attached to their preceding base glyph after reversal
          const base = tok.normalize("NFKC");
          out.push(Array.from(base).reverse().join(""));
        }
      }
      return out
        .reverse()
        .join("")
        .replace(/[\uFB50-\uFDFF\uFE70-\uFEFF]/g, (ch) => ch.normalize("NFKC"))
        .replace(/ﻻ/g, "لا")
        .replace(/ﻷ/g, "لأ")
        .replace(/ﻹ/g, "لإ")
        .replace(/ﻵ/g, "لآ")
        .replace(/\s{2,}/g, " ")
        .trim();
    })
    .join("\n");
}

async function extractPdfText(buffer: Uint8Array): Promise<{ text: string; pages: number }> {
  const result = await extractText(buffer, { mergePages: true });
  const raw = Array.isArray(result.text) ? result.text.join("\n\n") : String(result.text || "");
  const cleaned = normalizeArabicPdfText(raw).trim();
  return { text: cleaned, pages: result.totalPages || 1 };
}

function buildFallbackLecture(
  title: string,
  courseId: string,
  sourceType: "PDF" | "PPT" | "VIDEO",
  fileName: string,
  durationOrPages: string,
  rawText: string,
  preferredMode: LearningMode
): LectureItem {
  const sentences = rawText
    .replace(/\s+/g, " ")
    .split(/(?<=[.!؟\n])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 20);

  const keyPoints = (sentences.length > 0 ? sentences.slice(0, 10) : [rawText.slice(0, 260)]).map(
    (s) => ({ ar: s.slice(0, 300), en: s.slice(0, 300) })
  );

  const summaryBody =
    sentences.slice(0, 9).join(" ") ||
    rawText.slice(0, 1600) ||
    "تم استخراج محتوى الملف بنجاح.";

  const paragraphs = rawText
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter((p) => p.length > 30)
    .slice(0, 6);

  const detailedSections = (paragraphs.length > 0 ? paragraphs : [summaryBody]).map((p, idx) => ({
    id: `sec-${idx + 1}`,
    heading: {
      ar: `القسم ${idx + 1} من المحاضرة`,
      en: `Section ${idx + 1}`,
    },
    body: { ar: p.slice(0, 1600), en: p.slice(0, 1600) },
  }));

  const cards = keyPoints.slice(0, 6).map((pt, idx) => ({
    id: `fc-${idx + 1}`,
    front: {
      ar: `ما الفكرة الأساسية في النقطة رقم ${idx + 1} من هذه المحاضرة؟`,
      en: `What is the key idea of point #${idx + 1}?`,
    },
    back: pt,
    topic: { ar: title.slice(0, 24), en: title.slice(0, 24) },
  }));

  return {
    id: `lec-${Date.now()}`,
    courseId,
    title: { ar: title, en: title },
    sourceType,
    fileName,
    durationOrPages,
    analyzedAt: new Date().toISOString().slice(0, 10),
    recommendedMode: preferredMode,
    recommendationReason: {
      ar: "تم استخراج النص الفعلي من ملفك وتنظيمه عبر «يوفو». يمكنك تغيير أسلوب العرض في أي وقت.",
      en: "Extracted directly from your file and structured by Youfo. Switch modes anytime.",
    },
    summaryParagraph: { ar: summaryBody.slice(0, 1800), en: summaryBody.slice(0, 1800) },
    summaryPoints: keyPoints,
    detailedSections,
    examples: [
      {
        id: "ex-1",
        title: { ar: "تطبيق مباشر من نص المحاضرة", en: "Direct Application" },
        scenario: {
          ar: `راجع النقطة المحورية التالية من ملف «${fileName}»: ${keyPoints[0]?.ar ?? ""}`,
          en: `Review this core idea from "${fileName}": ${keyPoints[0]?.en ?? ""}`,
        },
        solution: {
          ar: "حاول إعادة صياغة هذه الفكرة بأسلوبك الخاص وربطها بمثال عملي من تخصصك.",
          en: "Rewrite this concept in your own words and link it to a practical case in your major.",
        },
        takeaway: {
          ar: "الفهم الحقيقي يبدأ بالاسترجاع الذاتي وإعادة الشرح.",
          en: "True mastery starts with self-explanation.",
        },
      },
    ],
    mindMap: [
      {
        id: "mm-r",
        label: { ar: title.slice(0, 26), en: title.slice(0, 26) },
        description: { ar: summaryBody.slice(0, 160), en: summaryBody.slice(0, 160) },
        tier: "root",
        x: 50,
        y: 20,
        links: keyPoints.slice(0, 3).map((_, i) => `mm-${i + 1}`),
      },
      ...keyPoints.slice(0, 3).map((pt, i) => ({
        id: `mm-${i + 1}`,
        label: { ar: `محور ${i + 1}`, en: `Topic ${i + 1}` },
        description: pt,
        tier: "branch" as const,
        x: i === 0 ? 22 : i === 1 ? 50 : 78,
        y: 66,
        links: [],
      })),
    ],
    flashcards: cards,
    quiz: [
      {
        id: "qz-1",
        question: {
          ar: `أي عبارة مما يلي تطابق محتوى محاضرة «${title}»؟`,
          en: `Which statement matches the content of "${title}"?`,
        },
        options: [
          keyPoints[0] ?? { ar: "المحتوى المذكور في الملخص", en: "Content stated in summary" },
          { ar: "لا علاقة لها بموضوع الملف", en: "Unrelated statement" },
          { ar: "معلومة مخالفة لما ورد في النص", en: "Contradicts the lecture" },
          { ar: "لم يذكر الملف أي مفاهيم رئيسية", en: "No concepts were mentioned" },
        ],
        correctIndex: 0,
        explanation: {
          ar: "هذا الخيار مأخوذ مباشرة من النص المستخرج من ملفك.",
          en: "Taken directly from your uploaded lecture text.",
        },
      },
    ],
  };
}

function extractJsonObject(raw: string): Record<string, unknown> | null {
  const cleaned = raw
    .replace(/<think>[\s\S]*?<\/think>/gi, "")
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) return null;
  try {
    return JSON.parse(cleaned.slice(start, end + 1)) as Record<string, unknown>;
  } catch {
    return null;
  }
}

async function callLlmForJson(prompt: string): Promise<{ provider: string; data: Record<string, unknown> } | null> {
  if (process.env.GROQ_API_KEY) {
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
          temperature: 0.3,
          max_tokens: 6500,
        }),
      });
      if (res.ok) {
        const json = await res.json();
        const data = extractJsonObject(json.choices?.[0]?.message?.content || "");
        if (data) return { provider: "groq", data };
      }
    } catch {}
  }

  if (process.env.GEMINI_API_KEY) {
    try {
      const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(process.env.GEMINI_API_KEY)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.3,
              maxOutputTokens: 6500,
              responseMimeType: "application/json",
            },
          }),
        }
      );
      if (res.ok) {
        const json = await res.json();
        const raw = json.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text || "").join("") || "";
        const data = extractJsonObject(raw);
        if (data) return { provider: "gemini", data };
      }
    } catch {}
  }

  if (process.env.OPENROUTER_API_KEY) {
    try {
      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        },
        body: JSON.stringify({
          model: process.env.OPENROUTER_MODEL || "meta-llama/llama-3.3-70b-instruct:free",
          messages: [{ role: "user", content: prompt }],
          temperature: 0.3,
          max_tokens: 5500,
        }),
      });
      if (res.ok) {
        const json = await res.json();
        const data = extractJsonObject(json.choices?.[0]?.message?.content || "");
        if (data) return { provider: "openrouter", data };
      }
    } catch {}
  }

  try {
    const mRes = await fetch(`${LM_STUDIO_BASE}/v1/models`, { cache: "no-store" });
    if (mRes.ok) {
      const mJson = await mRes.json();
      const ids: string[] = (mJson.data || []).map((m: { id: string }) => m.id);
      const localModel =
        ids.find((id) => id.toLowerCase().includes("qwen2.5-7b")) || ids[0];
      if (localModel) {
        const res = await fetch(`${LM_STUDIO_BASE}/v1/chat/completions`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model: localModel,
            messages: [{ role: "user", content: prompt }],
            temperature: 0.3,
            max_tokens: 5500,
          }),
        });
        if (res.ok) {
          const json = await res.json();
          const data = extractJsonObject(json.choices?.[0]?.message?.content || "");
          if (data) return { provider: "lmstudio", data };
        }
      }
    }
  } catch {}

  return null;
}

async function transcribeVideoWithGroq(file: File): Promise<string | null> {
  if (!process.env.GROQ_API_KEY) return null;
  try {
    const fd = new FormData();
    fd.append("file", file, file.name);
    fd.append("model", "whisper-large-v3-turbo");
    const res = await fetch("https://api.groq.com/openai/v1/audio/transcriptions", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}` },
      body: fd,
    });
    if (!res.ok) return null;
    const json = await res.json();
    return typeof json.text === "string" && json.text.trim() ? json.text.trim() : null;
  } catch {
    return null;
  }
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const title = String(formData.get("title") || "").trim() || "محاضرة مرفوعة";
    const courseId = String(formData.get("courseId") || "crs-ds");
    const sourceType = (String(formData.get("sourceType") || "PDF").toUpperCase() as
      | "PDF"
      | "PPT"
      | "VIDEO");
    const rawTextInput = String(formData.get("rawText") || "").trim();
    const preferredMode = (String(formData.get("preferredMode") || "summary") as LearningMode);
    const file = formData.get("file") as File | null;

    let fileName = file?.name || `${title}.txt`;
    let extractedText = rawTextInput;
    let durationOrPages = "محتوى نصي";

    if (file && file.size > 0) {
      const lower = file.name.toLowerCase();
      const bytes = new Uint8Array(await file.arrayBuffer());

      if (lower.endsWith(".pdf")) {
        const pdf = await extractPdfText(bytes);
        if (pdf.text) extractedText = [extractedText, pdf.text].filter(Boolean).join("\n\n");
        durationOrPages = `${pdf.pages} صفحة`;
      } else if (lower.endsWith(".pptx") || lower.endsWith(".ppt")) {
        const pptText = await extractPptxText(bytes);
        if (pptText) extractedText = [extractedText, pptText].filter(Boolean).join("\n\n");
        durationOrPages = "عرض تقديمي";
      } else if (lower.endsWith(".mp4") || lower.endsWith(".mov") || lower.endsWith(".webm") || lower.endsWith(".mp3")) {
        const transcript = await transcribeVideoWithGroq(file);
        if (transcript) {
          extractedText = [extractedText, transcript].filter(Boolean).join("\n\n");
          durationOrPages = "فيديو مفرّغ نصياً";
        } else {
          return NextResponse.json(
            {
              error:
                "لتفريغ ملفات الفيديو/الصوت تلقائياً، أضف GROQ_API_KEY في Vercel أو الصق نص/ملخص المحاضرة في الخانة.",
            },
            { status: 400 }
          );
        }
      } else {
        const text = new TextDecoder("utf-8").decode(bytes);
        if (text.trim()) extractedText = [extractedText, text.trim()].filter(Boolean).join("\n\n");
      }
    }

    if (!extractedText || extractedText.trim().length < 20) {
      return NextResponse.json(
        {
          error:
            "لم نتمكن من قراءة نص كافٍ من الملف (ربما PDF ممسوح ضوئياً كصور). جرّب لصق النص مباشرة أو رفع PDF نصي / PPTX.",
        },
        { status: 400 }
      );
    }

    const clipped = normalizeArabicPdfText(extractedText).slice(0, 28000);
    const prompt = `أنت أستاذ جامعي خبير ومحلل أكاديمي محترف. مهمتك إعداد **تلخيص جامعي شامل ومعمّق جداً (Comprehensive Deep Summary)** لمحاضرة الطالب — لا أريد تلخيصاً مختصراً أو سطحياً أبداً! حلّل نص المحاضرة التالي **بدقة والتزام تام بمحتوى النص فقط**، واكتب **جميع النصوص بلغة عربية سليمة وطبيعية تماماً (مع تصحيح أي حروف معكوسة أو مفككة أو أشكال عرض ناتجة عن استخراج ملف PDF مثل ﺔ أو ﺎ أو ﻷ أو ﻻ)**، وأعد النتيجة بصيغة JSON صالحة تماماً بهذا الهيكل فقط (بدون أي كلام خارج الـ JSON):
{
  "summaryParagraph": "ملخص تنفيذي شامل وعميق من 3 إلى 4 فقرات غنية مفصولة بسطرين فارغين (حوالي 300 إلى 450 كلمة) يغطي الفكرة الرئيسية للمحاضرة، جميع المحاور والأطر والمفاهيم الأساسية، العلاقات بينها، وأهم ما يركز عليه الاختبار.",
  "summaryPoints": [
    "نقطة شاملة 1 تشرح المفهوم بوضوح مع سبب أهميته",
    "نقطة شاملة 2 ...",
    "..."
  ],
  "detailedSections": [
    {
      "heading": "عنوان القسم الأكاديمي",
      "body": "شرح تفصيلي ووافٍ وعميق (فقرة إلى فقرتين غنيتين، 100 إلى 220 كلمة) يبسط الفكرة ويوضح تفاصيلها والخطوات أو الشروط أو المقارنات المذكورة في المحاضرة.",
      "keyPoint": "الخلاصة الذهبية المركزة لهذا القسم"
    }
  ],
  "examples": [
    { "title": "عنوان المثال أو الحالة العملية", "scenario": "سيناريو واقعي واضح مرتبط بالمحتوى", "solution": "طريقة الحل أو التطبيق خطوة بخطوة", "takeaway": "الدرس المستفاد للاختبار والواقع" }
  ],
  "mindMap": [
    { "id": "n1", "label": "الفكرة الرئيسية", "description": "وصف مركز", "tier": "root", "x": 50, "y": 14, "links": ["n2", "n3", "n4"] },
    { "id": "n2", "label": "محور 1", "description": "وصف", "tier": "branch", "x": 20, "y": 48, "links": ["n5"] },
    { "id": "n3", "label": "محور 2", "description": "وصف", "tier": "branch", "x": 50, "y": 48, "links": ["n6"] },
    { "id": "n4", "label": "محور 3", "description": "وصف", "tier": "branch", "x": 80, "y": 48, "links": ["n7"] },
    { "id": "n5", "label": "فرع 1", "description": "تفصيل", "tier": "leaf", "x": 20, "y": 80, "links": [] },
    { "id": "n6", "label": "فرع 2", "description": "تفصيل", "tier": "leaf", "x": 50, "y": 80, "links": [] },
    { "id": "n7", "label": "فرع 3", "description": "تفصيل", "tier": "leaf", "x": 80, "y": 80, "links": [] }
  ],
  "flashcards": [
    { "front": "سؤال مراجعة دقيق", "back": "إجابة واضحة وشاملة", "topic": "الموضوع" }
  ],
  "quiz": [
    { "question": "سؤال اختيار من متعدد بمستوى اختبار جامعي", "options": ["خيار 1", "خيار 2", "خيار 3", "خيار 4"], "correctIndex": 0, "explanation": "تفسير علمي وافٍ يوضح لماذا الإجابة صحيحة" }
  ]
}

الشروط الإلزامية للكمية والجودة (لا تختصر):
- summaryParagraph: 3 إلى 4 فقرات عميقة ومرتبطة تغطي كامل المحاضرة.
- summaryPoints: من 8 إلى 12 نقطة مفصلة ومهمة (ليست جمل عامة قصيرة).
- detailedSections: من 5 إلى 7 أقسام تفصيلية تشرح كل موضوع في النص بعمق.
- examples: من 3 إلى 4 أمثلة تطبيقية واقعية.
- mindMap: من 7 إلى 9 عقد مترابطة بإحداثيات متباعدة وواضحة.
- flashcards: من 8 إلى 10 بطاقات تعليمية تغطي التعريفات والمقارنات والفروقات.
- quiz: من 8 إلى 10 أسئلة اختبار جامعية متنوعة الصعوبة مع تفسير واضح.
- اعتمد 100% على المعلومات الموجودة في نص المحاضرة التالي بدون اختلاق معلومات خارجية.

عنوان المحاضرة: ${title}
النص:
${clipped}`;

    const aiRes = await callLlmForJson(prompt);
    if (aiRes) {
      const d = aiRes.data;
      const toBi = (v: unknown) => {
        const s = typeof v === "string" ? v : String(v ?? "");
        return { ar: s, en: s };
      };

      const lecture: LectureItem = {
        id: `lec-${Date.now()}`,
        courseId,
        title: { ar: title, en: title },
        sourceType,
        fileName,
        durationOrPages,
        analyzedAt: new Date().toISOString().slice(0, 10),
        recommendedMode: preferredMode,
        recommendationReason: {
          ar: "تم تحليل محتوى الملف فعلياً عبر «يوفو» واقتراح أسلوب العرض المناسب لتفضيلك.",
          en: "Analyzed directly from your file by Youfo and tailored to your preference.",
        },
        summaryParagraph: toBi(d.summaryParagraph),
        summaryPoints: Array.isArray(d.summaryPoints)
          ? d.summaryPoints.map((p) => toBi(p))
          : [],
        detailedSections: Array.isArray(d.detailedSections)
          ? d.detailedSections.map((s: Record<string, unknown>, i: number) => ({
              id: `ds-${i}`,
              heading: toBi(s.heading),
              body: toBi(s.body),
              keyPoint: s.keyPoint ? toBi(s.keyPoint) : undefined,
            }))
          : [],
        examples: Array.isArray(d.examples)
          ? d.examples.map((ex: Record<string, unknown>, i: number) => ({
              id: `ex-${i}`,
              title: toBi(ex.title),
              scenario: toBi(ex.scenario),
              solution: toBi(ex.solution),
              takeaway: toBi(ex.takeaway),
            }))
          : [],
        mindMap: Array.isArray(d.mindMap)
          ? d.mindMap.map((n: Record<string, unknown>, i: number) => ({
              id: String(n.id || `n${i + 1}`),
              label: toBi(n.label),
              description: toBi(n.description),
              tier: (n.tier === "root" || n.tier === "branch" || n.tier === "leaf"
                ? n.tier
                : i === 0
                  ? "root"
                  : "branch"),
              x: typeof n.x === "number" ? n.x : 50,
              y: typeof n.y === "number" ? n.y : 50,
              links: Array.isArray(n.links) ? n.links.map(String) : [],
            }))
          : [],
        flashcards: Array.isArray(d.flashcards)
          ? d.flashcards.map((f: Record<string, unknown>, i: number) => ({
              id: `fc-${i}`,
              front: toBi(f.front),
              back: toBi(f.back),
              topic: toBi(f.topic || title),
            }))
          : [],
        quiz: Array.isArray(d.quiz)
          ? d.quiz.map((q: Record<string, unknown>, i: number) => ({
              id: `qz-${i}`,
              question: toBi(q.question),
              options: Array.isArray(q.options) ? q.options.map((o) => toBi(o)) : [],
              correctIndex:
                typeof q.correctIndex === "number" ? q.correctIndex : 0,
              explanation: toBi(q.explanation),
            }))
          : [],
      };

      return NextResponse.json({
        ok: true,
        provider: aiRes.provider,
        lecture,
      });
    }

    const fallback = buildFallbackLecture(
      title,
      courseId,
      sourceType,
      fileName,
      durationOrPages,
      clipped,
      preferredMode
    );
    return NextResponse.json({
      ok: true,
      provider: "parser",
      lecture: fallback,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? `حدث خطأ أثناء قراءة الملف: ${err.message}`
            : "حدث خطأ غير متوقع أثناء تحليل المحاضرة.",
      },
      { status: 500 }
    );
  }
}
