import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const ALLOWED_ORIGINS = new Set([
  "https://lecturenex.davoniumtech.com",
  "https://lecturnex.pages.dev",
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:4173",
  "http://127.0.0.1:4173",
]);

function allowedOrigin(origin: string): boolean {
  return ALLOWED_ORIGINS.has(origin) ||
    /^https:\/\/[a-z0-9-]+\.lecturnex\.pages\.dev$/i.test(origin);
}

function headers(origin?: string): HeadersInit {
  return {
    "Access-Control-Allow-Origin": origin && allowedOrigin(origin) ? origin : "https://lecturenex.davoniumtech.com",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
    "Access-Control-Max-Age": "86400",
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Vary": "Origin",
    "X-Content-Type-Options": "nosniff",
  };
}

function reply(body: Record<string, unknown>, status: number, origin?: string): Response {
  return new Response(JSON.stringify(body), { status, headers: headers(origin) });
}

function object(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? value as Record<string, unknown>
    : null;
}

function publishableKey(): string {
  const single = Deno.env.get("SUPABASE_PUBLISHABLE_KEY");
  if (single) return single;
  const keys = Deno.env.get("SUPABASE_PUBLISHABLE_KEYS");
  if (keys) {
    try {
      const parsed = JSON.parse(keys);
      if (typeof parsed?.default === "string") return parsed.default;
      const first = Object.values(parsed || {}).find((value) => typeof value === "string");
      if (typeof first === "string") return first;
    } catch { /* use legacy fallback */ }
  }
  const legacy = Deno.env.get("SUPABASE_ANON_KEY");
  if (legacy) return legacy;
  throw new Error("supabase_publishable_key_not_configured");
}

