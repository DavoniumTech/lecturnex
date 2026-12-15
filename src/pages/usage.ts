import { formatCreditCountdown, type AccountUsage, type PlanSummary } from "../lib/usage";

function formatMegabytes(bytes: number): string {
  const value = Math.max(0, bytes) / (1024 * 1024);
  if (value === 0) return "0 KB";
  return value < 1 ? Math.max(1, Math.round(value * 1024)) + " KB" : value.toFixed(value >= 100 ? 0 : 1) + " MB";
}


export type IconRenderer = (name: string, size?: number) => string;

const planDescriptions: Record<PlanSummary["planKey"], string> = {
  free: "Explore the academic workspace and build a consistent teaching workflow.",
  pro: "For lecturers who prepare academic material regularly throughout the week.",
  extended_pro: "For intensive academic preparation with a higher generation allowance.",
};

export function renderUsageCard(accountUsage: AccountUsage, icon: IconRenderer, compact = false): string {
  const plan = accountUsage.plans.find((item) => item.planKey === accountUsage.planKey);
  const percent = accountUsage.available
    ? Math.min(100, Math.round((accountUsage.used / Math.max(1, accountUsage.dailyLimit)) * 100))
    : 0;
  const nextCreditLabel = !accountUsage.available
    ? "Usage has not synced"
    : accountUsage.remaining >= accountUsage.dailyLimit
      ? "Your full allowance is available"
      : accountUsage.nextCreditAt
        ? formatCreditCountdown(accountUsage.nextCreditAt)
        : "Checking next unlock…";
  return `
    <section class="usage-card ${compact ? "usage-card-compact" : ""}" aria-label="AI credit usage">
      <div class="usage-card-main">
        <div class="usage-card-heading">
          <span class="usage-card-icon">${icon("sparkles", 18)}</span>
          <div><span class="eyebrow">YOUR AI ALLOWANCE</span><strong>${plan?.displayName || "Free"} plan</strong></div>
        </div>
        <div class="usage-balance">
          <strong>${accountUsage.available ? accountUsage.remaining : "—"}</strong>
          <span>credits remaining</span>
          <small>of ${accountUsage.dailyLimit} per rolling 24 hours</small>
        </div>
        <div class="usage-progress" role="progressbar" aria-label="AI credits used" aria-valuemin="0" aria-valuemax="${accountUsage.dailyLimit}" aria-valuenow="${accountUsage.used}">
          <span style="width:${percent}%"></span>
        </div>
        <div class="usage-card-foot">
          <span>${accountUsage.available ? accountUsage.used + " successful generations used" : "Usage has not synced"}</span>
          <span>Rolling 24-hour allowance</span>
        </div>
        <div class="usage-next-credit" aria-live="off">
          <span>Next credit unlocks in</span>
          <strong ${accountUsage.nextCreditAt && accountUsage.remaining < accountUsage.dailyLimit ? `data-usage-countdown data-next-credit-at="${accountUsage.nextCreditAt}"` : ""}>${nextCreditLabel}</strong>
        </div>
      </div>
      <div class="usage-card-detail">
        <div><span>Exam questions</span><strong>Up to ${accountUsage.maxExamQuestions}</strong></div>
        <div><span>Presentation slides</span><strong>Up to ${accountUsage.maxPresentationSlides}</strong></div>
        <div><span>Courses</span><strong>${accountUsage.coursesUsed} / ${accountUsage.maxCourses}</strong></div>
        <div><span>Saved library</span><strong>${accountUsage.libraryDocumentsUsed} / ${accountUsage.maxLibraryDocuments}</strong></div>
        <div><span>Library storage</span><strong>${formatMegabytes(accountUsage.libraryBytesUsed)} / ${formatMegabytes(accountUsage.maxLibraryBytes)}</strong></div>
        <div><span>Active workflows</span><strong>${accountUsage.activeWorkflowsUsed} / ${accountUsage.maxActiveWorkflows}</strong></div>
        <div><span>Account status</span><strong>${accountUsage.available ? "Synced" : "Awaiting sync"}</strong></div>
      </div>
    </section>`;
}

