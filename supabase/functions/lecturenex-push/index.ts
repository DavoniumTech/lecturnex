import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "https://lecturenex.davoniumtech.com",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-lecturenex-internal-secret",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
};

function reply(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: cors });
}

function base64url(input: Uint8Array | string): string {
  const bytes = typeof input === "string" ? new TextEncoder().encode(input) : input;
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

function pemToBytes(pem: string): Uint8Array {
  const clean = pem.replace(/-----BEGIN PRIVATE KEY-----|-----END PRIVATE KEY-----|\s/g, "");
  const binary = atob(clean);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

async function getGoogleAccessToken(serviceAccount: { client_email: string; private_key: string }): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = base64url(JSON.stringify({
    iss: serviceAccount.client_email,
    scope: "https://www.googleapis.com/auth/firebase.messaging",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  }));
  const unsigned = header + "." + claims;
  const key = await crypto.subtle.importKey("pkcs8", pemToBytes(serviceAccount.private_key),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const signature = new Uint8Array(await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(unsigned)));
  const assertion = unsigned + "." + base64url(signature);
  const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });
  const tokenData = await tokenResponse.json();
  if (!tokenResponse.ok || typeof tokenData.access_token !== "string") {
    console.error("Google OAuth token exchange failed:", tokenData.error || tokenResponse.status);
    throw new Error("fcm_authentication_failed");
  }
  return tokenData.access_token;
}

type EventTemplate = {
  category: string;
  preference: string;
  title: string;
  body: (payload: Record<string, unknown>) => string;
  actionUrl: string;
};

