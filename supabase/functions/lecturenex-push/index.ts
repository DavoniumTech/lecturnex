import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "https://lecturenex.davoniumtech.com",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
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

async function getGoogleAccessToken(serviceAccount: {
  client_email: string;
  private_key: string;
}): Promise<string> {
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
  const key = await crypto.subtle.importKey(
    "pkcs8",
    pemToBytes(serviceAccount.private_key),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = new Uint8Array(await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    key,
    new TextEncoder().encode(unsigned),
  ));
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

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return reply({ error: "method_not_allowed" }, 405);

  const authorization = req.headers.get("Authorization") || "";
  if (!authorization.startsWith("Bearer ")) return reply({ error: "unauthorized" }, 401);

  try {
    const url = Deno.env.get("SUPABASE_URL");
    const anon = Deno.env.get("SUPABASE_ANON_KEY") || Deno.env.get("SUPABASE_PUBLISHABLE_KEY");
    const serviceJson = Deno.env.get("FCM_SERVICE_ACCOUNT_JSON");
    if (!url || !anon) throw new Error("supabase_environment_missing");
    if (!serviceJson) throw new Error("fcm_service_account_not_configured");

    const supabase = createClient(url, anon, {
      global: { headers: { Authorization: authorization } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: userData, error: userError } = await supabase.auth.getUser();
    if (userError || !userData.user) return reply({ error: "unauthorized" }, 401);

    const body = await req.json().catch(() => ({}));
    if (body?.action !== "test") return reply({ error: "unsupported_action" }, 400);

    const { data: prefs } = await supabase
      .from("notification_preferences")
      .select("push_enabled")
      .eq("owner_user_id", userData.user.id)
      .maybeSingle();
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!serviceRoleKey) throw new Error("notification_admin_not_configured");
    const admin = createClient(url, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    let inAppCreated = false;
    if (prefs?.in_app_enabled !== false) {
      const { error: notificationError } = await admin.from("notifications").insert({
        owner_user_id: userData.user.id,
        category: "system",
        title: "LECTURENEX notification test",
        body: "Your in-app notification centre is connected. This is a test message.",
        action_url: "https://lecturenex.davoniumtech.com/#notifications",
      });
      if (notificationError) {
        console.error("In-app test notification insert failed:", notificationError.message);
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
        message: inAppCreated
          ? "In-app test created. Enable outside-app notifications in Settings to test browser push."
          : "In-app notifications are disabled in your preferences.",
      });
    }

    const { data: devices, error: deviceError } = await supabase
      .from("push_devices")
      .select("id,fcm_token,fcm_fid")
      .eq("owner_user_id", userData.user.id)
      .eq("enabled", true)
      .or("fcm_fid.not.is.null,fcm_token.not.is.null");
    if (deviceError) throw new Error("device_lookup_failed");
    if (!devices?.length) {
      return reply({
        success: inAppCreated,
        sent: 0,
        failed: 0,
        inAppCreated,
        message: "The in-app test was created, but this account has no registered push device yet. Enable notifications on this browser first.",
      });
    }

    const serviceAccount = JSON.parse(serviceJson);
    if (serviceAccount.project_id !== "lecturenex" || !serviceAccount.client_email || !serviceAccount.private_key) {
      throw new Error("invalid_fcm_service_account");
    }

    const accessToken = await getGoogleAccessToken(serviceAccount);
    const results: Array<{ deviceId: string; success: boolean }> = [];
    for (const device of devices) {
      const response = await fetch(
        `https://fcm.googleapis.com/v1/projects/${serviceAccount.project_id}/messages:send`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: {
              ...(device.fcm_fid ? { fid: device.fcm_fid } : { token: device.fcm_token }),
              notification: {
                title: "LECTURENEX notification test",
                body: "Alhamdulillah! Outside-app notifications are connected on this device.",
              },
              data: { type: "test", url: "https://lecturenex.davoniumtech.com/" },
              webpush: {
                fcm_options: { link: "https://lecturenex.davoniumtech.com/" },
                notification: { icon: "https://lecturenex.davoniumtech.com/icons/lecturenex-icon-192.png" },
              },
            },
          }),
        },
      );
      results.push({ deviceId: device.id, success: response.ok });
      if (!response.ok) {
        const errorBody = await response.text();
        console.error("FCM send failed for device", device.id, response.status, errorBody.slice(0, 500));
      }
    }

    const sent = results.filter((result) => result.success).length;
    return reply({
      success: sent > 0,
      sent,
      failed: results.length - sent,
      inAppCreated,
      message: sent > 0 ? "Test notification sent." : "The in-app test was created, but FCM could not deliver the push. Check the function logs.",
    }, sent > 0 ? 200 : 502);
  } catch (error) {
    const message = error instanceof Error ? error.message : "unexpected_error";
    console.error("lecturenex-push error:", message);
    const safe = ["fcm_service_account_not_configured", "fcm_authentication_failed", "invalid_fcm_service_account", "supabase_environment_missing", "notification_admin_not_configured", "in_app_notification_create_failed"].includes(message)
      ? message
      : "notification_send_failed";
    return reply({ error: safe }, 500);
  }
});