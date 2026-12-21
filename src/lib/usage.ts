import { supabase } from "./supabase";

export type PlanKey = "free" | "pro";

export interface PlanSummary {
  planKey: PlanKey;
  displayName: string;
  dailyCredits: number;
  maxExamQuestions: number;
  maxPresentationSlides: number;
  maxCourses: number;
  maxLibraryDocuments: number;
  maxLibraryBytes: number;
  maxActiveWorkflows: number;
  assessmentMarkingStudioEnabled: boolean;
  courseAlignmentCheckerEnabled: boolean;
}

export interface AccountUsage {
  planKey: PlanKey;
  dailyLimit: number;
  used: number;
  remaining: number;
  /** Next successful request to leave the rolling 24-hour window. */
  nextCreditAt: string | null;
  planStartsAt: string | null;
  planEndsAt: string | null;
  planEntitlementStatus: string | null;
  maxExamQuestions: number;
  maxPresentationSlides: number;
  maxCourses: number;
  coursesUsed: number;
  libraryDocumentsUsed: number;
  maxLibraryDocuments: number;
  libraryBytesUsed: number;
  maxLibraryBytes: number;
  activeWorkflowsUsed: number;
  maxActiveWorkflows: number;
  available: boolean;
  plans: PlanSummary[];
}

export const DEFAULT_ACCOUNT_USAGE: AccountUsage = {
  planKey: "free",
  dailyLimit: 3,
  used: 0,
  remaining: 3,
  nextCreditAt: null,
  planStartsAt: null,
  planEndsAt: null,
  planEntitlementStatus: null,
  maxExamQuestions: 5,
  maxPresentationSlides: 5,
  maxCourses: 5,
  coursesUsed: 0,
  libraryDocumentsUsed: 0,
  maxLibraryDocuments: 150,
  libraryBytesUsed: 0,
  maxLibraryBytes: 10 * 1024 * 1024,
  activeWorkflowsUsed: 0,
  maxActiveWorkflows: 3,
  available: false,
  plans: [
    { planKey: "free", displayName: "Free", dailyCredits: 3, maxExamQuestions: 5, maxPresentationSlides: 5, maxCourses: 5, maxLibraryDocuments: 150, maxLibraryBytes: 10 * 1024 * 1024, maxActiveWorkflows: 3, assessmentMarkingStudioEnabled: false, courseAlignmentCheckerEnabled: false },
    { planKey: "pro", displayName: "Premium", dailyCredits: 15, maxExamQuestions: 100, maxPresentationSlides: 30, maxCourses: 100, maxLibraryDocuments: 3000, maxLibraryBytes: 100 * 1024 * 1024, maxActiveWorkflows: 100, assessmentMarkingStudioEnabled: true, courseAlignmentCheckerEnabled: true },
  ],
};

