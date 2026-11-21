import { supabase } from "./supabase";
import { AI_FUNCTION_NAME } from "./config";
import type { AcademicTask, GeneratedResult } from "./types";

export interface GenerateInput {
  taskType: AcademicTask;
  topic: string;
  courseId?: string;
  courseTitle?: string;
  courseDescription?: string;
  academicLevel?: string;
  depth?: "concise" | "standard" | "detailed";
  difficulty?: "introductory" | "intermediate" | "advanced" | "mixed";
  targetAudience?: string;
  extraContext?: string;
  questionCount?: number;
  questionTypes?: string[];
  durationMinutes?: number;
  sourceText?: string;
  researchProjectId?: string;
}

export async function generateAcademicWork(
  input: GenerateInput,
): Promise<GeneratedResult> {
  const { data: sessionData } = await supabase.auth.getSession();
  if (!sessionData.session) {
    throw new Error("Please sign in again to use the academic assistant.");
  }

  const { data, error } = await supabase.functions.invoke(
    AI_FUNCTION_NAME,
    { body: input },
  );

  if (error) {
    const message = error.message || "The academic assistant could not complete this request.";
    throw new Error(message);
  }

  const result = data as GeneratedResult;
  if (!result?.success || !result.document) {
    throw new Error(result?.error || "No document was returned. Please try again.");
  }
  return result;
}