const templates: Record<string, EventTemplate> = {
  welcome: {
    category: "security",
    preference: "security_enabled",
    title: "Welcome to LECTURENEX",
    body: (p) => String(p.message || "Your academic workspace is ready. Start by setting up a course or preparing your next teaching resource."),
    actionUrl: "https://lecturenex.davoniumtech.com/#home",
  },
  academic_completed: {
    category: "academic",
    preference: "academic_enabled",
    title: "Your academic work is ready",
    body: (p) => `${String(p.documentTitle || "Your academic document")} has been generated and saved to My Library.`,
    actionUrl: "https://lecturenex.davoniumtech.com/#library",
  },
  payment_success: {
    category: "billing",
    preference: "billing_enabled",
    title: "Payment confirmed",
    body: (p) => `Your ${String(p.planName || "LECTURENEX plan")} payment has been confirmed.`,
    actionUrl: "https://lecturenex.davoniumtech.com/#settings",
  },
  payment_failed: {
    category: "billing",
    preference: "billing_enabled",
    title: "Payment needs attention",
    body: (p) => `We could not confirm your ${String(p.planName || "subscription")} payment. Please review your billing details.`,
    actionUrl: "https://lecturenex.davoniumtech.com/#settings",
  },
  subscription_renewal: {
    category: "billing",
    preference: "billing_enabled",
    title: "Your subscription was renewed",
    body: (p) => `Your ${String(p.planName || "LECTURENEX")} subscription has been renewed successfully.`,
    actionUrl: "https://lecturenex.davoniumtech.com/#settings",
  },
  subscription_expired: {
    category: "billing",
    preference: "billing_enabled",
    title: "Your subscription has expired",
    body: (p) => `Your ${String(p.planName || "LECTURENEX")} subscription has expired. Review Plans & Usage to choose what works for you.`,
    actionUrl: "https://lecturenex.davoniumtech.com/#usage",
  },
  account_security: {
    category: "security",
    preference: "security_enabled",
    title: "Important account security update",
    body: (p) => String(p.message || "There has been an important change to your LECTURENEX account. Review your account if you do not recognise this activity."),
    actionUrl: "https://lecturenex.davoniumtech.com/#settings",
  },
  free_plan_reminder: {
    category: "academic",
    preference: "engagement_enabled",
    title: "Keep growing with LECTURENEX Pro",
    body: (p) => String(p.message || "You have more room to do with LECTURENEX. Explore Pro to discover the advanced academic tools being prepared for lecturers."),
    actionUrl: "https://lecturenex.davoniumtech.com/#usage",
  },
  academic_engagement: {
    category: "academic",
    preference: "engagement_enabled",
    title: "A gentle academic reminder",
    body: (p) => String(p.message || "Your academic workspace is ready whenever you want to continue your teaching preparation."),
    actionUrl: "https://lecturenex.davoniumtech.com/#home",
  },
  weekly_digest: {
    category: "academic",
    preference: "weekly_digest_enabled",
    title: "Your weekly LECTURENEX digest",
    body: (p) => String(p.message || "Here is your weekly academic workspace summary. Open LECTURENEX to review your recent work."),
    actionUrl: "https://lecturenex.davoniumtech.com/#home",
  },
  product_update: {
    category: "product",
    preference: "product_updates_enabled",
    title: "A LECTURENEX update",
    body: (p) => String(p.message || "There is a new LECTURENEX improvement to explore."),
    actionUrl: "https://lecturenex.davoniumtech.com/",
  },
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return reply({ error: "method_not_allowed" }, 405);

  const authorization = req.headers.get("Authorization") || "";
  const internalSecret = req.headers.get("x-lecturenex-internal-secret") || "";
  if (!authorization.startsWith("Bearer ") && !internalSecret) return reply({ error: "unauthorized" }, 401);

  try {
    const url = Deno.env.get("SUPABASE_URL");
    const anon = Deno.env.get("SUPABASE_ANON_KEY") || Deno.env.get("SUPABASE_PUBLISHABLE_KEY");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const serviceJson = Deno.env.get("FCM_SERVICE_ACCOUNT_JSON");
    if (!url || !anon || !serviceRoleKey) throw new Error("supabase_environment_missing");

    const admin = createClient(url, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    let isSystemCall = false;
    if (internalSecret) {
      const { data: cronAuth, error: cronAuthError } = await admin.from("notification_cron_auth")
        .select("secret").eq("id", true).maybeSingle();
      if (cronAuthError || !cronAuth?.secret || cronAuth.secret !== internalSecret) return reply({ error: "unauthorized" }, 401);
      isSystemCall = true;
    }
    const body = await req.json().catch(() => ({}));
    const action = String(body?.action || "");
    if (!["test", "event", "system_event", "release_device"].includes(action)) return reply({ error: "unsupported_action" }, 400);
    if (action === "system_event" && !isSystemCall) return reply({ error: "forbidden" }, 403);
    if (action !== "system_event" && isSystemCall) return reply({ error: "forbidden" }, 403);

    const supabase = !isSystemCall ? createClient(url, anon, {
      global: { headers: { Authorization: authorization } },
      auth: { persistSession: false, autoRefreshToken: false },
    }) : null;
    let userId = "";
    if (!isSystemCall) {
      const { data: userData, error: userError } = await supabase!.auth.getUser();
      if (userError || !userData.user) return reply({ error: "unauthorized" }, 401);
      userId = userData.user.id;
    } else {
      userId = String(body.userId || "");
      if (!/^[0-9a-f-]{36}$/i.test(userId)) return reply({ error: "invalid_user_id" }, 400);
    }

    if (action === "release_device") {
      const previousUserId = String(body.previousUserId || "");
      const fcmToken = String(body.fcmToken || "");
      const clientDeviceId = String(body.clientDeviceId || "");
      const validUserId = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(previousUserId);
      const validDeviceId = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(clientDeviceId);
      const validToken = fcmToken.length >= 20 && fcmToken.length <= 4096;
      if (!validUserId || (!validDeviceId && !validToken)) {
        return reply({ error: "invalid_device_release_request" }, 400);
      }
      // Detach every token created by this browser profile, including rotated
      // Firebase tokens, plus the exact current token for older rows.
      if (validDeviceId) {
        const { error: deviceError } = await admin.from("push_devices")
          .update({ enabled: false, last_seen_at: new Date().toISOString() })
          .eq("owner_user_id", previousUserId)
          .eq("client_device_id", clientDeviceId)
          .eq("enabled", true);
        if (deviceError) {
          console.error("Previous account browser devices could not be detached:", deviceError.message);
          return reply({ error: "device_release_failed" }, 500);
        }
      }
      if (validToken) {
        const { error: tokenError } = await admin.from("push_devices")
          .update({ enabled: false, last_seen_at: new Date().toISOString() })
          .eq("owner_user_id", previousUserId)
          .eq("fcm_token", fcmToken)
          .eq("enabled", true);
        if (tokenError) {
          console.error("Previous account push token could not be detached:", tokenError.message);
          return reply({ error: "device_release_failed" }, 500);
        }
      }
      return reply({ success: true, released: true });
    }

    const { data: prefs, error: prefsError } = await admin.from("notification_preferences")
      .select("in_app_enabled,push_enabled,billing_enabled,academic_enabled,product_updates_enabled,weekly_digest_enabled,security_enabled,engagement_enabled")
      .eq("owner_user_id", userId)
      .maybeSingle();
    if (prefsError) throw new Error("notification_preferences_lookup_failed");

    let title = "LECTURENEX notification test";
    let messageBody = "Your notification centre is connected. This is a test message.";
    let category = "system";
    let actionUrl = "https://lecturenex.davoniumtech.com/#notifications";
    let dedupeKey: string | null = null;
    let preferenceKey: string | null = null;

    if (action === "event" || action === "system_event") {
      const eventName = String(body.event || "");
      const template = templates[eventName];
      if (!template) return reply({ error: "unsupported_notification_event" }, 400);
      // Defense in depth: product updates can only ever target the verified owner.
      if (eventName === "product_update") {
        if (!isSystemCall) return reply({ error: "owner_only_notification" }, 403);
        const { data: targetResult, error: targetError } = await admin.auth.admin.getUserById(userId);
        const target = targetResult?.user;
        if (targetError || !target ||
            (target.email || "").trim().toLowerCase() !== "davoniumtech@gmail.com" ||
            !target.email_confirmed_at ||
            target.app_metadata?.role !== "admin" ||
            target.app_metadata?.is_lecturnex_owner !== true) {
          return reply({ error: "owner_only_notification" }, 403);
        }
      }
      if (action === "event" && !["academic_completed", "account_security"].includes(eventName)) return reply({ error: "event_requires_trusted_backend" }, 403);
      if (prefs?.[template.preference] === false) return reply({ success: true, skipped: true, reason: "category_disabled" });
      title = template.title;
      messageBody = template.body(body as Record<string, unknown>).slice(0, 500);
      category = template.category;
      actionUrl = template.actionUrl;
      preferenceKey = template.preference;
      const suppliedKey = String(body.idempotencyKey || "");
      if (!suppliedKey || suppliedKey.length > 180) return reply({ error: "idempotency_key_required" }, 400);
      dedupeKey = `${eventName}:${suppliedKey}`;
    }

    let inAppCreated = false;
    if (prefs?.in_app_enabled !== false) {
      const { error: notificationError } = await admin.from("notifications").insert({
        owner_user_id: userId,
        category,
        title,
        body: messageBody,
        action_url: actionUrl,
        dedupe_key: dedupeKey,
      });
      if (notificationError?.code === "23505" && dedupeKey) {
        return reply({ success: true, duplicate: true, sent: 0, failed: 0, inAppCreated: false });
      }
      if (notificationError) {
        console.error("In-app notification insert failed:", notificationError.message);
        throw new Error("in_app_notification_create_failed");
      }
      inAppCreated = true;
    }

    if (prefs?.push_enabled !== true) {
      return reply({
        success: inAppCreated,
        sent: 0,
        failed: 0,
        inAppCreated,
        message: inAppCreated ? "In-app notification created. Push is disabled in preferences." : "Notifications are disabled in preferences.",
      });
    }

    const { data: devices, error: deviceError } = await admin.from("push_devices")
      .select("id,fcm_token")
      .eq("owner_user_id", userId)
      .eq("enabled", true)
      .not("fcm_token", "is", null);
    if (deviceError) throw new Error("device_lookup_failed");
    if (!devices?.length) {
      return reply({ success: inAppCreated, sent: 0, failed: 0, inAppCreated, message: "No registered push device was found for this account." });
    }
    if (!serviceJson) throw new Error("fcm_service_account_not_configured");
    const serviceAccount = JSON.parse(serviceJson);
    if (serviceAccount.project_id !== "lecturenex" || !serviceAccount.client_email || !serviceAccount.private_key) {
      throw new Error("invalid_fcm_service_account");
    }

    const accessToken = await getGoogleAccessToken(serviceAccount);
    const results: Array<{ deviceId: string; success: boolean }> = [];
    for (const device of devices) {
      // OS/browser notification clicks always land in the in-app notification centre.
      // The notification row itself retains its contextual action_url for in-app navigation.
      const destination = "https://lecturenex.davoniumtech.com/#notifications";
      const response = await fetch(`https://fcm.googleapis.com/v1/projects/${serviceAccount.project_id}/messages:send`, {
        method: "POST",
        headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          message: {
            token: device.fcm_token,
            notification: { title, body: messageBody },
            data: { type: action === "test" ? "test" : category, url: destination },
            webpush: {
              fcm_options: { link: destination },
              notification: { icon: "https://lecturenex.davoniumtech.com/icons/lecturenex-icon-192.png" },
            },
          },
        }),
      });
      results.push({ deviceId: device.id, success: response.ok });
      if (!response.ok) {
        const errorBody = await response.text();
        console.error("FCM send failed for device", device.id, response.status, errorBody.slice(0, 500));
        if (response.status === 404 || errorBody.includes("UNREGISTERED")) {
          await admin.from("push_devices").update({ enabled: false }).eq("id", device.id);
        }
      }
    }

    const sent = results.filter((result) => result.success).length;
    return reply({
      success: sent > 0 || inAppCreated,
      sent,
      failed: results.length - sent,
      inAppCreated,
      message: sent > 0 ? "Notification sent." : inAppCreated ? "In-app notification created, but push delivery failed." : "No notification could be delivered.",
    }, sent > 0 || inAppCreated ? 200 : 502);
  } catch (error) {
    const message = error instanceof Error ? error.message : "unexpected_error";
    console.error("lecturenex-push error:", message);
    const safe = ["fcm_service_account_not_configured", "fcm_authentication_failed", "invalid_fcm_service_account", "supabase_environment_missing", "in_app_notification_create_failed", "notification_preferences_lookup_failed"].includes(message)
      ? message
      : "notification_send_failed";
    return reply({ error: safe }, 500);
  }
});
