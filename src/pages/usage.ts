import { formatCreditCountdown, type AccountUsage, type PlanSummary } from "../lib/usage";
import { translateUiText, type UiLanguage } from "../lib/i18n";

function formatMegabytes(bytes: number): string {
  const value = Math.max(0, bytes) / (1024 * 1024);
  if (value === 0) return "0 KB";
  return value < 1 ? Math.max(1, Math.round(value * 1024)) + " KB" : value.toFixed(value >= 100 ? 0 : 1) + " MB";
}

export type IconRenderer = (name: string, size?: number) => string;
export type UsageSection = "overview" | "allowance" | "workspace" | "my-plan" | "plans" | "checkout" | "faq-list" | "faq-answer";

const planDescriptions: Partial<Record<PlanSummary["planKey"], string>> = {
  free: "Explore the academic workspace and build a consistent teaching workflow.",
  pro: "For lecturers who prepare academic material regularly throughout the week.",
};

const faqItems = [
  { question: "When do my AI credits refresh?", answer: "Your AI allowance uses a rolling 24-hour window, not a midnight reset. Each successful generation returns one credit exactly when that generation reaches 24 hours old. The countdown on your allowance page shows the next expected unlock." },
  { question: "What counts as one AI credit?", answer: "One successful AI generation request uses one credit, whether it creates lecture notes, a lesson plan, an assessment, a marking guide, a course outline, a research summary or a presentation. Failed requests are not counted as successful generations." },
  { question: "Does my library allowance reset?", answer: "No. Saved-document count and saved-content storage are account capacity limits, not daily or monthly allowances. They remain until you delete saved documents or your plan changes. Storage measures saved text and structured content, not exported PDF or PowerPoint files." },
  { question: "Which languages can I use?", answer: "Every plan can use all six application-interface languages: English, Hausa, Arabic, Spanish, French and Chinese. Free AI generation is in English. Pro unlocks the other supported AI generation languages, including Yoruba and Igbo, across lesson plans, lecture notes, assessments and all other academic tasks." },
  { question: "Can I upgrade to Pro now?", answer: "You can review the proposed monthly, quarterly, half-yearly and annual Pro prices by selecting the Pro plan. Secure checkout and paid subscription activation are not available yet, so selecting a billing period does not charge you. Payment options, renewal, receipts, refunds and cancellation controls will be enabled only after provider verification." },
  { question: "What happens if an AI provider is unavailable?", answer: "LECTURENEX can try configured alternative AI providers. If the service still cannot complete a request, the app should show an actionable error. It must not mark an unfinished generation as successful or charge a credit for a failed request." },
  { question: "Does a larger plan guarantee more accurate academic work?", answer: "No. A higher plan increases available capacity and unlocks generation options; it does not guarantee factual accuracy. Lecturers should review sources, references, assessment questions and marking guidance before using or distributing academic material." },
];

export function renderUsageCard(accountUsage: AccountUsage, icon: IconRenderer, compact = false): string {
  const plan = accountUsage.plans.find((item) => item.planKey === accountUsage.planKey);
  const percent = accountUsage.available ? Math.min(100, Math.round((accountUsage.used / Math.max(1, accountUsage.dailyLimit)) * 100)) : 0;
  const nextCreditLabel = !accountUsage.available ? "Usage has not synced"
    : accountUsage.remaining >= accountUsage.dailyLimit ? "Your full allowance is available"
    : accountUsage.nextCreditAt ? formatCreditCountdown(accountUsage.nextCreditAt) : "Checking next unlock…";
  return `
    <section class="usage-card ${compact ? "usage-card-compact" : ""}" aria-label="AI credit usage">
      <div class="usage-card-main">
        <div class="usage-card-heading"><span class="usage-card-icon">${icon("sparkles",18)}</span><div><span class="eyebrow">YOUR AI ALLOWANCE</span><strong>${plan?.displayName || "Free"} plan</strong></div></div>
        <div class="usage-balance"><strong>${accountUsage.available ? accountUsage.remaining : "—"}</strong><span>credits remaining</span><small>of ${accountUsage.dailyLimit} per rolling 24 hours</small></div>
        <div class="usage-progress" role="progressbar" aria-label="AI credits used" aria-valuemin="0" aria-valuemax="${accountUsage.dailyLimit}" aria-valuenow="${accountUsage.used}"><span style="width:${percent}%"></span></div>
        <div class="usage-card-foot"><span>${accountUsage.available ? accountUsage.used + " successful generations used" : "Usage has not synced"}</span><span>Rolling 24-hour allowance</span></div>
        <div class="usage-next-credit"><span>Next credit unlocks in</span><strong ${accountUsage.nextCreditAt && accountUsage.remaining < accountUsage.dailyLimit ? `data-usage-countdown data-next-credit-at="${accountUsage.nextCreditAt}"` : ""}>${nextCreditLabel}</strong></div>
      </div>
    </section>`;
}

