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
  sourceDocumentIds?: string[];
}

const inFlightGenerations = new Map<string, Promise<GeneratedResult>>();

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

export function generateAcademicWork(
  input: GenerateInput,
): Promise<GeneratedResult> {
  const fingerprint = JSON.stringify(input);
  const existing = inFlightGenerations.get(fingerprint);
  if (existing) return existing;

  const request = performAcademicGeneration(input);
  inFlightGenerations.set(fingerprint, request);
  void request.finally(() => {
    if (inFlightGenerations.get(fingerprint) === request) inFlightGenerations.delete(fingerprint);
  }).catch(() => undefined);
  return request;
}

async function performAcademicGeneration(input: GenerateInput): Promise<GeneratedResult> {
  const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
  if (sessionError) throw new Error("We could not verify your sign-in session. Please sign in again.");
  if (!sessionData.session) {
    throw new Error("Please sign in again to use the academic assistant.");
  }

  let data: unknown;
  let error: unknown;
  try {
    const idempotencyKey = globalThis.crypto?.randomUUID?.();
    if (!idempotencyKey) throw new Error("This browser cannot create a secure request identifier. Please update your browser and try again.");
    const response = await supabase.functions.invoke(AI_FUNCTION_NAME, {
      body: { ...input, idempotencyKey },
      headers: { "x-idempotency-key": idempotencyKey },
    });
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