function planCard(plan: PlanSummary, currentPlan: string, icon: IconRenderer): string {
  const isCurrent = plan.planKey === currentPlan;
  return `
    <article class="usage-plan-card ${isCurrent ? "is-current" : ""}">
      <div class="usage-plan-top">
        <span>${plan.displayName}</span>
        ${isCurrent ? '<span class="current-plan-tag">Your current plan</span>' : ""}
      </div>
      <strong class="usage-plan-credits">${plan.dailyCredits}<small> successful AI generations / 24h</small></strong>
      <p>${planDescriptions[plan.planKey]}</p>
      <div class="usage-plan-exams">Up to ${plan.maxExamQuestions} examination questions · ${plan.maxPresentationSlides} presentation slides · ${plan.maxCourses} courses · ${plan.maxLibraryDocuments} saved documents · ${formatMegabytes(plan.maxLibraryBytes)} library storage · ${plan.maxActiveWorkflows} active workflows</div>
      <ul>
        <li>${icon("check", 15)}<span>Course-aware academic workspace</span></li>
        <li>${icon("check", 15)}<span>Research, lesson plans and lecture notes</span></li>
        <li>${icon("check", 15)}<span>Assessment and marking-guide workflow</span></li>
        <li>${icon("check", 15)}<span>Private library and offline drafts</span></li>
        <li>${icon("check", 15)}<span>${plan.planKey === "free" ? "All supported app interface languages; exam questions in English" : "All currently supported interface and AI generation languages"}</span></li>
        <li>${icon("check", 15)}<span>Capacity controls that protect your saved academic work</span></li>
      </ul>
      <div class="usage-plan-price-state">
        <strong>Launch pricing to be announced</strong>
        <small>${plan.planKey === "free" ? "Free access is available now." : "Paid activation is not available yet."}</small>
      </div>
    </article>`;
}

