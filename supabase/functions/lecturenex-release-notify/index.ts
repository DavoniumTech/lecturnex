import { createClient } from "npm:@supabase/supabase-js@2";

const EXPECTED_AUDIENCE = "lecturenex-release-notify";
const EXPECTED_REPOSITORY = "DavoniumTech/lecturnex";
const EXPECTED_WORKFLOW = "DavoniumTech/lecturnex/.github/workflows/release-notifications.yml@refs/heads/main";
const PRODUCTION_MANIFEST = "https://lecturenex.davoniumtech.com/release.json";

type JwtClaims = {
  iss?: string;
  aud?: string | string[];
  exp?: number;
  nbf?: number;
  repository?: string;
  ref?: string;
  event_name?: string;
  workflow_ref?: string;
};

function decodeBase64Url(value: string): Uint8Array {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - value.length % 4) % 4);
  const binary = atob(padded);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

function decodeJsonPart<T>(value: string): T {
  return JSON.parse(new TextDecoder().decode(decodeBase64Url(value))) as T;
}

async function verifyGitHubOidc(token: string): Promise<JwtClaims> {
  const parts = token.split(".");
  if (parts.length !== 3) throw new Error("invalid_oidc_token");
  const header = decodeJsonPart<{ kid?: string; alg?: string }>(parts[0]);
  const claims = decodeJsonPart<JwtClaims>(parts[1]);
  if (header.alg !== "RS256" || !header.kid) throw new Error("invalid_oidc_token");

  const now = Math.floor(Date.now() / 1000);
  if (claims.iss !== "https://token.actions.githubusercontent.com" ||
      claims.exp === undefined || claims.exp <= now ||
      (claims.nbf !== undefined && claims.nbf > now)) {
    throw new Error("expired_or_invalid_oidc_token");
  }
  const audience = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
  if (!audience.includes(EXPECTED_AUDIENCE) ||
      claims.repository !== EXPECTED_REPOSITORY ||
      claims.ref !== "refs/heads/main" ||
      claims.event_name !== "workflow_run" ||
      claims.workflow_ref !== EXPECTED_WORKFLOW) {
    throw new Error("release_workflow_not_authorized");
  }

  const jwksResponse = await fetch("https://token.actions.githubusercontent.com/.well-known/jwks", {
    headers: { Accept: "application/json" },
  });
  if (!jwksResponse.ok) throw new Error("github_signing_keys_unavailable");
  const jwks = await jwksResponse.json();
  const jwk = (jwks.keys || []).find((item: { kid?: string }) => item.kid === header.kid);
  if (!jwk) throw new Error("github_signing_key_not_found");

  const publicKey = await crypto.subtle.importKey(
    "jwk",
    jwk,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["verify"],
  );
  const valid = await crypto.subtle.verify(
    "RSASSA-PKCS1-v1_5",
    publicKey,
    decodeBase64Url(parts[2]),
    new TextEncoder().encode(parts[0] + "." + parts[1]),
  );
  if (!valid) throw new Error("invalid_oidc_signature");
  return claims;
}

