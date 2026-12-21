import { formatCreditCountdown, type AccountUsage, type PlanSummary } from "../lib/usage";
import { translateUiText, type UiLanguage } from "../lib/i18n";

function formatMegabytes(bytes: number): string {
  const value = Math.max(0, bytes) / (1024 * 1024);
  if (value === 0) return "0 KB";
  return value < 1 ? Math.max(1, Math.round(value * 1024)) + " KB" : value.toFixed(value >= 100 ? 0 : 1) + " MB";
}

export type IconRenderer = (name: string, size?: number) => string;
export type UsageSection = "overview" | "allowance" | "workspace" | "my-plan" | "plans" | "faq-list" | "faq-answer";

const planDescriptions: Partial<Record<PlanSummary["planKey"], string>> = {
  free: "Explore the academic workspace and build a consistent teaching workflow.",
  pro: "For lecturers who prepare academic material regularly throughout the week.",
};

const faqItems = [
  { question: "When do my AI credits refresh?", answer: "Your AI allowance uses a rolling 24-hour window, not a midnight reset. Each successful generation returns one credit exactly when that generation reaches 24 hours old. The countdown on your allowance page shows the next expected unlock." },
  { question: "What counts as one AI credit?", answer: "One successful AI generation request uses one credit, whether it creates lecture notes, a lesson plan, an assessment, a marking guide, a course outline, a research summary or a presentation. Failed requests are not counted as successful generations." },
  { question: "Does my library allowance reset?", answer: "No. Saved-document count and saved-content storage are account capacity limits, not daily or monthly allowances. They remain until you delete saved documents or your plan changes. Storage measures saved text and structured content, not exported PDF or PowerPoint files." },
  { question: "Which languages can I use?", answer: "Every plan can use all six application-interface languages: English, Hausa, Arabic, Spanish, French and Chinese. Free AI generation is in English. Pro unlocks the other supported AI generation languages, including Yoruba and Igbo, across lesson plans, lecture notes, assessments and all other academic tasks." },
  { question: "Can I upgrade to Pro now?", answer: "The plan limits and upgrade paths are being prepared, but paid checkout and paid-plan activation are not available yet. You will not be charged by viewing plans. We will publish the price, billing period, payment options, renewal and cancellation terms before accepting payment." },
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

function planCard(plan: PlanSummary, currentPlan: string, icon: IconRenderer, language: UiLanguage): string {
  const t = (value: string) => translateUiText(value, language);
  const isCurrent = plan.planKey === currentPlan;
  return `
    <article class="usage-plan-card ${isCurrent ? "is-current" : ""}">
      <div class="usage-plan-top"><span>${plan.displayName}</span>${isCurrent ? '<span class="current-plan-tag">Your current plan</span>' : ""}</div>
      <strong class="usage-plan-credits">${plan.dailyCredits}<small> successful AI generations / 24h</small></strong>
      <p>${planDescriptions[plan.planKey]}</p>
      <div class="usage-plan-exams">Up to ${plan.maxExamQuestions} examination questions · ${plan.maxPresentationSlides} presentation slides · ${plan.maxCourses} courses · ${plan.maxLibraryDocuments} saved documents · ${formatMegabytes(plan.maxLibraryBytes)} library storage · ${plan.maxActiveWorkflows} active workflows</div>
      <ul>
        <li>${icon("check",15)}<span>Course-aware academic workspace</span></li>
        <li>${icon("check",15)}<span>Research, lesson plans and lecture notes</span></li>
        <li>${icon("check",15)}<span>Assessment and marking-guide workflow</span></li>
        <li>${icon("check",15)}<span>Private library and offline drafts</span></li>
        <li>${icon("check",15)}<span>All supported application-interface languages</span></li>
        <li>${icon("check",15)}<span>${plan.planKey === "free" ? "English AI generation" : "All supported AI generation languages"}</span></li>
        <li class="${plan.assessmentMarkingStudioEnabled ? "usage-feature-included" : "usage-feature-locked"}">${icon(plan.assessmentMarkingStudioEnabled ? "check" : "lock",15)}<span><strong>${t("Assessment Marking Studio")}</strong><small>${t("Evaluate a student submission against your marking criteria, award criterion-level marks and prepare actionable feedback.")}</small></span></li>
        <li class="${plan.courseAlignmentCheckerEnabled ? "usage-feature-included" : "usage-feature-locked"}">${icon(plan.courseAlignmentCheckerEnabled ? "check" : "lock",15)}<span><strong>${t("Course Alignment Checker")}</strong><small>${t("Review alignment between course outcomes, teaching content and assessment coverage; identify gaps and improvement opportunities.")}</small></span></li>
      </ul>
      ${(plan.assessmentMarkingStudioEnabled || plan.courseAlignmentCheckerEnabled) ? `
        <div class="usage-pro-tool-actions">
          ${plan.assessmentMarkingStudioEnabled ? `<button type="button" class="button button-primary" data-action="launch-pro-tool" data-tool="assessment_marking_studio">${icon("clipboard-check",15)} ${t("Open Assessment Marking Studio")}</button>` : ""}
          ${plan.courseAlignmentCheckerEnabled ? `<button type="button" class="button button-secondary" data-action="launch-pro-tool" data-tool="course_alignment_checker">${icon("scan-search",15)} ${t("Open Course Alignment Checker")}</button>` : ""}
        </div>` : `
        <div class="usage-pro-tool-actions">
          <button type="button" class="button button-secondary" data-action="usage-open-section" data-section="plans">${icon("lock",15)} ${t("Upgrade to Pro")}</button>
        </div>`}
      <div class="usage-plan-price-state"><strong>${plan.planKey === "free" ? "Free access" : t("Pro launch price proposal")}</strong><small>${plan.planKey === "free" ? "Free access is available now." : t("₦6,000 / month · US$7 / month. Checkout is not active yet.")}</small></div>
    </article>`;
}

function pageHeader(title: string, description: string, icon: IconRenderer): string {
  return `<header class="usage-subpage-header"><button type="button" class="icon-button usage-back-button" data-action="usage-back" aria-label="Back">${icon("arrow-left",19)}</button><div><h2>${title}</h2><p>${description}</p></div></header>`;
}

export function renderUsagePage(accountUsage: AccountUsage, icon: IconRenderer, selectedPlanPage = 0, section: UsageSection = "overview", faqIndex = 0, faqPage = 0, language: UiLanguage = "en"): string {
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
    content = pageHeader("My current plan","The plan currently assigned to your account.",icon) + (currentPlan ? planCard(currentPlan,accountUsage.planKey,icon,language) : '<p class="usage-empty-state">Your plan details have not synced yet.</p>') + `
      <div class="usage-subpage-actions"><button type="button" class="button button-primary" data-action="usage-open-section" data-section="plans">Compare all plans ${icon("arrow",15)}</button></div>`;
  } else if (section === "plans") {
    content = pageHeader("Compare plans","Compare Free and Pro together. Scroll this page to review every feature and limit.",icon) + `
      <div class="usage-plan-grid usage-plan-grid-all">${plans.map((plan) => planCard(plan,accountUsage.planKey,icon,language)).join("")}</div>
      <section class="usage-billing-schedule" aria-labelledby="usage-billing-title">
        <div class="usage-billing-heading"><span class="eyebrow">${t("PRO BILLING OPTIONS")}</span><h3 id="usage-billing-title">${t("Choose a billing period")}</h3><p>${t("Proposed regional pricing. Longer commitments include a planned discount; no payment is taken until secure checkout is enabled.")}</p></div>
        <div class="usage-billing-grid">
          <article class="usage-billing-option"><span>${t("Monthly")}</span><strong>₦6,000</strong><small>US$7 · ${t("billed every month")}</small><em>${t("Standard price")}</em></article>
          <article class="usage-billing-option"><span>${t("Quarterly")}</span><strong>₦16,200</strong><small>US$18.90 · ${t("every 3 months")}</small><em>${t("Save 10%")}</em></article>
          <article class="usage-billing-option"><span>${t("Half-yearly")}</span><strong>₦30,600</strong><small>US$35.70 · ${t("every 6 months")}</small><em>${t("Save 15%")}</em></article>
          <article class="usage-billing-option usage-billing-option-annual"><span>${t("Annually")}</span><strong>₦57,600</strong><small>US$67.20 · ${t("every 12 months")}</small><em>${t("Save 20%")}</em></article>
        </div>
      </section>
      <div class="usage-pricing-note"><span>${icon("info",17)}</span><p><strong>${t("Secure checkout is not active yet.")}</strong> ${t("These are proposed prices for planning and display. Payment provider setup, currency handling, renewals, receipts, refunds and cancellation controls must be verified before accepting payment.")}</p></div>`;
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
