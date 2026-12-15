import { supabase } from "./supabase";

export type PlanKey = "free" | "pro" | "extended_pro";

export interface PlanSummary {
  planKey: PlanKey;
  displayName: string;
  dailyCredits: number;
  maxExamQuestions: number;
  maxPresentationSlides: number;
  maxCourses: number;
}

export interface AccountUsage {
  planKey: PlanKey;
  dailyLimit: number;
  used: number;
  remaining: number;
  maxExamQuestions: number;
  maxPresentationSlides: number;
  maxCourses: number;
  available: boolean;
  plans: PlanSummary[];
}

export const DEFAULT_ACCOUNT_USAGE: AccountUsage = {
  planKey: "free",
  dailyLimit: 5,
  used: 0,
  remaining: 5,
  maxExamQuestions: 5,
  maxPresentationSlides: 5,
  maxCourses: 5,
  available: false,
  plans: [
    { planKey: "free", displayName: "Free", dailyCredits: 5, maxExamQuestions: 5, maxPresentationSlides: 5, maxCourses: 5 },
    { planKey: "pro", displayName: "Pro", dailyCredits: 30, maxExamQuestions: 50, maxPresentationSlides: 15, maxCourses: 25 },
    { planKey: "extended_pro", displayName: "Extended Pro", dailyCredits: 100, maxExamQuestions: 100, maxPresentationSlides: 30, maxCourses: 100 },
  ],
};

/** Read the signed-in lecturer's plan and successful generations in the last 24h. */
export async function loadAccountUsage(userId: string): Promise<AccountUsage> {
  const [entitlementResult, eventsResult, plansResult] = await Promise.all([
    supabase.from("user_plan_entitlements")
      .select("plan_key,status,ends_at")
      .eq("owner_user_id", userId)
      .maybeSingle(),
    supabase.from("ai_generation_events")
      .select("id", { count: "exact", head: true })
      .eq("owner_user_id", userId)
      .eq("status", "succeeded")
      .gte("created_at", new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()),
    supabase.from("lecturnex_plan_catalog")
      .select("plan_key,display_name,daily_ai_credits,max_exam_questions,max_presentation_slides,max_courses")
      .eq("enabled", true)
      .order("daily_ai_credits"),
  ]);

  if (entitlementResult.error) throw entitlementResult.error;
  if (eventsResult.error) throw eventsResult.error;
  if (plansResult.error) throw plansResult.error;

  const entitlement = entitlementResult.data;
  const active = entitlement?.status === "active" &&
    (!entitlement.ends_at || new Date(entitlement.ends_at).getTime() > Date.now());
  const planKey = (active ? entitlement?.plan_key : "free") as PlanKey;
  const safePlanKey: PlanKey = ["free", "pro", "extended_pro"].includes(planKey) ? planKey : "free";

  const plans: PlanSummary[] = (plansResult.data || []).map((plan) => ({
    planKey: plan.plan_key as PlanKey,
    displayName: plan.display_name,
    dailyCredits: Math.max(1, Math.min(100, Number(plan.daily_ai_credits) || 5)),
    maxExamQuestions: Math.max(1, Math.min(100, Number(plan.max_exam_questions) || 5)),
    maxPresentationSlides: Math.max(5, Math.min(30, Number(plan.max_presentation_slides) || 5)),
    maxCourses: Math.max(1, Math.min(500, Number(plan.max_courses) || 5)),
  }));
  const plan = plans.find((item) => item.planKey === safePlanKey) || plans[0];
  if (!plan) throw new Error("No enabled LECTURENEX plans are available.");

  const dailyLimit = plan.dailyCredits;
  const used = Math.max(0, Math.min(dailyLimit, eventsResult.count || 0));
  return {
    planKey: safePlanKey,
    dailyLimit,
    used,
    remaining: Math.max(0, dailyLimit - used),
    maxExamQuestions: plan.maxExamQuestions,
    maxPresentationSlides: plan.maxPresentationSlides,
    maxCourses: plan.maxCourses,
    available: true,
    plans,
  };
}
