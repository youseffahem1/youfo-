import type { StudentGender } from "./types";

// Common male names that end with "ة" or "ى" / "ا" (so suffix rules never misclassify them)
const MALE_EXCEPTIONS = new Set([
  "اسامه", "أسامة", "حمزه", "حمزة", "طلحه", "طلحة", "معاويه", "معاوية",
  "عكرمه", "عكرمة", "قتيبه", "قتيبة", "حذيفه", "حذيفة", "عبيده", "عبيدة",
  "موسى", "عيسى", "يحيى", "مصطفى", "مرتضى", "مجتبى", "رضا", "مهدي",
  "علي", "سامي", "رامي", "فادي", "هاني", "هادي", "مشاري", "تركي", "قصي",
  "عدي", "لؤي", "زكريا", "يهوذا", "عبدالله", "عبدالرحمن", "عبدالعزيز",
  "عبدالمجيد", "عبدالاله", "عبدالإله", "عبدالملك", "عبداللطيف",
  "محمد", "أحمد", "احمد", "خالد", "فهد", "سعود", "فيصل", "سلطان", "سلمان",
  "بندر", "نايف", "نواف", "ماجد", "وليد", "ياسر", "يوسف", "عمر", "عثمان",
  "إبراهيم", "ابراهيم", "اسماعيل", "إسماعيل", "سليمان", "داود", "طارق",
  "زياد", "راكان", "ريان", "بدر", "حمد", "تميم", "فارس", "يزيد", "عادل",
  "صالح", "ناصر", "منصور", "مساعد", "مبارك", "جاسم", "سالم", "ثامر",
  "مشعل", "متعب", "هشام", "باسل", "أنس", "انس", "أيمن", "ايمن", "أمجد",
  "امجد", "أشرف", "اشرف", "إياد", "اياد", "مهند", "يزن", "غسان", "حسام",
  "هيثم", "كريم", "نبيل", "نديم", "وسيم", "ولاء", "حمود", "عبود", "حسين",
  "حسن", "مازن", "مروان", "عزام", "سعد", "زيد", "عوض", "عمران", "صفوان",
]);

const FEMALE_NAMES = new Set([
  // Popular Saudi / Gulf / Arabic female names
  "ساره", "سارة", "نوره", "نورة", "نوف", "العنود", "عنود", "ريم", "ريما",
  "لمى", "لمياء", "ليان", "لينا", "لولو", "لولوه", "لولوة", "مها", "منيرة",
  "منيره", "منال", "منى", "مريم", "أمل", "امل", "أميرة", "اميرة", "أروى",
  "اروى", "أفنان", "افنان", "أسماء", "اسماء", "آلاء", "الاء", "آية", "اية",
  "إيمان", "ايمان", "ابتسام", "بشائر", "بشاير", "بيان", "بتول", "تهاني",
  "تولين", "جود", "جوري", "جنى", "جواهر", "حصه", "حصة", "حنان", "حلا",
  "خلود", "دانه", "دانة", "داليا", "دلال", "ديما", "ديم", "رهف", "رغد",
  "رنيم", "رنا", "ريناد", "روان", "روز", "رزان", "رؤى", "رشا", "زينب",
  "سلمى", "سلوى", "سميرة", "سهام", "سحر", "سديم", "سمر", "شهد", "شروق",
  "شيماء", "شوق", "شذى", "صفاء", "ضياء", "عبير", "عهود", "عائشة", "عائشه",
  "عفاف", "غادة", "غاده", "غلا", "غدير", "غزل", "فاطمة", "فاطمه", "فرح",
  "فوزية", "فوزيه", "فيء", "لطيفة", "لطيفه", "ليلى", "ملاك", "ملوك", "ميساء",
  "ميادة", "مرام", "مزون", "نجلاء", "نجود", "ندى", "نهى", "نهال", "نسرين",
  "هند", "هيا", "هناء", "هدى", "هديل", "هيفاء", "وجدان", "وداد", "وعد",
  "وسن", "يارا", "ياسمين", "يسرى", "أبرار", "ابرار", "أثير", "اثير", "أحلام",
  "احلام", "أريج", "اريج", "أصيل", "أسيل", "اسيل", "إلهام", "الهام", "بثينة",
  "تغريد", "تسنيم", "جمانة", "حور", "دعاء", "ربى", "رحمة", "رحاب", "ريهام",
  "سمية", "سميه", "شريفة", "ضى", "عليا", "غيداء", "فداء", "كادي", "كيان",
  "لين", "ماريا", "ماسة", "مجد", "مسك", "مي", "ناهد", "نرمين", "نورة",
  "هاجر", "وفاء", "وئام", "تالا", "سجى", "تالين", "ريف", "رفيف", "ميرا",
  "جوليا", "رتاج", "ريتاج", "لارين", "صبا", "أصالة", "فجر", "وضحى", "مزنة",
  // Common English female names
  "sara", "sarah", "nora", "noura", "noor", "reem", "rima", "lama", "layan",
  "lina", "lena", "maha", "mona", "maryam", "mariam", "amal", "amira", "arwa",
  "asma", "alaa", "aya", "iman", "eman", "joud", "juri", "jana", "danah",
  "dana", "dalia", "deema", "dima", "rahaf", "raghad", "raneem", "rana",
  "rawan", "razan", "salma", "shahad", "shoug", "shaimaa", "abeer", "aisha",
  "fatima", "farah", "ghada", "hala", "hind", "haya", "huda", "hadeel", "yara",
  "yasmin", "jasmine", "aseel", "laila", "layla", "malak", "maram", "nada",
  "waad", "wijdan", "emma", "olivia", "sophia", "maya", "aria", "chloe",
]);

const MALE_ENGLISH = new Set([
  "abdullah", "ahmed", "ahmad", "mohammed", "muhammad", "mohammad", "khalid",
  "khaled", "fahad", "saud", "faisal", "sultan", "salman", "bandar", "naif",
  "nawaf", "majed", "waleed", "walid", "yasser", "yousef", "youssef", "omar",
  "ibrahim", "ali", "sami", "rami", "fadi", "hani", "hadi", "turki", "badr",
  "hamad", "faris", "yazeed", "adel", "saleh", "nasser", "mansour", "salem",
  "thamer", "meshari", "tariq", "ziad", "rakan", "rayan", "ryan", "anas",
  "ayman", "amjad", "mohanad", "yazan", "hossam", "karim", "hasan", "hassan",
  "hussein", "mazen", "marwan", "azzam", "saad", "zaid", "zayd", "adam", "noah",
  "liam", "daniel", "james", "lucas", "david", "john", "alex",
]);

function normalizeName(raw: string): string {
  return raw
    .trim()
    .split(/\s+/)[0] // first name only
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, ""); // strip Arabic diacritics
}

export function detectGenderFromName(rawName: string): StudentGender {
  const first = normalizeName(rawName);
  if (!first) return "male";

  if (MALE_EXCEPTIONS.has(first) || MALE_ENGLISH.has(first)) {
    return "male";
  }

  if (FEMALE_NAMES.has(first)) {
    return "female";
  }

  // Arabic female suffix heuristics
  if (/[\u0600-\u06FF]/.test(first)) {
    if (first.endsWith("ة") || first.endsWith("اء") || first.endsWith("ى")) {
      return "female";
    }
    if (first.endsWith("ين") && first.length >= 4) {
      // Names like تولين، نسرين، رنين، شيرين، لارين
      return "female";
    }
  }

  return "male";
}

export function pickGender(
  gender: StudentGender,
  maleText: string,
  femaleText: string
): string {
  return gender === "female" ? femaleText : maleText;
}