Deno.serve(async (request: Request): Promise<Response> => {
  const origin = request.headers.get("Origin") || undefined;
  if (origin && !allowedOrigin(origin)) return reply({ error: "origin_not_allowed" }, 403, origin);
  if (request.method === "OPTIONS") return new Response("ok", { status: 200, headers: headers(origin) });
  if (request.method !== "POST") return reply({ error: "method_not_allowed" }, 405, origin);

  const authorization = request.headers.get("Authorization") || "";
  if (!/^Bearer\s+\S+/i.test(authorization)) return reply({ error: "authentication_required" }, 401, origin);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !serviceRoleKey) return reply({ error: "background_service_not_configured" }, 503, origin);

  let rawBody = "";
  try {
    rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > 64_000) {
      return reply({ error: "request_too_large" }, 413, origin);
    }
    const payload = object(JSON.parse(rawBody));
    if (!payload) return reply({ error: "invalid_request_body" }, 400, origin);

    const key = publishableKey();
    const userDb = createClient(supabaseUrl, key, {
      global: { headers: { Authorization: authorization } },
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });
    const adminDb = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });

    const token = authorization.replace(/^Bearer\s+/i, "");
    const { data: authData, error: authError } = await userDb.auth.getUser(token);
    if (authError || !authData.user) return reply({ error: "invalid_session" }, 401, origin);

    const taskType = String(payload.taskType || "");
    const topic = String(payload.topic || "").trim().slice(0, 250);
    const allowedTasks = new Set([
      "lecture_notes", "lesson_plan", "exam_questions", "marking_guide",
      "course_outline", "research_summary", "presentation_deck",
    ]);
    if (!allowedTasks.has(taskType) || topic.length < 3) {
      return reply({ error: "invalid_academic_task" }, 400, origin);
    }

    // Reject Pro-only specialist requests before creating a background job.
    // The AI function repeats this check before consuming credits or generating.
    const rawExtraContext = typeof payload.extraContext === "string" ? payload.extraContext : "";
    const embeddedTool = rawExtraContext.match(/^\[LECTURENEX_PRO_TOOL:(assessment_marking_studio|course_alignment_checker)\]/)?.[1] || "";
    const toolKey = String(payload.toolKey || embeddedTool).trim().slice(0, 60);
    if (toolKey) {
      const validTool = toolKey === "assessment_marking_studio" || toolKey === "course_alignment_checker";
      const matchingTask = (toolKey === "assessment_marking_studio" && taskType === "marking_guide") ||
        (toolKey === "course_alignment_checker" && taskType === "course_outline");
      if (!validTool || !matchingTask) {
        return reply({ error: "unsupported_specialist_tool", code: "unsupported_specialist_tool" }, 400, origin);
      }
      const { data: entitlement, error: entitlementError } = await userDb
        .from("user_plan_entitlements")
        .select("plan_key,status,ends_at")
        .eq("owner_user_id", authData.user.id)
        .maybeSingle();
      if (entitlementError) {
        console.error("Background specialist entitlement lookup failed:", entitlementError.message);
        return reply({ error: "plan_lookup_unavailable", code: "plan_lookup_unavailable" }, 503, origin);
      }
      const active = entitlement?.status === "active" &&
        (!entitlement?.ends_at || new Date(entitlement.ends_at).getTime() > Date.now());
      const requestedPlanKey = active ? String(entitlement?.plan_key || "free") : "free";
      const planKey = requestedPlanKey === "extended_pro" ? "pro" : requestedPlanKey;
      const { data: plan, error: planError } = await userDb
        .from("lecturnex_plan_catalog")
        .select("assessment_marking_studio_enabled,course_alignment_checker_enabled")
        .eq("plan_key", planKey)
        .eq("enabled", true)
        .maybeSingle();
      if (planError) {
        console.error("Background specialist plan lookup failed:", planError.message);
        return reply({ error: "plan_lookup_unavailable", code: "plan_lookup_unavailable" }, 503, origin);
      }
      const enabled = toolKey === "assessment_marking_studio"
        ? plan?.assessment_marking_studio_enabled === true
        : plan?.course_alignment_checker_enabled === true;
      if (!enabled) {
        return reply({ error: "pro_tool_plan_required", code: "pro_tool_plan_required", requiredPlan: "pro" }, 403, origin);
      }
      if (rawExtraContext.replace(/^\[LECTURENEX_PRO_TOOL:(?:assessment_marking_studio|course_alignment_checker)\]\s*/, "").trim().length < 100) {
        return reply({ error: "specialist_tool_context_required", code: "specialist_tool_context_required" }, 400, origin);
      }
    }

    if (typeof payload.deviceId !== "string" || typeof payload.requestId !== "string") {
      return reply({ error: "device_identity_required" }, 400, origin);
    }

    const { data: job, error: insertError } = await userDb
      .from("ai_background_jobs")
      .insert({
        owner_user_id: authData.user.id,
        task_type: taskType,
        topic,
        status: "queued",
      })
      .select("id,status")
      .single();
    if (insertError || !job) {
      console.error("Could not create background AI job:", insertError?.message || "empty_job");
      return reply({ error: "background_job_create_failed" }, 503, origin);
    }

    const runGeneration = async () => {
      try {
        const { error: startError } = await adminDb
          .from("ai_background_jobs")
          .update({ status: "running", updated_at: new Date().toISOString() })
          .eq("id", job.id)
          .eq("owner_user_id", authData.user.id);
        if (startError) throw new Error("background_job_start_failed");

        const aiResponse = await fetch(`${supabaseUrl}/functions/v1/lecturnex-ai`, {
          method: "POST",
          headers: {
            Authorization: authorization,
            apikey: key,
            Origin: origin && allowedOrigin(origin) ? origin : "https://lecturenex.davoniumtech.com",
            "Content-Type": "application/json",
          },
          body: rawBody,
        });
        const result = await aiResponse.json().catch(() => ({}));
        const resultObject = object(result);
        if (!aiResponse.ok || resultObject?.success !== true || !object(resultObject.document)) {
          const code = typeof resultObject?.code === "string"
            ? resultObject.code.slice(0, 80)
            : "generation_failed";
          await adminDb.from("ai_background_jobs").update({
            status: "failed",
            safe_error_code: code,
            finished_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          }).eq("id", job.id).eq("owner_user_id", authData.user.id);
          console.error("Background AI generation failed:", { jobId: job.id, status: aiResponse.status, code });
          return;
        }

        const document = object(resultObject.document)!;
        const documentId = typeof document.id === "string" ? document.id : null;
        if (!documentId) throw new Error("generated_document_id_missing");
        const { error: completeError } = await adminDb.from("ai_background_jobs").update({
          status: "completed",
          document_id: documentId,
          safe_error_code: null,
          finished_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }).eq("id", job.id).eq("owner_user_id", authData.user.id);
        if (completeError) throw new Error("background_job_complete_failed");
      } catch (error) {
        console.error("Background AI worker error:", error);
        await adminDb.from("ai_background_jobs").update({
          status: "failed",
          safe_error_code: "background_worker_error",
          finished_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }).eq("id", job.id).eq("owner_user_id", authData.user.id);
      }
    };

    // Supabase keeps this Edge Function instance alive after the HTTP response
    // until the generation promise settles, subject to the platform execution cap.
    EdgeRuntime.waitUntil(runGeneration());

    return reply({
      success: true,
      jobId: job.id,
      status: "queued",
      message: "Your academic task has started on the LECTURENEX server.",
    }, 202, origin);
  } catch (error) {
    console.error("Background AI request failed:", error);
    return reply({ error: "background_request_failed" }, 500, origin);
  }
});
