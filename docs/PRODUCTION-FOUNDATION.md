# LECTURENEX production foundation

## Production database migration
The additive schema foundation was applied to Supabase project `nldydufapvnnajmsbubb` on 2026-12-14. It adds:
- `lecturer_feedback`: private, account-owned feedback with a five-submissions-per-rolling-24-hour trigger.
- `academic_workflows` and `academic_workflow_steps`: ownership-scoped workflow containers and ordered document transformations.
- Provider values for Groq, Gemini, Cloudflare Workers AI, OpenRouter and NVIDIA in AI generation events.
- Covering indexes for existing and newly-added foreign keys.
- Revocation of direct API-role execution of the SECURITY DEFINER DDL event-trigger function `public.rls_auto_enable()`. The database event trigger remains installed and continues to enable RLS on new public tables.

All public tables had RLS enabled after this migration. The feedback form is being added to Settings > Help and support.

## Security follow-up still required
- Enable leaked-password protection in Supabase Auth dashboard (project setting, not changed by SQL).
- Test cross-account RLS isolation, storage object ownership, auth recovery and sign-out cache clearing.
- Verify backup/PITR availability for the current Supabase plan.
- Review and encrypt offline data before allowing confidential exams or student data to be stored offline.
- Do not expose provider keys to the browser; all provider requests must remain server-side.

## AI provider architecture
The deployed `lecturnex-ai` function is still Groq-only. The provider credentials being stored as Supabase secrets does not itself integrate a provider. Implement provider adapters and a task-aware router, then add retry/fallback for transient provider failures (429, 5xx, timeout/network). Do not fallback for invalid input or credentials without marking the provider unhealthy. Record actual provider/model, token usage, duration, safe error code and estimated cost. Use account-wide provider budgets in addition to per-user quotas; provider free quotas are shared by the API key/account.

## Academic automation
Use `academic_workflows` and `academic_workflow_steps` to link separately saved documents. Each transformation must require lecturer approval, keep the source unchanged, record input/output document IDs, support cancellation, and be idempotent. The UI flow is Research analysis -> Lesson plan -> Lecture notes -> Exam questions -> Marking guide.

## Feedback centre
Feedback is available in Settings > Help and support. It captures category, optional 1–5 rating, optional title, message and page context. Users can see their own five most recent submissions. The database enforces ownership and a five-submission rolling daily limit. An internal admin review surface and response notifications are not yet implemented.

## UI and PWA quality gates
- Mobile-first, focused page routes and reliable browser/Android Back navigation.
- Accessible labels, visible focus, keyboard support and reduced-motion support.
- Use CSS transforms/opacity for lightweight transitions; lazy-load optional visual assets.
- Render Markdown safely; tables must horizontally scroll on narrow screens.
- Test light/dark theme contrast, 320px+ widths, slow networks, offline read mode and screen readers.