function planCard(plan: PlanSummary, currentPlan: string, icon: IconRenderer, language: UiLanguage, showProAction = true): string {
  const t = (value: string) => translateUiText(value, language);
  const isCurrent = plan.planKey === currentPlan;
  return `
    <article class="usage-plan-card ${isCurrent ? "is-current" : ""}">
      <div class="usage-plan-top"><span>${plan.displayName}</span>${isCurrent ? '<span class="current-plan-tag">Your current plan</span>' : ""}</div>
      <strong class="usage-plan-credits">${plan.dailyCredits}<small> successful AI generations / 24h</small></strong>
      <p>${planDescriptions[plan.planKey]}</p>
      <div class="usage-plan-exams"><span>${plan.dailyCredits} AI generations / day</span><span>${plan.maxCourses} courses · ${plan.maxLibraryDocuments} saved documents</span><span>Up to ${plan.maxExamQuestions} exam questions · ${plan.maxPresentationSlides} slides</span></div>
      <ul class="usage-plan-highlights">
        <li>${icon("check",15)}<span>${t("Course-aware academic workspace")}</span></li>
        <li>${icon("check",15)}<span>${t("Research, lesson plans and lecture notes")}</span></li>
        <li>${icon("check",15)}<span>${t("Private library and offline drafts")}</span></li>
        <li>${icon("check",15)}<span>${plan.planKey === "free" ? t("English AI generation") : t("All supported AI generation languages")}</span></li>
        <li class="${plan.assessmentMarkingStudioEnabled ? "usage-feature-included" : "usage-feature-locked"}">${icon(plan.assessmentMarkingStudioEnabled ? "check" : "lock",15)}<span>${t("Assessment Marking Studio")}</span></li>
        <li class="${plan.assessmentMarkingStudioEnabled ? "usage-feature-included" : "usage-feature-locked"}">${icon(plan.assessmentMarkingStudioEnabled ? "check" : "lock",15)}<span>${t("Course Alignment Checker")}</span></li>
        <li class="${plan.planKey === "pro" ? "usage-feature-included" : "usage-feature-locked"}">${icon(plan.planKey === "pro" ? "workflow" : "lock",15)}<span>${t("Course-to-Class Workflow")}</span></li>
      </ul>
      <div class="usage-plan-price-state"><strong>${plan.planKey === "free" ? t("Free access") : t("Pro academic automation")}</strong><small>${plan.planKey === "free" ? t("Start free. Upgrade when you need advanced academic workflows.") : t("Three specialist workflows, multilingual generation and expanded workspace capacity.")}</small></div>
      ${plan.planKey === "pro" && showProAction ? `<button type="button" class="button button-primary full-width usage-plan-cta" data-action="usage-select-plan" data-plan="pro">${icon("sparkles",16)} ${isCurrent ? t("View Pro access options") : t("Unlock Pro")} ${icon("arrow-right",15)}</button>` : ""}
    </article>`;
}

function pageHeader(title: string, description: string, icon: IconRenderer): string {
  return `<header class="usage-subpage-header"><button type="button" class="icon-button usage-back-button" data-action="usage-back" aria-label="Back">${icon("arrow-left",19)}</button><div><h2>${title}</h2><p>${description}</p></div></header>`;
}

function formatEntitlementDate(value: string | null): string {
  if (!value) return "Not set";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Not available" : new Intl.DateTimeFormat(undefined, { day: "numeric", month: "long", year: "numeric" }).format(date);
}

function formatEntitlementDuration(start: string | null, end: string | null): string {
  if (!start || !end) return "Not recorded";
  const startAt = Date.parse(start);
  const endAt = Date.parse(end);
  if (!Number.isFinite(startAt) || !Number.isFinite(endAt) || endAt <= startAt) return "Not available";
  const days = Math.ceil((endAt - startAt) / 86_400_000);
  return `${days} ${days === 1 ? "day" : "days"}`;
}

