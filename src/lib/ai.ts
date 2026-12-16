import { supabase } from "./supabase";
import { AI_FUNCTION_NAME } from "./config";
import type { AcademicTask, GeneratedResult } from "./types";

const DEVICE_ID_STORAGE_KEY = "lecturnex-ai-device-id-v1";
function getStableDeviceId(): string {
  try {
    const existing = localStorage.getItem(DEVICE_ID_STORAGE_KEY);
    if (existing && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(existing)) return existing;
    const created = crypto.randomUUID();
    localStorage.setItem(DEVICE_ID_STORAGE_KEY, created);
    return created;
  } catch {
    throw new Error("Enable browser storage to protect your LECTURENEX AI access on this device. Your device identity must remain saved when you sign out.");
  }
}

export interface GenerateInput {
  taskType: AcademicTask;
  topic: string;
  preferredLanguage?: string;
  courseId?: string;
  courseTitle?: string;
  courseDescription?: string;
  academicLevel?: string;
  depth?: "concise" | "standard" | "detailed";
  difficulty?: "introductory" | "intermediate" | "advanced" | "mixed";
  targetAudience?: string;
  documentEdition?: "student" | "lecturer";
  extraContext?: string;
  questionCount?: number;
  totalMarks?: number;
  learningOutcomes?: string[];
  bloomFocus?: "balanced" | "remember_understand" | "apply_analyse" | "evaluate_create" | "higher_order";
  questionTypes?: string[];
  durationMinutes?: number;
  sourceText?: string;
  researchProjectId?: string;
  sourceDocumentIds?: string[];
  slideCount?: number;
  presentationStyle?: "classic" | "minimal" | "vibrant";
}

async function readFunctionError(error: unknown): Promise<string> {
  if (!(error instanceof Error)) return String(error || "The request could not be completed.");
  const context = (error as Error & { context?: unknown }).context;
  if (context instanceof Response) {
    try {
      const body: unknown = await context.clone().json();
      if (body && typeof body === "object") {
        const record = body as Record<string, unknown>;
        const message = record.message || record.error || record.details;
        if (typeof message === "string" && message.trim()) return message;
      }
    } catch {
      // The response may be an empty or non-JSON gateway response.
    }
    return `The academic service returned HTTP ${context.status}. Please try again shortly.`;
  }
  return error.message || "The academic assistant could not complete this request.";
}

export async function generateAcademicWork(
  input: GenerateInput,
): Promise<GeneratedResult> {
  const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
  if (sessionError) throw new Error("We could not verify your sign-in session. Please sign in again.");
  if (!sessionData.session) {
    throw new Error("Please sign in again to use the academic assistant.");
  }

  let data: unknown;
  let error: unknown;
  try {
    const response = await supabase.functions.invoke(AI_FUNCTION_NAME, { body: { ...input, requestId: crypto.randomUUID(), deviceId: getStableDeviceId() } });
    data = response.data;
    error = response.error;
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : String(cause);
    if (/failed to fetch|networkerror|cors|preflight/i.test(message)) {
      throw new Error("LECTURNEX could not connect securely to the academic assistant. Check your internet connection. If this continues, the service connection needs attention.");
    }
    throw new Error(message || "The academic assistant is temporarily unavailable.");
  }

  if (error) {
    const message = await readFunctionError(error);
    if (/failed to send a request to edge function|failed to fetch|networkerror|cors|preflight/i.test(message)) {
      throw new Error("LECTURNEX could not connect securely to the academic assistant. Please check your connection and try again. If the problem continues, contact support.");
    }
    throw new Error(message);
  }

  const result = data as GeneratedResult;
  if (!result?.success || !result.document) {
    const message = result?.error || "The academic assistant did not return a document. Please try again.";
    if (/rate limit|429/i.test(message)) {
      throw new Error("Your AI request limit has been reached for now. Please wait until your allowance refreshes.");
    }
    throw new Error(message);
  }
  return result;
}