export function renderUsagePage(accountUsage: AccountUsage, icon: IconRenderer, selectedPlanPage = 0): string {
  const currentPlan = accountUsage.plans.find((plan) => plan.planKey === accountUsage.planKey);
  const plans = [...accountUsage.plans].sort((a, b) => a.dailyCredits - b.dailyCredits);
  const safePlanPage = Math.max(0, Math.min(plans.length - 1, selectedPlanPage));
  const selectedPlan = plans[safePlanPage];
  const nextCreditLabel = !accountUsage.available
    ? "Usage has not synced"
    : accountUsage.remaining >= accountUsage.dailyLimit
      ? "Your full allowance is available"
      : accountUsage.nextCreditAt
        ? formatCreditCountdown(accountUsage.nextCreditAt)
        : "Checking next unlock…";
  return `
    <section class="usage-page">
      <header class="usage-page-intro">
        <span class="eyebrow">ACCOUNT / PLANS & USAGE</span>
        <h2>Know your allowance before you work.</h2>
        <p>Your AI balance, saved-library capacity, workspace limits and plan allowances are visible here. There are no hidden credit deductions or paid upgrades active in this release.</p>
      </header>

      ${renderUsageCard(accountUsage, icon)}

      <section class="usage-history-panel">
        <div class="usage-panel-heading">
          <div><span class="eyebrow">YOUR ACCOUNT</span><h3>Allowance details</h3></div>
          <span class="usage-sync-state ${accountUsage.available ? "is-synced" : ""}">${accountUsage.available ? "Live account data" : "Usage not synced"}</span>
        </div>
        <div class="usage-detail-grid">
          <article><span>Current plan</span><strong>${currentPlan?.displayName || "Free"}</strong><small>Plan assigned to your account</small></article>
          <article><span>Credits remaining</span><strong>${accountUsage.available ? accountUsage.remaining : "—"} / ${accountUsage.dailyLimit}</strong><small>Successful AI generations in the last 24 hours</small></article>
          <article><span>Exam question limit</span><strong>${accountUsage.maxExamQuestions}</strong><small>Maximum questions in one generation</small></article>
          <article><span>Presentation slide limit</span><strong>${accountUsage.maxPresentationSlides}</strong><small>Maximum slides in one generated deck</small></article>
          <article><span>Courses</span><strong>${accountUsage.coursesUsed} / ${accountUsage.maxCourses}</strong><small>Saved courses in your workspace</small></article>
          <article><span>Saved library</span><strong>${accountUsage.libraryDocumentsUsed} / ${accountUsage.maxLibraryDocuments}</strong><small>Maximum saved documents at one time; not a daily or monthly counter.</small></article>
          <article><span>Library storage</span><strong>${formatMegabytes(accountUsage.libraryBytesUsed)} / ${formatMegabytes(accountUsage.maxLibraryBytes)}</strong><small>Approximate saved text and structured content. This account allowance does not reset daily or monthly.</small></article>
          <article><span>Active workflows</span><strong>${accountUsage.activeWorkflowsUsed} / ${accountUsage.maxActiveWorkflows}</strong><small>Workflows currently in progress</small></article>
          <article><span>Allowance period</span><strong>Rolling 24 hours</strong><small>Earlier successful generations become available again after 24 hours.</small></article>
          <article><span>Next credit unlock</span><strong ${accountUsage.nextCreditAt && accountUsage.remaining < accountUsage.dailyLimit ? `data-usage-countdown data-next-credit-at="${accountUsage.nextCreditAt}"` : ""}>${nextCreditLabel}</strong><small>One credit returns as each successful request reaches 24 hours old.</small></article>
        </div>
        <p class="usage-disclaimer">One credit is one successful AI generation request. Saved documents stay in your library until you delete them. The server enforces your document and storage limits; failed AI requests are not counted as successful generations.</p>
        <button type="button" class="button button-secondary" data-action="refresh-usage">${icon("refresh-cw", 16)} Refresh usage</button>
      </section>

      <section class="usage-plans-section">
        <div class="section-heading">
          <div>
            <span class="eyebrow">PLANS & PRICING</span>
            <h3>Plans available in LECTURENEX</h3>
            <p>Compare the limits currently configured for each plan. Paid pricing and checkout will be published before Pro or Extended Pro can be activated.</p>
          </div>
        </div>
        <div class="usage-plan-pager" aria-label="Plan comparison pages">
          <button type="button" class="button button-secondary" data-action="plan-page-prev" ${safePlanPage === 0 ? "disabled" : ""}>Previous plan</button>
          <span><span>Plan</span> ${safePlanPage + 1} <span>of</span> ${plans.length}</span>
          <button type="button" class="button button-secondary" data-action="plan-page-next" ${safePlanPage >= plans.length - 1 ? "disabled" : ""}>Next plan</button>
        </div>
        <div class="usage-plan-grid">${selectedPlan ? planCard(selectedPlan, accountUsage.planKey, icon) : ""}</div>
        <div class="usage-pricing-note">
          <span>${icon("info", 17)}</span>
          <p><strong>No paid subscription is being sold from this page.</strong> Pro and Extended Pro are plan foundations only. We will show the exact price, billing period, payment method, renewal and cancellation terms before enabling checkout.</p>
        </div>
      </section>

      <section class="usage-faq">
        <div class="section-heading"><div><span class="eyebrow">CLEAR ANSWERS</span><h3>AI credits and plan questions</h3></div></div>
        <details><summary>Does my library allowance reset?</summary><p>No. The document count and saved-content storage are account capacity limits, not daily or monthly allowances. They remain in place until you delete saved documents or your plan changes. The storage figure measures approximate text and structured document content, not PDF or PowerPoint file uploads.</p></details>
        <details><summary>What counts as one AI credit?</summary><p>One successful generation request—for example, one research summary, lesson plan, lecture-notes draft, examination paper or marking guide. Editing a saved document does not itself generate a new AI draft.</p></details>
        <details><summary>When do my credits refresh?</summary><p>The current allowance uses a rolling 24-hour window. It is not a midnight reset. As earlier successful generations age out of that window, available credits return.</p></details>
        <details><summary>Which languages can I use?</summary><p>Every plan can use all six supported application-interface languages: English, Hausa, Arabic, Spanish, French and Chinese. Free accounts generate examination questions in English; other academic tasks can use any supported generation language. Pro and Extended Pro retain access to all supported generation languages, including Yoruba and Igbo. Translation coverage is being expanded feature by feature, so academic output should always be reviewed.</p></details>
        <details><summary>Can I upgrade to Pro or Extended Pro now?</summary><p>Not yet. The plan limits are configured, but payment checkout and paid-plan activation have not been launched. You will not be charged by viewing this page.</p></details>
        <details><summary>What happens if an AI provider is unavailable?</summary><p>The academic service can try configured alternative providers. If the service still cannot complete a request, LECTURENEX should show an actionable error instead of pretending that a draft was created.</p></details>
        <details><summary>Does a larger plan guarantee more accurate academic work?</summary><p>No. A larger allowance provides more generation capacity, not guaranteed accuracy. Always review research, references, questions and marking guidance before using them.</p></details>
      </section>

      <section class="usage-help-note">
        <span>${icon("shield-check", 19)}</span>
        <div><strong>Your allowance is enforced by the academic service</strong><p>The balance shown here is a readable account view. If it does not match your actual generation history, refresh it and contact support. The server-side limit remains authoritative.</p></div>
      </section>
    </section>`;
}