Deno.serve(async (request: Request) => {
  if (request.method !== "POST") return Response.json({ error: "method_not_allowed" }, { status: 405 });

  try {
    const authorization = request.headers.get("Authorization") || "";
    if (!authorization.startsWith("Bearer ")) {
      return Response.json({ error: "unauthorized" }, { status: 401 });
    }
    await verifyGitHubOidc(authorization.slice(7));

    const body = await request.json().catch(() => ({}));
    const releaseId = String(body?.releaseId || "");
    if (!/^[0-9a-f]{40}$/i.test(releaseId)) {
      return Response.json({ error: "invalid_release_id" }, { status: 400 });
    }

    // Only announce a release after Cloudflare has published this exact commit to production.
    const manifestResponse = await fetch(`${PRODUCTION_MANIFEST}?release-check=${releaseId}`, { cache: "no-store" });
    if (!manifestResponse.ok) {
      return Response.json({ error: "production_release_manifest_unavailable" }, { status: 503 });
    }
    const manifest = await manifestResponse.json();
    if (manifest?.releaseId !== releaseId || manifest?.commit !== releaseId) {
      return Response.json({ error: "production_release_not_deployed" }, { status: 409 });
    }

    const url = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY") || Deno.env.get("SUPABASE_PUBLISHABLE_KEY");
    if (!url || !serviceRoleKey || !anonKey) {
      return Response.json({ error: "server_configuration_missing" }, { status: 500 });
    }

    const admin = createClient(url, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: authRow, error: authError } = await admin
      .from("notification_cron_auth")
      .select("secret")
      .eq("id", true)
      .maybeSingle();
    if (authError || !authRow?.secret) {
      return Response.json({ error: "notification_service_unavailable" }, { status: 500 });
    }

    // Workspace release announcements are private owner notifications, never a lecturer broadcast.
    const ownerEmail = "davoniumtech@gmail.com";
    const ownerMatches: Array<{ id: string; email?: string }> = [];
    for (let page = 1; page <= 10; page++) {
      const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
      if (error) {
        console.error("Release notification owner lookup failed:", error.message);
        return Response.json({ error: "owner_lookup_failed" }, { status: 500 });
      }
      for (const user of data.users || []) {
        if ((user.email || "").trim().toLowerCase() === ownerEmail &&
            Boolean(user.email_confirmed_at) &&
            user.app_metadata?.role === "admin" &&
            user.app_metadata?.is_lecturnex_owner === true) {
          ownerMatches.push({ id: user.id, email: user.email });
        }
      }
      if (data.users.length < 1000) break;
    }
    if (ownerMatches.length !== 1) {
      console.error("Expected exactly one verified LECTURENEX owner account; found:", ownerMatches.length);
      return Response.json({ error: "verified_owner_account_not_unique" }, { status: 503 });
    }
    const owner = ownerMatches[0];
    const { data: ownerProfile, error: profileError } = await admin
      .from("profiles").select("id").eq("id", owner.id).maybeSingle();
    if (profileError || !ownerProfile) {
      console.error("Verified owner profile lookup failed:", profileError?.message || "profile_missing");
      return Response.json({ error: "owner_profile_unavailable" }, { status: 500 });
    }

    let accepted = 0, skipped = 0, failed = 0, inAppCreated = 0, pushSent = 0, pushFailures = 0;
    const message = "A new LECTURENEX workspace release is available. Open your private owner workspace to review the latest improvements.";
    try {
      const response = await fetch(`${url}/functions/v1/lecturenex-push`, {
        method: "POST",
        headers: {
          apikey: anonKey,
          Authorization: `Bearer ${anonKey}`,
          "x-lecturenex-internal-secret": authRow.secret,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ action: "system_event", userId: owner.id, event: "product_update", idempotencyKey: releaseId, message }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result?.error) {
        failed = 1;
        console.error("Owner release notification failed:", response.status, result?.error || "unknown_error");
      } else {
        if (result?.skipped || result?.duplicate) skipped = 1;
        else accepted = 1;
        if (result?.inAppCreated === true) inAppCreated = 1;
        pushSent = Number(result?.sent) || 0;
        pushFailures = Number(result?.failed) || 0;
      }
    } catch (error) {
      failed = 1;
      console.error("Owner release notification request failed:", error);
    }

    console.log("LECTURENEX private owner release notification:", { releaseId, recipient: ownerEmail, accepted, skipped, failed, inAppCreated, pushSent, pushFailures });
    return Response.json({
      success: failed === 0,
      releaseId,
      recipient: ownerEmail,
      recipientCount: 1,
      ownerOnly: true,
      accepted,
      skipped,
      failed,
      inAppCreated,
      pushSent,
      pushFailures,
    }, { status: failed === 0 ? 200 : 502 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "release_notification_failed";
    console.error("LECTURENEX release notifier rejected or failed:", message);
    const status = message.includes("authorized") || message.includes("token") || message.includes("signature") ? 401 : 500;
    return Response.json({ error: status === 401 ? "unauthorized" : "release_notification_failed" }, { status });
  }
});
