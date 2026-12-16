import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "https://lecturenex.davoniumtech.com",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
};

function reply(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: cors });
}

function isoWeekKey(date: Date): string {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const week = Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return reply({ error: "method_not_allowed" }, 405);

  try {
    const url = Deno.env.get("SUPABASE_URL");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !serviceKey) return reply({ error: "server_configuration_missing" }, 500);

    const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: authRow, error: authError } = await admin.from("notification_cron_auth")
      .select("secret").eq("id", true).maybeSingle();
    if (authError || !authRow?.secret || req.headers.get("Authorization") !== `Bearer ${authRow.secret}`) {
      return reply({ error: "unauthorized" }, 401);
    }

    const requestBody = await req.json().catch(() => ({}));
    const dryRun = requestBody?.dryRun === true;
    const now = new Date();
    const sevenDaysAgo = new Date(now.getTime() - 7 * 86400000).toISOString();
    const fourteenDaysAgo = new Date(now.getTime() - 14 * 86400000).toISOString();
    const oneDayAgo = new Date(now.getTime() - 86400000).toISOString();
    const weekKey = isoWeekKey(now);

    const [profilesResult, documentsResult, entitlementsResult] = await Promise.all([
      admin.from("profiles").select("id,preferred_name,created_at,updated_at").limit(10000),
      admin.from("generated_documents").select("owner_user_id,title,created_at").gte("created_at", sevenDaysAgo).limit(10000),
      admin.from("user_plan_entitlements").select("owner_user_id,plan_key,starts_at,ends_at,status").eq("status", "active").limit(10000),
    ]);
    if (profilesResult.error || documentsResult.error || entitlementsResult.error) {
      console.error("Notification scheduler database query failed:", profilesResult.error?.message, documentsResult.error?.message, entitlementsResult.error?.message);
      return reply({ error: "scheduler_data_lookup_failed" }, 500);
    }

    const documentsByUser = new Map<string, Array<{ title: string; created_at: string }>>();
    for (const doc of documentsResult.data || []) {
      const list = documentsByUser.get(doc.owner_user_id) || [];
      list.push({ title: doc.title, created_at: doc.created_at });
      documentsByUser.set(doc.owner_user_id, list);
    }

    const users = new Map<string, { created_at: string; last_sign_in_at: string | null }>();
    for (let page = 1; page <= 10; page++) {
      const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
      if (error) throw new Error("auth_user_lookup_failed");
      for (const user of data.users) users.set(user.id, { created_at: user.created_at, last_sign_in_at: user.last_sign_in_at || null });
      if (data.users.length < 1000) break;
    }

    let welcome = 0, weekly = 0, engagement = 0, freePlanReminders = 0, expired = 0, skipped = 0, failed = 0;
    const send = async (userId: string, event: string, key: string, payload: Record<string, unknown>) => {
      if (dryRun) {
        if (event === "welcome") welcome++;
        else if (event === "weekly_digest") weekly++;
        else if (event === "academic_engagement") engagement++;
        else if (event === "free_plan_reminder") freePlanReminders++;
        else if (event === "subscription_expired") expired++;
        return;
      }
      const response = await fetch(`${url}/functions/v1/lecturenex-push`, {
        method: "POST",
        headers: {
          apikey: Deno.env.get("SUPABASE_ANON_KEY") || "",
          Authorization: `Bearer ${Deno.env.get("SUPABASE_ANON_KEY") || ""}`,
          "x-lecturenex-internal-secret": authRow.secret,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ action: "system_event", userId, event, idempotencyKey: key, ...payload }),
      });
      if (!response.ok) {
        const body = await response.text();
        console.error("Scheduled notification failed", event, userId, response.status, body.slice(0, 300));
        failed++;
        return;
      }
      const result = await response.json();
      if (result.skipped || result.duplicate) skipped++;
      else if (event === "welcome") welcome++;
      else if (event === "weekly_digest") weekly++;
      else if (event === "academic_engagement") engagement++;
      else if (event === "free_plan_reminder") freePlanReminders++;
      else if (event === "subscription_expired") expired++;
    };

    const profiles = profilesResult.data || [];
    const activePaidUsers = new Set((entitlementsResult.data || [])
      .filter((entitlement) =>
        entitlement.plan_key !== "free" &&
        new Date(entitlement.starts_at) <= now &&
        (!entitlement.ends_at || new Date(entitlement.ends_at) > now)
      )
      .map((entitlement) => entitlement.owner_user_id));

    for (const profile of profiles) {
      const authUser = users.get(profile.id);
      if (!authUser) continue;
      const createdAt = new Date(authUser.created_at);
      if (createdAt >= new Date(oneDayAgo)) {
        await send(profile.id, "welcome", `welcome:${profile.id}`, { message: `Welcome to LECTURENEX${profile.preferred_name ? `, ${profile.preferred_name}` : ""}. Your academic workspace is ready. Create a course or prepare your next teaching resource whenever you are ready.` });
      }

      // Gentle plan-discovery reminders for free accounts after one and three inactive days.
      // The last sign-in is part of the idempotency key so a later inactive period can notify again.
      if (!activePaidUsers.has(profile.id)) {
        const lastActivityAt = profile.updated_at || authUser.last_sign_in_at || authUser.created_at;
        const inactiveDays = (now.getTime() - new Date(lastActivityAt).getTime()) / 86400000;
        const activityKey = new Date(lastActivityAt).toISOString().slice(0, 16);
        if (inactiveDays >= 3) {
          await send(profile.id, "free_plan_reminder", `free-plan-reminder:3d:${profile.id}:${activityKey}`, {
            message: "Your LECTURENEX workspace is ready when you return. Explore Pro for rubric-based marking, course alignment and voice-guided help, or Extended Pro for advanced research and academic analytics.",
          });
        } else if (inactiveDays >= 1) {
          await send(profile.id, "free_plan_reminder", `free-plan-reminder:1d:${profile.id}:${activityKey}`, {
            message: "Have you explored what LECTURENEX can do for your teaching? Take a look at the upcoming Pro and Extended Pro tools for academic marking, course alignment and research workflows.",
          });
        }
      }

      const docs = documentsByUser.get(profile.id) || [];
      if (now.getUTCDay() === 1 && docs.length) {
        const latest = docs.sort((a, b) => b.created_at.localeCompare(a.created_at))[0];
        await send(profile.id, "weekly_digest", `weekly:${profile.id}:${weekKey}`, {
          message: `You saved ${docs.length} academic ${docs.length === 1 ? "resource" : "resources"} in the last seven days. Your latest is “${latest.title}”. Open your library to continue.`,
        });
      }

      if (authUser.last_sign_in_at) {
        const lastSignIn = new Date(authUser.last_sign_in_at);
        if (lastSignIn <= new Date(sevenDaysAgo) && lastSignIn >= new Date(fourteenDaysAgo) && docs.length === 0) {
          await send(profile.id, "academic_engagement", `engagement:${profile.id}:${weekKey}`, {
            message: "Your teaching workspace is here whenever you need it. You can pick up where you left off or prepare your next lecture in LECTURENEX.",
          });
        }
      }
    }

    for (const entitlement of entitlementsResult.data || []) {
      if (entitlement.ends_at && new Date(entitlement.ends_at) <= now) {
        await send(entitlement.owner_user_id, "subscription_expired", `expired:${entitlement.owner_user_id}:${entitlement.ends_at}`, { planName: entitlement.plan_key });
      }
    }

    return reply({ success: true, dryRun, processed: profiles.length, welcome, weekly, engagement, freePlanReminders, expired, skipped, failed, week: weekKey });
  } catch (error) {
    console.error("lecturenex-notification-scheduler failed:", error);
    return reply({ error: error instanceof Error ? error.message : "scheduler_failed" }, 500);
  }
});
