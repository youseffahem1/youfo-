export type MatchResult = "exact" | "close" | "wrong";

export function normalizeArabic(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stripAl(text: string): string {
  return text
    .split(" ")
    .map((w) => (w.length > 3 && w.startsWith("ال") ? w.slice(2) : w))
    .join(" ");
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[] = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[n];
}

export function checkSmartAnswer(
  userInput: string,
  primaryAnswer: string,
  aliases: string[] = []
): MatchResult {
  const rawUser = normalizeArabic(userInput);
  if (!rawUser) return "wrong";
  const userNoAl = stripAl(rawUser);

  const candidates = [primaryAnswer, ...aliases];

  for (const cand of candidates) {
    const c = normalizeArabic(cand);
    const cNoAl = stripAl(c);
    if (rawUser === c || userNoAl === cNoAl) {
      return "exact";
    }
  }

  for (const cand of candidates) {
    const c = normalizeArabic(cand);
    const cNoAl = stripAl(c);
    if (
      cNoAl.length >= 3 &&
      (userNoAl.includes(cNoAl) || (userNoAl.length >= 3 && cNoAl.includes(userNoAl)))
    ) {
      return "close";
    }
    const maxLen = Math.max(userNoAl.length, cNoAl.length);
    if (maxLen === 0) continue;
    const dist = levenshtein(userNoAl, cNoAl);
    const ratio = 1 - dist / maxLen;
    if (ratio >= 0.72 || (maxLen >= 4 && dist <= 1) || (maxLen >= 7 && dist <= 2)) {
      return "close";
    }
  }

  return "wrong";
}

export function isSaraName(rawName: string): boolean {
  const first = normalizeArabic(rawName).split(" ")[0] || "";
  return (
    first === "ساره" ||
    first === "سارا" ||
    first === "sara" ||
    first === "sarah"
  );
}
