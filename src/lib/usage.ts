import { supabase } from "./supabase";

export type PlanKey = "free" | "pro" | "extended_pro";

export interface AccountUsage {
  planKey: PlanKey;
  dailyLimit: number;
  used: number;
  remaining: number;
  maxExamQuestions: number;
  available: boolean;
}

export const DEFAULT_ACCOUNT_USAGE: AccountUsage = {
  planKey: "free",
  dailyLimit: 5,
  used: 0,
  remaining: 5,
  maxExamQuestions: 10,
  available: false,
};

/** Read the signed-in lecturer's plan and successful generations in the last 24h. */
export async function loadAccountUsage(userId: string): Promise<AccountUsage> {
  const [entitlementResult, eventsResult] = await Promise.all([
    supabase.from("user_plan_entitlements")
      .select("plan_key,status,ends_at")
      .eq("owner_user_id", userId)
      .maybeSingle(),
    supabase.from("ai_generation_events")
      .select("id", { count: "exact", head: true })
      .eq("owner_user_id", userId)
      .eq("status", "succeeded")
      .gte("created_at", new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()),
  ]);

  if (entitlementResult.error) throw entitlementResult.error;
  if (eventsResult.error) throw eventsResult.error;

  const entitlement = entitlementResult.data;
  const active = entitlement?.status === "active" &&
    (!entitlement.ends_at || new Date(entitlement.ends_at).getTime() > Date.now());
  const planKey = (active ? entitlement?.plan_key : "free") as PlanKey;
  const safePlanKey: PlanKey = ["free", "pro", "extended_pro"].includes(planKey) ? planKey : "free";

  const { data: plan, error } = await supabase.from("lecturnex_plan_catalog")
    .select("daily_ai_credits,max_exam_questions")
    .eq("plan_key", safePlanKey)
    .eq("enabled", true)
    .maybeSingle();
  if (error) throw error;

  const dailyLimit = Math.max(1, Math.min(100, Number(plan?.daily_ai_credits) || 5));
  const used = Math.max(0, Math.min(dailyLimit, eventsResult.count || 0));
  return {
    planKey: safePlanKey,
    dailyLimit,
    used,
    remaining: Math.max(0, dailyLimit - used),
    maxExamQuestions: Math.max(1, Number(plan?.max_exam_questions) || 10),
    available: true,
  };
}
