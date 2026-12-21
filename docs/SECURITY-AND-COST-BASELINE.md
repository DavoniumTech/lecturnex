# LECTURENEX security and free-tier operating baseline

**Review date:** 21 December 2026  
**Scope:** Supabase project, AI request path, storage, billing foundation, and current application limits.

This document records the verified pre-launch baseline. It is not a claim that the system has passed an external penetration test or compliance audit.

## 1. Trust boundaries

```text
LECTURENEX browser
  | publishable key + signed-in user JWT
  v
lecturnex-ai Edge Function (JWT verification enabled)
  | validates the JWT with Supabase Auth
  | reads the user's plan and applies request-size/task limits
  | uses the server-only service-role key for protected guard RPCs
  v
Postgres AI request guard
  | per-user idempotency lock
  | rolling daily allowance and two-request/minute limit
  | owner-scoped device binding and reservation finalisation
  v
Configured AI provider(s) -> owner-scoped document save -> usage/cost event
```

The browser must never receive a service-role key or an AI provider secret. The service-role key is used only inside the Edge Function after the incoming user JWT has been verified.

## 2. AI quota and RPC hardening

The original AI guard RPCs could be called through authenticated RPC wrappers. They accepted daily and per-minute limit arguments, and the same authenticated caller could invoke the reservation-finalisation RPC. That meant the database was relying too heavily on the Edge Function being the only caller.

The guard path has been changed:

- The Edge Function verifies the user's Supabase JWT before using the service-role client.
- It passes the user ID taken from that verified JWT—not a client-supplied user ID—to the server-only RPC wrappers.
- The new wrappers are callable only through explicit `EXECUTE` grants to `service_role`; `anon`, `authenticated` and `PUBLIC` are revoked. The wrappers do not rely on PostgREST exposing a JWT role claim as `service_role`.
- The old public RPC wrappers were removed.
- Authenticated and anonymous roles no longer have EXECUTE on the underlying private reservation, device-binding or finalisation functions.
- The service role retains the required function access.
- The private functions continue to scope records by the verified user ID, use an atomic per-user lock, protect idempotency, and limit requests.

The database permission audit confirmed that the new wrappers are executable by `service_role` and not by `anon` or `authenticated`. A transaction-scoped smoke test confirmed that the service-only device, reservation and finalisation path works; the test transaction was rolled back.

## 3. Existing resource controls

The live plan catalogue currently specifies:

| Plan | Daily AI credits | Exam questions | Slides | Courses | Library documents | Active workflows |
|---|---:|---:|---:|---:|---:|---:|
| Free | 3 | 5 | 5 | 5 | 150 | 3 |
| Pro | 15 | 100 | 30 | 100 | 3,000 | 100 |

Additional AI request limits in the Edge Function include a 64 KB request-body ceiling, a two-request rolling 60-second limit, and a 6,500-token maximum completion. Successful requests record input/output token usage and estimated provider cost. Failed reservations are released.

Academic Automation reuses the existing academic generation and document-saving pipeline; assessment marking, course alignment and course-to-class workflows are integrated capabilities, not separate paid product tiers. It does not introduce a separate model service or a new scheduled worker.

## 4. Database and storage baseline

- Every application table returned by the audit in the `public` and `private` schemas had Row Level Security enabled.
- No direct `anon` or `authenticated` table grants were found on the private-schema tables.
- The notification cron-auth table has RLS enabled and no direct `anon` or `authenticated` table grants.
- The `lecturnex-private` Storage bucket is non-public, has a 25 MiB object limit, and restricts accepted MIME types. Its Storage policies scope access to the authenticated user's own folder.
- Sensitive database functions use an empty search path or a tightly constrained search path and schema-qualified objects.

## 5. Remaining Supabase advisories

These are understood and intentionally not changed as part of this release:

1. **Leaked-password protection is disabled.** This remains disabled as agreed while the project is pre-revenue and on its current plan. It is an additional password-screening layer, not a statement that authentication is absent.
2. **Admin overview SECURITY DEFINER warning.** The function checks the signed-in user against trusted `app_metadata` admin and owner claims and uses an empty search path. Its authenticated EXECUTE permission is required by the current admin dashboard. Do not revoke it without replacing that dashboard path.
3. **pg_net is installed in public.** The active daily notification cron calls `net.http_post`. Moving the extension without updating and testing that scheduled command could break notifications, so it remains in place until a coordinated migration is prepared.

## 6. Billing status

The billing schema is a foundation only. All eight Pro price-catalog entries (four billing periods in NGN and USD) remain `draft`, with no payment provider or provider price IDs. Checkout is not active and no payment can be taken by the current plan screen.

## 7. Cost discipline and next scale triggers

- Keep the existing provider fallback chain; do not add paid providers or new background jobs without an explicit cost review.
- Keep guided-tour completion in local per-user browser storage; it should not create extra Supabase reads or writes.
- Keep currency changes client-side and update displayed prices in place.
- Continue recording provider, model, token counts and estimated cost for successful generations.
- Before user growth makes it material, replace the notification scheduler's broad `limit(10000)` reads with bounded pagination or database-side aggregation.
- Review Supabase usage, Edge Function invocations, AI provider usage and database size before raising plan allowances.
- Exercise the explicit offline JSON backup export and validated local import in browser tests; keep backup files under the lecturer control and never upload them automatically.

**Launch rule:** Do not enable payment checkout until provider configuration, signed webhook verification, idempotent subscription reconciliation, entitlement updates and refund/cancellation handling have been tested end to end.
