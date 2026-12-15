export interface LecturerProfile {
  id: string;
  full_name: string | null;
  preferred_name: string | null;
  greeting_title: string | null;
  highest_qualification: string | null;
  institution_name: string | null;
  faculty_name: string | null;
  department_name: string | null;
  academic_rank: string | null;
  primary_discipline: string | null;
  secondary_disciplines: string[];
  teaching_levels: string[];
  primary_use_cases: string[];
  biography: string | null;
  country: string | null;
  time_zone: string | null;
  preferred_language: string;
  onboarding_completed: boolean;
  preferences: Record<string, unknown>;
  created_at?: string;
  updated_at?: string;
}

export interface Course {
  id: string;
  course_code: string | null;
  title: string;
  description: string | null;
  academic_level: string | null;
  academic_year: string | null;
  semester: string | null;
  credit_units: number | null;
  course_outline: string | null;
  is_active: boolean;
  created_at: string;
}

export interface AcademicDocument {
  id: string;
  title: string;
  document_type: string;
  content_markdown: string;
  structured_content: Record<string, unknown>;
  input_summary: string | null;
  status: string;
  created_at: string;
  ai_provider: string | null;
  ai_model: string | null;
  course_id: string | null;
  document_metadata?: Record<string, unknown> | null;
}

export type AcademicTask =
  | "lecture_notes"
  | "lesson_plan"
  | "exam_questions"
  | "marking_guide"
  | "course_outline"
  | "research_summary"
  | "presentation_deck";

export type ThemeMode = "light" | "dark" | "system";
export type AccentColor = "blue" | "teal" | "violet" | "amber" | "rose" | "emerald" | "indigo" | "cyan" | "coral" | "slate";
export type FontScale = "system" | "comfortable" | "large" | "extra-large";

export interface GeneratedResult {
  success: boolean;
  document?: {
    id: string;
    title: string;
    documentType: string;
    contentMarkdown: string;
    structuredContent: Record<string, unknown>;
    status: string;
    createdAt: string;
  };
  usage?: {
    dailyLimit: number;
    dailyUsed: number;
    dailyRemaining: number;
    perMinuteLimit: number;
    outputTokenLimit: number;
    inputTokens: number | null;
    outputTokens: number | null;
  };
  error?: string;
  code?: string;
}
