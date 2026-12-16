# LECTURENEX product development roadmap

Status: implementation in progress  
Product: LECTURENEX Academic Workspace  
Owner: Davonium Technologies

## Product principle

LECTURENEX is an academic workspace for lecturers, not simply an AI text generator. Improve teaching preparation, student-ready materials, assessment quality, course organisation and lecturer productivity while preserving the existing application layout and working workflows.

## Plan positioning and proposed launch prices

These are proposed prices for product planning; they are not checkout prices and must not be advertised as purchasable until Paystack integration, renewal, cancellation, refunds, taxes, webhook verification and entitlement updates have been tested.

| Plan | Monthly | Quarterly (3 months) | Six months |
|---|---:|---:|---:|
| Pro (NGN) | ₦4,000 | ₦11,000 | ₦20,000 |
| Pro (USD) | $4.99 | $13.49 | $25.49 |
| Extended Pro (NGN) | ₦8,000 | ₦22,000 | ₦40,000 |
| Extended Pro (USD) | $9.99 | $26.99 | $50.99 |

Free remains available. Do not add annual billing in the first release. International prices are fixed USD price points, not a live conversion of the naira price.

## Premium feature allocation

Exactly two Pro-exclusive features:

1. **Assessment Marking Studio** — lecturer-controlled rubric-based marking assistance, suggested marks, partial-credit guidance and feedback drafts. A lecturer must review and approve every mark; never represent automated suggestions as final grades.
2. **Course Alignment Checker** — map course learning outcomes to weekly topics, teaching activities and assessments; identify missing coverage and weak alignment.

Exactly three Extended Pro-exclusive features:

1. **Research Evidence Assistant** — help discover, organise and evaluate academic evidence; clearly distinguish verified bibliographic records from unverified suggestions and never fabricate citations.
2. **Advanced Academic Analytics** — analyse lecturer-provided assessment results, topic coverage, question difficulty and grading distributions. Do not infer student ability from insufficient data.
3. **Voice-Guided Workspace** — optional prerecorded onboarding and contextual help with three recorded voice choices, accessible cards, spotlight arrows and guided steps. No generative voice or per-user AI audio generation. Users can pause, replay, skip or disable the guide.

All five features require server-enforced plan entitlements. Hiding a button in the browser is not sufficient authorization.

## General academic workspace (all plans, with plan limits)

- Student Edition and Lecturer Edition output modes.
- Student handouts with learning objectives, structured explanations, examples, summaries, revision prompts and references.
- Lecturer materials with private teaching notes, answer keys and marking rubrics kept separate from student output.
- Course outlines, schemes of work, lesson plans and reading lists.
- Quizzes, examinations, assignments, practical exercises and case studies.
- Revision guides and tutorial activities.
- Polished PDF and editable PowerPoint exports.

Free users retain a useful end-to-end workflow, with the existing account limits. Paid plans increase capacity and unlock the defined premium features. Interface language remains available on every plan; English is the default AI-generation language on Free, while other supported generation languages remain a paid benefit.

## UX requirements

- Preserve the existing Home design and overall visual language.
- Show the authoritative account plan beside the Home greeting with clearly distinguishable, accessible Free, Pro and Extended Pro badges.
- Keep language selection in the application language control, not Appearance settings.
- Application language changes must update the entire interface and the selected control immediately, without requiring navigation.
- Appearance settings contain visual appearance and accessibility controls only.
- Keep the Home “View full library” action as a compact, accessible button.
- Use consistent back navigation on secondary screens without breaking browser history or Android back behavior.
- Avoid redundant page-intro copy and preserve mobile layouts.

## Document quality and export safety

- Student Edition must exclude lecturer-only notes, model answers and internal instructions by default.
- Lecturer Edition may include private notes, answer keys and rubrics.
- Lecturer name/institution branding must be optional and explicitly controlled by the lecturer, not silently inserted into student handouts.
- Use consistent typography, headings, spacing, page numbers, tables, references and sensible page breaks.
- Preserve existing PDF and PowerPoint export implementations; add regression tests before changing export internals.
- Verify generated PDF text, page count, tables and downloadable output; verify PPTX opens and retains editable elements.

## Notifications

Preserve the working Firebase push registration and Supabase delivery path. Verify scheduled jobs, weekly digest timing, per-category preferences, idempotency and delivery logs. Do not send repetitive engagement messages. Respect opt-outs and lecturer local time.

## Billing and security gates

- Supabase entitlement records are authoritative.
- Only verified server-side Paystack webhook events can activate, renew, cancel or expire a subscription.
- Verify webhook signatures and deduplicate event IDs.
- Never trust a browser redirect, client-supplied plan name or user-editable metadata to grant paid access.
- Keep provider secrets server-side.
- Define grace periods, failed payments, cancellation timing, refunds and downgrade behavior before launch.
- Do not enable checkout until end-to-end sandbox tests pass.

## Delivery sequence

1. Baseline repository, deployment and Supabase health checks.
2. UX polish and plan badge.
3. Shared application language state and settings cleanup.
4. Back navigation and Home library action verification.
5. Student/Lecturer document modes and PDF regression tests.
6. PowerPoint regression and presentation polish.
7. Server-enforced feature entitlements and Pro tools.
8. Extended Pro tools and research source verification.
9. Prerecorded voice guide, accessibility and onboarding persistence.
10. Billing implementation and Paystack sandbox verification.
11. Notification schedule and delivery verification.
12. Full mobile, offline, security and regression testing.
13. Production rollout with rollback plan and post-release monitoring.

## Release rule

Do not claim a feature is complete merely because its UI exists. Each feature must have a working end-to-end flow, authorization checks, error states, accessibility, tests and documentation. Production schema or edge-function changes must be coordinated with the repository and verified after deployment.