function billingSchedule(icon: IconRenderer, language: UiLanguage, selected: string | null, currency: "NGN" | "USD"): string {
  const t = (value: string) => translateUiText(value, language);
  const options = [
    { key: "month", title: "Monthly", ngn: "₦6,000", usd: "US$7", cadence: "Billed every month", saving: "Standard price" },
    { key: "quarter", title: "Quarterly", ngn: "₦16,200", usd: "US$18.90", cadence: "Billed every 3 months", saving: "Save 10%" },
    { key: "half_year", title: "Half-yearly", ngn: "₦30,600", usd: "US$35.70", cadence: "Billed every 6 months", saving: "Save 15%" },
    { key: "year", title: "Annually", ngn: "₦57,600", usd: "US$67.20", cadence: "Billed every 12 months", saving: "Save 20%" },
  ];
  return `<section class="usage-billing-schedule" aria-labelledby="usage-billing-title">
    <div class="usage-billing-heading"><span class="eyebrow">${t("PRO BILLING OPTIONS")}</span><h3 id="usage-billing-title">${t("Choose your Pro billing period")}</h3><p>${t("Choose the commitment that suits you. Longer periods include a planned discount.")}</p></div>
    <div class="usage-currency-picker" role="group" aria-label="${t("Choose currency")}">
      <span>${t("Choose currency")}</span>
      <button type="button" class="usage-currency-choice ${currency === "NGN" ? "is-active" : ""}" data-action="select-billing-currency" data-currency="NGN" aria-pressed="${currency === "NGN"}">NGN · ₦</button>
      <button type="button" class="usage-currency-choice ${currency === "USD" ? "is-active" : ""}" data-action="select-billing-currency" data-currency="USD" aria-pressed="${currency === "USD"}">USD · $</button>
    </div>
    <div class="usage-billing-grid">${options.map((option) => `<article class="usage-billing-option ${option.key === "year" ? "usage-billing-option-annual" : ""} ${selected === option.key ? "is-selected" : ""}">
      <div class="usage-billing-option-top"><span>${t(option.title)}</span>${selected === option.key ? `<strong class="usage-billing-selected">${t("Selected")}</strong>` : ""}</div>
      <strong class="usage-billing-price" data-billing-currency-price data-ngn="${option.ngn}" data-usd="${option.usd}">${currency === "NGN" ? option.ngn : option.usd}</strong>
      <small>${t(option.cadence)}</small><em>${t(option.saving)}</em>
      <button type="button" class="button ${selected === option.key ? "button-primary" : "button-secondary"} usage-billing-select" data-action="select-billing-period" data-interval="${option.key}">${selected === option.key ? t("Selected") : t("Choose") + " " + t(option.title)}</button>
    </article>`).join("")}</div>

  </section>`;
}

