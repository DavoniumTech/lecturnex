export interface LecturerProfile {
  id: string;
  full_name: string | null;
  preferred_name: string | null;
  institution_name: string | null;
  faculty_name: string | null;
  department_name: string | null;
  academic_rank: string | null;
  primary_discipline: string | null;
  secondary_disciplines: string[];
  country: string | null;
  preferred_language: string;
  onboarding_completed: boolean;
  preferences: Record<string, unknown>;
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
}

export type AcademicTask =
  | "lecture_notes"
  | "lesson_plan"
  | "exam_questions"
  | "marking_guide"
  | "course_outline"
  | "research_summary";

export type ThemeMode = "light" | "dark" | "system";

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
    minuteLimit: number;
    inputTokens: number | null;
    outputTokens: number | null;
  };
  error?: string;
  code?: string;
}