/** Read the signed-in lecturer's plan and successful generations in the last 24h. */
export async function loadAccountUsage(userId: string): Promise<AccountUsage> {
  const [entitlementResult, eventsResult, plansResult, workspaceResult] = await Promise.all([
    supabase.from("user_plan_entitlements")
      .select("plan_key,status,starts_at,ends_at")
      .eq("owner_user_id", userId)
      .maybeSingle(),
    supabase.from("ai_generation_events")
      .select("created_at", { count: "exact" })
      .eq("owner_user_id", userId)
      .eq("status", "succeeded")
      .gte("created_at", new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString())
      .order("created_at", { ascending: true })
      .limit(1000),
    supabase.from("lecturnex_plan_catalog")
      .select("plan_key,display_name,daily_ai_credits,max_exam_questions,max_presentation_slides,max_courses,max_library_documents,max_library_bytes,max_active_workflows,assessment_marking_studio_enabled,course_alignment_checker_enabled")
      .eq("enabled", true)
      .order("daily_ai_credits"),
    supabase.rpc("get_lecturnex_workspace_usage"),
  ]);

  if (entitlementResult.error) throw entitlementResult.error;
  if (eventsResult.error) throw eventsResult.error;
  if (plansResult.error) throw plansResult.error;
  if (workspaceResult.error) throw workspaceResult.error;

  const entitlement = entitlementResult.data;
  const active = entitlement?.status === "active" &&
    (!entitlement.ends_at || new Date(entitlement.ends_at).getTime() > Date.now());
  const rawPlanKey = active ? String(entitlement?.plan_key || "free") : "free";
  // Legacy Extended Pro entitlements are folded into the single Pro tier.
  const safePlanKey: PlanKey = rawPlanKey === "pro" || rawPlanKey === "extended_pro" ? "pro" : "free";

  const plans: PlanSummary[] = (plansResult.data || []).filter((plan) => plan.plan_key === "free" || plan.plan_key === "pro").map((plan) => ({
    planKey: plan.plan_key as PlanKey,
    displayName: plan.plan_key === "pro" ? "Premium" : plan.display_name,
    dailyCredits: Math.max(1, Math.min(100, Number(plan.daily_ai_credits) || 3)),
    maxExamQuestions: Math.max(1, Math.min(100, Number(plan.max_exam_questions) || 5)),
    maxPresentationSlides: Math.max(5, Math.min(30, Number(plan.max_presentation_slides) || 5)),
    maxCourses: Math.max(1, Math.min(500, Number(plan.max_courses) || 5)),
    maxLibraryDocuments: Math.max(1, Math.min(10000, Number(plan.max_library_documents) || 150)),
    maxLibraryBytes: Math.max(1024 * 1024, Math.min(2 * 1024 * 1024 * 1024, Number(plan.max_library_bytes) || 10 * 1024 * 1024)),
    maxActiveWorkflows: Math.max(1, Math.min(1000, Number(plan.max_active_workflows) || 3)),
    assessmentMarkingStudioEnabled: plan.assessment_marking_studio_enabled === true,
    courseAlignmentCheckerEnabled: plan.course_alignment_checker_enabled === true,
  }));
  const plan = plans.find((item) => item.planKey === safePlanKey) || plans[0];
  if (!plan) throw new Error("No enabled LECTURENEX plans are available.");

  const dailyLimit = plan.dailyCredits;
  const totalLiveGenerations = Math.max(0, eventsResult.count || 0);
  const used = Math.min(dailyLimit, totalLiveGenerations);
  // If a plan was downgraded, earlier expiries may only bring usage down to
  // the new allowance. Wait for the next event after that point to unlock one.
  const nextUnlockIndex = Math.max(0, totalLiveGenerations - dailyLimit);
  const nextUnlockGeneration = eventsResult.data?.[nextUnlockIndex]?.created_at;
  const nextCreditAt = nextUnlockGeneration
    ? new Date(new Date(nextUnlockGeneration).getTime() + 24 * 60 * 60 * 1000).toISOString()
    : null;
  const workspace = (workspaceResult.data || {}) as Record<string, unknown>;
  const library = (workspace.library || {}) as Record<string, unknown>;
  const workflows = (workspace.active_workflows || {}) as Record<string, unknown>;
  return {
    planKey: safePlanKey,
    dailyLimit,
    used,
    remaining: Math.max(0, dailyLimit - used),
    nextCreditAt,
    planStartsAt: entitlement?.starts_at || null,
    planEndsAt: entitlement?.ends_at || null,
    planEntitlementStatus: entitlement?.status || null,
    maxExamQuestions: plan.maxExamQuestions,
    maxPresentationSlides: plan.maxPresentationSlides,
    maxCourses: plan.maxCourses,
    coursesUsed: Math.max(0, Number(((workspace.courses || {}) as Record<string, unknown>).used) || 0),
    libraryDocumentsUsed: Math.max(0, Number(library.used) || 0),
    maxLibraryDocuments: Math.max(1, Number(library.limit) || plan.maxLibraryDocuments),
    libraryBytesUsed: Math.max(0, Number(library.bytes_used) || 0),
    maxLibraryBytes: Math.max(1024 * 1024, Number(library.bytes_limit) || plan.maxLibraryBytes),
    activeWorkflowsUsed: Math.max(0, Number(workflows.used) || 0),
    maxActiveWorkflows: Math.max(1, Number(workflows.limit) || plan.maxActiveWorkflows),
    available: true,
    plans,
  };
}


/** Format the next rolling-window credit unlock in lecturer-friendly units. */
export function formatCreditCountdown(timestamp: string, now = Date.now()): string {
  const unlockAt = Date.parse(timestamp);
  if (!Number.isFinite(unlockAt)) return "Time unavailable";
  const milliseconds = unlockAt - now;
  if (milliseconds <= 0) return "Available now";
  const totalMinutes = Math.ceil(milliseconds / 60_000);
  const days = Math.floor(totalMinutes / 1_440);
  const hours = Math.floor((totalMinutes % 1_440) / 60);
  const minutes = totalMinutes % 60;
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${Math.max(1, minutes)}m`;
}