export function renderUsagePage(accountUsage: AccountUsage, icon: IconRenderer, selectedPlanPage = 0, section: UsageSection = "overview", faqIndex = 0, faqPage = 0, language: UiLanguage = "en", billingExpanded = false, selectedBillingInterval: string | null = null, billingCurrency: "NGN" | "USD" = "NGN"): string {
  const t = (value: string) => translateUiText(value, language);
  const plans = accountUsage.plans.filter((plan) => plan.planKey === "free" || plan.planKey === "pro").sort((a,b) => a.dailyCredits - b.dailyCredits);
  const currentPlanKey = accountUsage.planKey;
  const currentPlan = plans.find((plan) => plan.planKey === currentPlanKey);
  const safePlanPage = Math.max(0, Math.min(plans.length - 1, selectedPlanPage));
  const selectedPlan = plans[safePlanPage];
  const safeFaqIndex = Math.max(0, Math.min(faqItems.length - 1, faqIndex));
  const faqStart = faqPage * 4;
  const visibleFaqs = faqItems.slice(faqStart, faqStart + 4);
  const menu = [
    ["allowance","My AI allowance","See credits remaining and exactly when the next credit unlocks.","sparkles"],
    ["workspace","Workspace limits","Check courses, library capacity, storage and workflow limits.","workflow"],
    ["my-plan","My current plan","Review the plan assigned to this account.","shield-check"],
    ["plans","View all plans","Compare Free and Pro together on one page.","book"],
    ["faq-list","Frequently asked questions","Get clear answers about credits, languages and upgrades.","info"],
  ] as const;
  let content = "";
  if (section === "overview") {
    content = pageHeader("Plans, usage and account limits","Review your credits, plan and workspace limits.",icon) + `
      <div class="usage-menu-grid">${menu.map(([key,title,desc,glyph]) => `<button type="button" class="usage-menu-card" data-action="usage-open-section" data-section="${key}"><span class="usage-menu-icon">${icon(glyph,20)}</span><span><strong>${title}</strong><small>${desc}</small></span>${icon("chevron",18)}</button>`).join("")}</div>`;
  } else if (section === "allowance") {
    content = pageHeader("My AI allowance","Your live generation balance and next unlock time.",icon) + renderUsageCard(accountUsage,icon) + `
      <div class="usage-subpage-actions"><button type="button" class="button button-secondary" data-action="refresh-usage">${icon("arrow",16)} Refresh allowance</button><span>Each successful AI generation uses one credit. The allowance rolls over request by request.</span></div>`;
  } else if (section === "workspace") {
    const metrics = [
      ["Courses",`${accountUsage.coursesUsed} / ${accountUsage.maxCourses}`,"Saved courses in your workspace."],
      ["Saved documents",`${accountUsage.libraryDocumentsUsed} / ${accountUsage.maxLibraryDocuments}`,"Maximum documents stored at one time; this does not reset."],
      ["Library storage",`${formatMegabytes(accountUsage.libraryBytesUsed)} / ${formatMegabytes(accountUsage.maxLibraryBytes)}`,"Approximate saved text and structured content, not PDF/PPT exports."],
      ["Active workflows",`${accountUsage.activeWorkflowsUsed} / ${accountUsage.maxActiveWorkflows}`,"Workflows currently in progress."],
      ["Exam questions",`Up to ${accountUsage.maxExamQuestions}`,"Maximum questions in one generated paper."],
      ["Presentation slides",`Up to ${accountUsage.maxPresentationSlides}`,"Maximum slides in one generated deck."],
    ];
    content = pageHeader("Workspace limits","Account capacity limits are separate from your rolling AI credit allowance.",icon) + `
      <div class="usage-metric-grid">${metrics.map(([label,value,help]) => `<article class="usage-metric-card"><span>${label}</span><strong>${value}</strong><small>${help}</small></article>`).join("")}</div>
      <p class="usage-disclaimer">Document count and saved-content storage do not reset daily or monthly. The server checks these limits before accepting a generation.</p>`;
  } else if (section === "my-plan") {
    const accessCard = accountUsage.planKey === "pro" ? `<section class="usage-entitlement-card" aria-label="Pro access status">
      <div class="usage-entitlement-glow"></div><span class="eyebrow">${t("PRO ACCESS CONFIRMED")}</span><h3>${t("Congratulations — Pro is unlocked.")}</h3>
      <p>${t("Your specialist academic studios and expanded workspace limits are active on this account.")}</p>
      <div class="usage-entitlement-dates"><div><small>${t("Access started")}</small><strong>${formatEntitlementDate(accountUsage.planStartsAt)}</strong></div><div><small>${t("Access duration")}</small><strong>${formatEntitlementDuration(accountUsage.planStartsAt,accountUsage.planEndsAt)}</strong></div><div><small>${t("Access expires")}</small><strong>${formatEntitlementDate(accountUsage.planEndsAt)}</strong></div></div>
      <p class="usage-entitlement-note">${accountUsage.planEndsAt ? t("Your current access remains active until the expiry date shown above.") : t("No expiry date is currently recorded for this access.")}</p>
    </section>` : "";
    content = pageHeader("My current plan","The plan currently assigned to your account.",icon) + accessCard + (currentPlan ? planCard(currentPlan,accountUsage.planKey,icon,language) : '<p class="usage-empty-state">Your plan details have not synced yet.</p>') + `
      <div class="usage-subpage-actions"><button type="button" class="button button-primary" data-action="usage-open-section" data-section="plans">Compare all plans ${icon("arrow",15)}</button></div>`;
  } else if (section === "plans") {
    if (billingExpanded) {
      const proPlan = plans.find((plan) => plan.planKey === "pro");
      content = pageHeader(t("Choose your Pro plan"),t("Review Pro access and select the billing period that works for you."),icon) + `
        <button type="button" class="button button-secondary usage-back-to-plans" data-action="usage-back-to-plans">${icon("arrow-left",15)} ${t("Back to all plans")}</button>
        <div class="usage-plan-grid usage-plan-grid-selected">${proPlan ? planCard(proPlan,accountUsage.planKey,icon,language,false) : ""}</div>
        ${billingSchedule(icon,language,selectedBillingInterval,billingCurrency)}`;
    } else {
      content = pageHeader("Compare plans","Compare Free and Pro together. Select Pro to reveal the available billing periods.",icon) + `
        <div class="usage-plan-grid usage-plan-grid-all">${plans.map((plan) => planCard(plan,accountUsage.planKey,icon,language)).join("")}</div>
        <div class="usage-billing-locked-hint"><span>${icon("info",16)}</span><p>${t("Select Pro to view billing periods and currency options.")}</p></div>`;
    }
  } else if (section === "checkout") {
    const intervals = [
      { key: "month", title: "Monthly", ngn: "₦6,000", usd: "US$7" },
      { key: "quarter", title: "Quarterly", ngn: "₦16,200", usd: "US$18.90" },
      { key: "half_year", title: "Half-yearly", ngn: "₦30,600", usd: "US$35.70" },
      { key: "year", title: "Annually", ngn: "₦57,600", usd: "US$67.20" },
    ];
    const chosen = intervals.find((item) => item.key === selectedBillingInterval) || intervals[0];
    const amount = billingCurrency === "NGN" ? chosen.ngn : chosen.usd;
    content = pageHeader(t("Review your Pro order"),t("Confirm your billing selection before secure payment."),icon) + `
      <button type="button" class="button button-secondary usage-back-to-plans" data-action="usage-checkout-back">${icon("arrow-left",15)} ${t("Back to billing options")}</button>
      <section class="usage-checkout-summary" aria-label="${t("Review your Pro order")}">
        <div class="usage-checkout-summary-top"><span class="eyebrow">LECTURENEX PRO</span><span class="usage-checkout-status">${t("Selected")}</span></div>
        <div class="usage-checkout-product"><div><h3>${t("Pro plan")}</h3><p>${t(chosen.title)} · ${t("Billed every month") === "Billed every month" && chosen.key !== "month" ? chosen.key === "quarter" ? "3 months" : chosen.key === "half_year" ? "6 months" : "12 months" : chosen.key === "month" ? "1 month" : ""}</p></div><strong>${amount}</strong></div>
        <div class="usage-checkout-detail"><span>${t("Billing currency")}</span><strong>${billingCurrency}</strong></div>
        <div class="usage-checkout-detail"><span>${t("Billing period")}</span><strong>${t(chosen.title)}</strong></div>
        <div class="usage-checkout-total"><span>${t("Total due")}</span><strong>${amount}</strong></div>
      </section>
      <section class="usage-payment-method" aria-label="${t("Payment method")}">
        <span class="eyebrow">${t("PAYMENT METHOD")}</span><h3>${t("Paystack secure checkout")}</h3>
        <p>${t("Payment provider setup is not complete yet.")}</p>
        <small>${t("When enabled, card details will be entered on Paystack's secure page. LECTURENEX never stores raw card details.")}</small>
      </section>
      <button type="button" class="button button-primary full-width usage-checkout-placeholder" disabled>${icon("lock",15)} ${t("Secure checkout coming soon")}</button>`;
  } else if (section === "faq-list") {
    content = pageHeader("Frequently asked questions","Choose a question to read a focused answer.",icon) + `
      <div class="usage-faq-list">${visibleFaqs.map((faq,index) => `<button type="button" class="usage-faq-link" data-action="usage-open-faq" data-index="${faqStart+index}"><span>${faq.question}</span>${icon("chevron",18)}</button>`).join("")}</div>
      <div class="usage-plan-pager"><button type="button" class="button button-secondary" data-action="usage-faq-page-prev" ${faqPage===0?"disabled":""}>${icon("arrow-left",15)} Previous</button><span>Page ${faqPage+1} of 2</span><button type="button" class="button button-secondary" data-action="usage-faq-page-next" ${faqPage>=1?"disabled":""}>Next ${icon("arrow",15)}</button></div>`;
  } else {
    const faq = faqItems[safeFaqIndex];
    content = pageHeader(faq.question,"Account guidance and plan information.",icon) + `<article class="usage-faq-answer"><span class="usage-menu-icon">${icon("info",22)}</span><p>${faq.answer}</p></article>` + (safeFaqIndex===3 ? '<button type="button" class="button button-primary" data-action="view-plans">View Pro plans</button>' : "");
  }
  return `<section class="usage-page usage-page-${section}">${content}</section>`;
}
