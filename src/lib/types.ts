export type Locale = "ar" | "en";
export type Theme = "light" | "dark";
export type UserRole = "student" | "admin";
export type PlanTier = "free" | "pro";
export type AppPage =
  | "landing"
  | "auth"
  | "assessment"
  | "dashboard"
  | "workspace"
  | "pricing"
  | "admin"
  | "profile";

export type LearningMode = "summary" | "detailed" | "examples" | "mindmap" | "quiz" | "flashcards";
export type StudentLevel = "beginner" | "intermediate" | "advanced";
export type PreferenceStyle = "visual" | "practical" | "structured" | "interactive";

export interface BiText {
  ar: string;
  en: string;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  plan: PlanTier;
  major: string;
  academicLevel: string;
  status: "active" | "suspended";
  aiUsedToday: number;
  joinedAt: string;
  assessment?: AssessmentResult;
}

export interface AssessmentResult {
  level: StudentLevel;
  preference: PreferenceStyle;
  goal: BiText;
  recommendedMode: LearningMode;
  scores: Record<PreferenceStyle, number>;
  completedAt: string;
}

export interface DetailedSection {
  id: string;
  heading: BiText;
  body: BiText;
  keyPoint?: BiText;
}

export interface AppliedExample {
  id: string;
  title: BiText;
  scenario: BiText;
  solution: BiText;
  takeaway: BiText;
}

export interface MindMapNode {
  id: string;
  label: BiText;
  description: BiText;
  tier: "root" | "branch" | "leaf";
  x: number;
  y: number;
  links: string[];
}

export interface FlashcardItem {
  id: string;
  front: BiText;
  back: BiText;
  topic: BiText;
}

export interface QuizItem {
  id: string;
  question: BiText;
  options: BiText[];
  correctIndex: number;
  explanation: BiText;
}

export interface LectureItem {
  id: string;
  courseId: string;
  title: BiText;
  sourceType: "PDF" | "PPT" | "VIDEO";
  fileName: string;
  durationOrPages: string;
  analyzedAt: string;
  recommendedMode: LearningMode;
  recommendationReason: BiText;
  lastScore?: number;
  summaryPoints: BiText[];
  summaryParagraph: BiText;
  detailedSections: DetailedSection[];
  examples: AppliedExample[];
  mindMap: MindMapNode[];
  flashcards: FlashcardItem[];
  quiz: QuizItem[];
}

export interface CourseItem {
  id: string;
  code: string;
  title: BiText;
  instructor: BiText;
  color: string;
}

export interface QuizAttempt {
  id: string;
  lectureId: string;
  courseId: string;
  score: number;
  correct: number;
  total: number;
  date: string;
}

export interface PaymentRecord {
  id: string;
  userId: string;
  userName: string;
  planName: string;
  amountSar: number;
  method: "Mada" | "Visa" | "Apple Pay";
  status: "paid" | "refunded";
  date: string;
}

export interface SystemSettings {
  freeDailyLimit: number;
  proDailyLimit: number;
  proPriceSar: number;
  pdfProOnly: boolean;
  allowRegistration: boolean;
  maintenanceMode?: boolean;
  announcement?: string;
}

export interface AdminLogEntry {
  id: string;
  action: string;
  target: string;
  actor: string;
  at: string;
}
