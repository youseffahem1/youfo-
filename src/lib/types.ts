export type Locale = "en" | "ar";
export type Theme = "dark" | "light";
export type StudentGender = "male" | "female";
export type AppView = "landing" | "onboarding" | "dashboard" | "workspace";

export type LearningStyleId = "visual" | "applied" | "story" | "structured";
export type WorkspaceTabId = "notes" | "map" | "applied" | "recall";

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface LearningStyleMeta {
  id: LearningStyleId;
  label: LocalizedText;
  shortLabel: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  strengths: LocalizedText[];
  recommendedFormat: LocalizedText;
  accentHex: string;
  accentToHex: string;
}

export interface OnboardingOption {
  id: string;
  style: LearningStyleId;
  label: LocalizedText;
  hint: LocalizedText;
}

export interface OnboardingQuestion {
  id: string;
  eyebrow: LocalizedText;
  prompt: LocalizedText;
  options: OnboardingOption[];
}

export interface LivePreviewSnippet {
  topic: LocalizedText;
  source: LocalizedText;
  styles: Record<
    LearningStyleId,
    {
      headline: LocalizedText;
      body: LocalizedText;
      calloutLabel: LocalizedText;
      calloutValue: LocalizedText;
      points: LocalizedText[];
    }
  >;
}

export interface NoteSection {
  id: string;
  title: LocalizedText;
  body: LocalizedText;
  formula?: string;
  callout?: {
    kind: "insight" | "warning" | "takeaway";
    title: LocalizedText;
    text: LocalizedText;
  };
  bullets: LocalizedText[];
}

export interface ConceptNode {
  id: string;
  label: LocalizedText;
  role: LocalizedText;
  summary: LocalizedText;
  x: number;
  y: number;
  tier: "root" | "core" | "leaf";
  connections: string[];
}

export interface AppliedScenario {
  id: string;
  badge: LocalizedText;
  title: LocalizedText;
  context: LocalizedText;
  challenge: LocalizedText;
  solution: LocalizedText;
  metric: {
    label: LocalizedText;
    value: string;
  };
  steps: LocalizedText[];
}

export interface Flashcard {
  id: string;
  front: LocalizedText;
  back: LocalizedText;
  tag: LocalizedText;
}

export interface QuizQuestion {
  id: string;
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface Lecture {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  subject: LocalizedText;
  sourceType: "PDF" | "PPTX" | "MP4";
  duration: string;
  pageCount: number;
  mastery: number;
  lastStudied: LocalizedText;
  keyTakeaways: LocalizedText[];
  notes: NoteSection[];
  conceptMap: ConceptNode[];
  scenarios: AppliedScenario[];
  flashcards: Flashcard[];
  quiz: QuizQuestion[];
}

export interface LearningDNAProfile {
  dominant: LearningStyleId;
  scores: Record<LearningStyleId, number>;
  completedAt: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}
