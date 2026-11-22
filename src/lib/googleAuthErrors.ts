/**
 * Identifies Supabase Auth errors raised when Google's OIDC issuer is not
 * enabled in the project's External Providers configuration.
 */
export function isSupabaseGoogleProviderDisabled(error: unknown): boolean {
  const candidate = error as { code?: unknown; message?: unknown; error_description?: unknown };
  const values = [candidate?.code, candidate?.message, candidate?.error_description];
  const combined = values
    .filter((value): value is string => typeof value === "string")
    .join(" ")
    .toLowerCase();

  return (
    /unsupported provider/.test(combined) ||
    /provider[\\s\\S]{0,160}not enabled/.test(combined) ||
    /issuer[\\s\\S]{0,160}not enabled/.test(combined) ||
    /external_google_enabled/.test(combined)
  );
}
