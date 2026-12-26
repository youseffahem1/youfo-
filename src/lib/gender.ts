export type StudentGender = "male" | "female";

const MALE_EXCEPTIONS = new Set([
  "اسامه", "أسامة", "حمزه", "حمزة", "طلحه", "طلحة", "معاويه", "معاوية",
  "حذيفه", "حذيفة", "قتيبه", "قتيبة", "عبيده", "عبيدة", "موسى", "عيسى",
  "يحيى", "مصطفى", "مرتضى", "رضا", "علي", "سامي", "رامي", "فادي", "هاني",
  "مشاري", "تركي", "قصي", "عدي", "لؤي", "عبدالله", "عبدالرحمن", "عبدالعزيز",
  "محمد", "أحمد", "احمد", "خالد", "فهد", "سعود", "فيصل", "سلطان", "سلمان",
  "بندر", "نايف", "نواف", "ماجد", "وليد", "ياسر", "يوسف", "عمر", "عثمان",
  "إبراهيم", "ابراهيم", "طارق", "زياد", "راكان", "ريان", "بدر", "حمد",
  "فارس", "يزيد", "عادل", "صالح", "ناصر", "منصور", "سالم", "ثامر", "مشعل",
  "متعب", "هشام", "أنس", "انس", "أيمن", "ايمن", "مهند", "يزن", "حسام",
  "كريم", "نبيل", "حسن", "حسين", "مازن", "مروان", "عزام", "سعد", "زيد",
]);

const FEMALE_NAMES = new Set([
  "ساره", "سارة", "سارا", "نوره", "نورة", "نوف", "العنود", "عنود", "ريم",
  "ريما", "لمى", "لمياء", "ليان", "لينا", "لولو", "لولوه", "لولوة", "مها",
  "منيرة", "منيره", "منال", "منى", "مريم", "أمل", "امل", "أميرة", "اميرة",
  "أروى", "اروى", "أفنان", "افنان", "أسماء", "اسماء", "آلاء", "الاء", "آية",
  "اية", "إيمان", "ايمان", "بشائر", "بشاير", "بيان", "بتول", "تهاني", "تولين",
  "جود", "جوري", "جنى", "جواهر", "حصه", "حصة", "حنان", "حلا", "خلود", "دانه",
  "دانة", "داليا", "دلال", "ديما", "ديم", "رهف", "رغد", "رنيم", "رنا", "ريناد",
  "روان", "رزان", "رؤى", "رشا", "زينب", "سلمى", "سلوى", "شهد", "شروق", "شيماء",
  "شوق", "شذى", "عبير", "عهود", "عائشة", "عائشه", "غادة", "غاده", "غلا",
  "غدير", "فاطمة", "فاطمه", "فرح", "لطيفة", "لطيفه", "ليلى", "ملاك", "مرام",
  "نجود", "ندى", "نهى", "نسرين", "هند", "هيا", "هناء", "هدى", "هديل", "وجدان",
  "وعد", "يارا", "ياسمين", "أثير", "اثير", "أريج", "اريج", "أسيل", "اسيل",
  "sara", "sarah", "nora", "noura", "noor", "reem", "lama", "layan", "lina",
  "maha", "maryam", "amal", "amira", "asma", "joud", "jana", "dana", "rahaf",
  "raghad", "rawan", "razan", "salma", "shahad", "fatima", "farah", "hala",
  "hind", "haya", "huda", "yara", "yasmin", "aseel", "layla", "malak", "nada",
]);

function normalize(raw: string): string {
  return raw
    .trim()
    .split(/\s+/)[0]
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, "");
}

export function detectGenderFromName(rawName: string): StudentGender {
  const first = normalize(rawName);
  if (!first) return "male";
  if (MALE_EXCEPTIONS.has(first)) return "male";
  if (FEMALE_NAMES.has(first)) return "female";
  if (/[\u0600-\u06FF]/.test(first)) {
    if (first.endsWith("ة") || first.endsWith("اء") || first.endsWith("ى")) return "female";
    if (first.endsWith("ين") && first.length >= 4) return "female";
  }
  return "male";
}

export function isSaraName(rawName: string): boolean {
  const first = normalize(rawName).replace(/ة/g, "ه");
  return first === "ساره" || first === "سارا" || first === "sara" || first === "sarah";
}

export function pickGender(gender: StudentGender, maleText: string, femaleText: string): string {
  return gender === "female" ? femaleText : maleText;
}
