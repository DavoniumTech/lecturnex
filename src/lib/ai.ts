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
  /** Pro-only specialist workflow; the Edge Function validates the account entitlement. */
  toolKey?: "assessment_marking_studio" | "course_alignment_checker";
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


export async function generateAcademicWorkInBackground(
  input: GenerateInput,
): Promise<GeneratedResult> {
  const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
  if (sessionError || !sessionData.session) {
    throw new Error("Please sign in again to use the academic assistant.");
  }

  let queued: unknown;
  try {
    const response = await supabase.functions.invoke("lecturenex-ai-background", {
      body: { ...input, requestId: crypto.randomUUID(), deviceId: getStableDeviceId() },
    });
    if (response.error) throw new Error(await readFunctionError(response.error));
    queued = response.data;
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : String(cause);
    if (/failed to fetch|networkerror|cors|preflight/i.test(message)) {
      throw new Error("LECTURENEX could not start the background task. Your locally saved task is still available in Offline Drafts.");
    }
    throw new Error(message || "The academic assistant is temporarily unavailable.");
  }

  const job = queued as { success?: boolean; jobId?: string; error?: string };
  if (!job?.success || !job.jobId) {
    throw new Error(job?.error || "LECTURENEX could not start this background task.");
  }

  // The server keeps the generation running independently of this page.
  // Polling only updates the current interface; closing the app does not cancel the job.
  const deadline = Date.now() + 310_000;
  while (Date.now() < deadline) {
    await new Promise((resolve) => window.setTimeout(resolve, 3000));
    const { data: status, error: statusError } = await supabase
      .from("ai_background_jobs")
      .select("status,document_id,safe_error_code")
      .eq("id", job.jobId)
      .maybeSingle();
    if (statusError) {
      throw new Error("Your task is running on the server, but its status could not be checked. It will continue in the background and notify you when complete.");
    }
    if (!status) throw new Error("This background task is no longer available. Check My Library before starting it again.");
    if (status.status === "failed") {
      const code = String(status.safe_error_code || "generation_failed");
      if (code === "daily_limit_reached") throw new Error("Your AI credit allowance has been reached. Your saved task is still available in Offline Drafts.");
      if (code === "background_worker_timeout") throw new Error("The server could not finish this task within its execution window. Your saved task is still available in Offline Drafts.");
      throw new Error("The academic assistant could not complete this task (" + code + "). Your saved task is still available in Offline Drafts.");
    }
    if (status.status === "completed" && typeof status.document_id === "string") {
      const { data: document, error: documentError } = await supabase
        .from("generated_documents")
        .select("id,title,document_type,content_markdown,structured_content,status,created_at")
        .eq("id", status.document_id)
        .maybeSingle();
      if (documentError || !document) {
        throw new Error("Your task finished, but the saved document could not be loaded. Open My Library to refresh your work.");
      }
      return {
        success: true,
        document: {
          id: document.id,
          title: document.title,
          documentType: document.document_type,
          contentMarkdown: document.content_markdown,
          structuredContent: document.structured_content || {},
          status: document.status,
          createdAt: document.created_at,
        },
      };
    }
  }

  throw new Error("Your task is still processing on the LECTURENEX server. You can leave the app; a completion notification will arrive when it is ready.");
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
