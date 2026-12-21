# LECTURENEX SaaS plans and billing foundation

## Current account allowances

All limits are account-level entitlements loaded from `public.lecturnex_plan_catalog` and enforced by database functions/triggers and the authenticated AI Edge Function.

| Allowance | Free | Pro |
|---|---:|---:|---:|
| Successful AI generations in a rolling 24-hour window | 3 | 15 |
| Questions in one exam generation | 5 | 100 |
| Slides in one presentation | 5 | 30 |
| Courses | 5 | 100 |
| Saved library documents at one time | 150 | 3,000 |
| Saved text and structured-content capacity | 10 MB | 100 MB |
| Active workflows | 3 | 100 |
| Application interface languages | All six supported UI languages | All six supported UI languages |
| AI generation languages | English for every generation task | All currently supported generation languages |


## Pro specialist tools

Pro includes two specialist workflows, enforced by the server-side plan catalogue rather than by interface visibility alone:

- **Assessment Marking Studio:** evaluates a supplied student submission against the lecturer's supplied assessment brief and rubric, provides criterion-level provisional marks, evidence-based rationale, and constructive feedback. The lecturer reviews and confirms every final mark.
- **Course Alignment Checker:** maps supplied course learning outcomes to topics, teaching activities and assessment methods, identifies evidenced gaps or weak alignment, and suggests proportionate improvements. It does not claim accreditation compliance unless the relevant framework is supplied.

Both tools use the existing background AI generation and private document library. They do not introduce a separate AI provider or an unlimited generation allowance; each completed task uses the account's normal AI credit.

## Proposed Pro pricing schedule

These are proposed launch prices, not active checkout prices:

| Billing period | Nigeria | International | Planned discount |
|---|---:|---:|---:|
| Monthly | ₦6,000 | US$7.00 | — |
| Quarterly | ₦16,200 | US$18.90 | 10% |
| Half-yearly | ₦30,600 | US$35.70 | 15% |
| Annually | ₦57,600 | US$67.20 | 20% |

The annual interval is supported by the billing foundation alongside month, quarter and half-year intervals. Eight proposed price rows (four periods in NGN and USD) are stored in the private price catalogue with draft status and no provider price IDs. Checkout remains disabled until a payment provider, provider-specific price IDs, currency rules, webhook verification, renewals, receipts, failed-payment handling, refunds and cancellation flows are configured and tested. The displayed amounts must be reconfirmed before the first charge.

## How limits work

- AI generations use a rolling 24-hour window. It is not a midnight reset.
- Saved-document count is a simultaneous account capacity, not a daily or monthly allowance.
- Library storage is a persistent account capacity for approximate saved title, text and structured document content. It is not file-upload storage and does not reset daily or monthly.
- Deleting saved documents releases document count and the corresponding stored content capacity.
- Existing saved work is not automatically deleted after a plan downgrade. New saves and expansions remain subject to the current plan's limits.
- Failed AI generations are not charged as successful generations.

## Commercial status

Free access is active. Pro is configured as an entitlement tier, but checkout, recurring billing, refunds, cancellation and automatic renewals are not live. Proposed billing periods are for transparent review only. The product must keep proposed billing periods visible to both Free and current Pro subscribers, but must not imply that a purchase or renewal is active until a payment provider and exact prices are selected and verified.

## Billing architecture

- `public.user_plan_entitlements` remains the single source of truth for feature access.
- Private billing customer and subscription tables mirror the payment provider's state.
- A private webhook event ledger deduplicates provider events. Repeated delivery of the same event must not grant duplicate access or extend a paid period twice.
- Only a verified server-side payment event may update an entitlement. A browser redirect or client-supplied plan name is never proof of payment.
- Payment provider secrets and raw payment credentials must never be sent to the browser.
- Billing records are private and service-role only.

## Commercial operating model

LECTURENEX uses a two-tier freemium model. Keep every supported application-interface language available on every tier: navigation, onboarding, settings, help, accessibility and account controls are core usability, not a premium feature. Free accounts can create every supported academic document type in English. Pro unlock the other supported AI generation languages across all academic tasks, while also offering higher generation and workspace capacity. This is a clear value boundary: the free tier lets lecturers experience the complete workflow; paid tiers save time for multilingual teaching and heavier academic preparation. Keep Free useful rather than artificially crippled, and do not promise unlimited AI.\n\nRecommended positioning: Free for trying the full lecturer workflow; Pro as the default upgrade for lecturers who prepare materials regularly; Pro for high-volume lecturers, departments or users managing many courses and workflows. Make the Pro value obvious through language choice, more successful generations, larger assessment and slide limits, and greater saved-work capacity. Treat Pro as a capacity tier, not a promise of more accurate AI. Avoid adding more public tiers until real usage, conversion and support data show a distinct customer segment that needs one.\n\nConversion design: explain a locked language or capacity limit at the exact point of need, show the relevant Pro benefit, and provide a one-tap route to compare plans. Keep the upgrade explanation visible without interrupting the current task. Do not show a live purchase button until the price, billing period, currency, payment provider, taxes, renewal, failed-payment grace period, refunds, cancellation and downgrade rules are implemented and verified.\n\nBefore launch, define monthly and annual prices, currency and local payment options, taxes, renewal notices, failed-payment grace periods, refunds, cancellation timing, support commitments and the exact downgrade behavior. Keep AI usage bounded by plan and monitor provider cost per successful generation so plan prices can sustain a positive gross margin.

## Metrics to monitor before scaling

Track activation (first saved academic document), time to first useful result, weekly active lecturers, repeat generations, 30-day retention, free-to-paid conversion, paid churn, plan distribution, AI provider cost per successful generation, support volume and upgrade attempts. Token-based estimated costs are now recorded for the known Groq GPT-OSS 120B and Gemini 3.5 Flash-Lite routes using public standard rates checked 15 December 2026; unpriced routes remain null rather than being guessed. Recheck provider pricing before changing models or calculating margins. Use these measures to refine limits and pricing based on real lecturer behavior rather than copying competitors' prices.
