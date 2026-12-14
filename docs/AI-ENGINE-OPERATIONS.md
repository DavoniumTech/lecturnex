# LECTURENEX AI engine operations

This document describes the server-side multi-provider engine added on the development branch. It is not active in production until the Supabase migration and Edge Function have been deployed and verified.

## Providers and routing

The Edge Function can route to these providers, in task-aware order, and fall back when a provider is unavailable:

1. Groq — default model `openai/gpt-oss-120b`
2. Gemini — default model `gemini-2.5-flash`
3. NVIDIA NIM — default model `nvidia/nemotron-3.5-super-vl-120b-a12b`
4. OpenRouter — default model `openrouter/free` (OpenRouter selects an available free chat model)
5. Cloudflare Workers AI — default model `@cf/meta/llama-3.3-70b-instruct-fp8-fast`

Research summaries prefer Gemini/NVIDIA first; other academic tasks prefer Groq/Gemini first. Missing credentials are skipped. Provider errors, timeouts, rate limits, empty responses and malformed JSON trigger fallback. The user receives a neutral service message, not a vendor error or credential detail.

The order can be changed with the server-side `AI_PROVIDER_ORDER` secret, for example `groq,gemini,nvidia,openrouter,cloudflare`. Model overrides are available through `GROQ_MODEL`, `GEMINI_MODEL`, `NVIDIA_NIM_MODEL`, `OPENROUTER_MODEL` and `CLOUDFLARE_MODEL`.

## Required Supabase Function Secrets

Keep all values in Supabase Edge Function Secrets. Never put provider credentials in Vite variables, frontend source, GitHub commits, browser storage or support messages.

- `GROQ_API_KEY`
- `GEMINI_API_KEY`
- `OPENROUTER_API_KEY`
- `NVIDIA_NIM_API_KEY`
- `CLOUDFLARE_ACCOUNT_ID`
- `CLOUDFLARE_API_TOKEN`

The Cloudflare token should be scoped only to the Workers AI permissions required for inference. Do not grant broad account administration permissions.

## Limits and budgets

- Free-user allowance: 5 successful generations per UTC calendar day.
- Short-term per-user throttle: 2 attempts per rolling 60 seconds.
- Global provider request/token budgets are conservative per-provider caps shared across all users: Groq 100 requests/800k tokens, Gemini 50/1m, OpenRouter 50/1m, NVIDIA 50/1m, Cloudflare 5/100k per UTC day.
- Each attempt reserves 16,000 tokens of headroom before contacting the provider; actual reported input/output tokens settle the reservation.
- Provider budgets are enforced by server-role-only database functions, not client-controlled counters.
- Maximum output: 3,500 tokens per provider attempt.
- Provider timeout: 45 seconds.
- Input request cap: 32 KB.
- Idempotency: one server-side claim per user and request key; duplicate in-flight calls are rejected and completed retries return the saved document.

Per-provider internal limits can be overridden with `AI_GROQ_DAILY_REQUEST_LIMIT`, `AI_GEMINI_DAILY_REQUEST_LIMIT`, `AI_OPENROUTER_DAILY_REQUEST_LIMIT`, `AI_NVIDIA_DAILY_REQUEST_LIMIT`, and `AI_CLOUDFLARE_DAILY_REQUEST_LIMIT`, with matching `_DAILY_TOKEN_LIMIT` names. These are emergency cost controls, not representations of any upstream provider's own rate limits. The upstream free-tier limits can change independently.

## Cost accounting

Actual input/output token usage is stored in `ai_generation_events`. The optional `estimated_cost_usd` field is calculated only when the matching server-side price secrets are configured:

- `AI_PRICE_GROQ_INPUT_USD_PER_MILLION`
- `AI_PRICE_GROQ_OUTPUT_USD_PER_MILLION`
- `AI_PRICE_GEMINI_INPUT_USD_PER_MILLION`
- `AI_PRICE_GEMINI_OUTPUT_USD_PER_MILLION`
- `AI_PRICE_OPENROUTER_INPUT_USD_PER_MILLION`
- `AI_PRICE_OPENROUTER_OUTPUT_USD_PER_MILLION`
- `AI_PRICE_NVIDIA_INPUT_USD_PER_MILLION`
- `AI_PRICE_NVIDIA_OUTPUT_USD_PER_MILLION`
- `AI_PRICE_CLOUDFLARE_INPUT_USD_PER_MILLION`
- `AI_PRICE_CLOUDFLARE_OUTPUT_USD_PER_MILLION`

Do not guess these rates. Confirm the model-specific price and free-tier policy with each provider before entering a rate. If no rate is configured, cost remains null rather than displaying a fabricated amount.

## Family end-to-end test plan

Use a staging Supabase branch and the preview deployment, never the live production app, for the first test round.

1. Sign in with two different test accounts.
2. Generate a lesson plan, lecture notes and exam questions. Verify the saved documents and the provider/token event.
3. Temporarily make the first provider unavailable in staging and confirm the next configured provider completes the request without exposing provider errors to the lecturer.
4. Submit the same request twice quickly. Confirm one saved document and one credit consumption.
5. Run two concurrent requests from the same account. Confirm the database never allows more than five daily credits.
6. Exhaust a test provider's global request budget and confirm routing skips it.
7. Simulate provider failure and confirm the daily credit is refunded.
8. Confirm user A cannot read user B's credits, request claims, documents or feedback.
9. Verify that offline drafts remain local and that no provider request is sent while offline.
10. Check mobile and desktop layouts, keyboard navigation, readable error messages and recovery after a network interruption.

## Release gates

Do not merge or deploy until the migration has been applied to a disposable Supabase branch, Edge Function type-checks, application build passes, provider smoke tests pass with real configured secrets, RLS tests pass, and a human verifies the generated academic output. Keep the current production Edge Function untouched until then.
