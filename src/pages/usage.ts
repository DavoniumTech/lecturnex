import type { AccountUsage } from "../lib/usage";

export type IconRenderer = (name: string, size?: number) => string;

export function renderUsageCard(accountUsage: AccountUsage, icon: IconRenderer, compact = false): string {
  const planLabels: Record<string, string> = { free: "Free", pro: "Pro", extended_pro: "Extended Pro" };
  const percent = Math.min(100, Math.round((accountUsage.used / Math.max(1, accountUsage.dailyLimit)) * 100));
  return `
    <section class="usage-card ${compact ? "usage-card-compact" : ""}" aria-label="AI credit usage">
      <div class="usage-card-main">
        <div class="usage-card-heading"><span class="usage-card-icon">${icon("sparkles", 18)}</span><div><span class="eyebrow">YOUR AI ALLOWANCE</span><strong>${planLabels[accountUsage.planKey] || "Free"} plan</strong></div></div>
        <div class="usage-balance"><strong>${accountUsage.available ? accountUsage.remaining : "—"}</strong><span>credits remaining</span><small>of ${accountUsage.dailyLimit} daily credits</small></div>
        <div class="usage-progress" role="progressbar" aria-label="AI credits used" aria-valuemin="0" aria-valuemax="${accountUsage.dailyLimit}" aria-valuenow="${accountUsage.used}"><span style="width:${percent}%"></span></div>
        <div class="usage-card-foot"><span>${accountUsage.used} used in the last 24 hours</span><span>Rolling 24-hour reset</span></div>
      </div>
      <div class="usage-card-detail"><div><span>Exam questions</span><strong>Up to ${accountUsage.maxExamQuestions}</strong></div><div><span>Allowance status</span><strong>${accountUsage.available ? "Synced" : "Awaiting sync"}</strong></div></div>
    </section>`;
}

export function renderUsagePage(accountUsage: AccountUsage, icon: IconRenderer): string {
  const plans = [
    { key: "free", name: "Free", credits: 5, exams: 10, notes: "A practical starting point", features: ["Academic research and drafting", "Private academic library", "Offline notes and drafts", "Core lecturer workflow"] },
    { key: "pro", name: "Pro", credits: 30, exams: 50, notes: "For regular teaching workflows", features: ["Everything in Free", "Higher daily AI allowance", "Larger examination sets", "Priority workflow capacity"] },
    { key: "extended_pro", name: "Extended Pro", credits: 100, exams: 100, notes: "For intensive academic preparation", features: ["Everything in Pro", "Highest current AI allowance", "Largest examination sets", "Designed for frequent academic work"] },
  ];
  const planLabel = plans.find((plan) => plan.key === accountUsage.planKey)?.name || "Free";
  return `
    <section class="usage-page">
      <div class="usage-page-intro">
        <span class="eyebrow">ACCOUNT / AI USAGE</span>
        <h2>Your AI allowance, clearly explained.</h2>
        <p>See what is available to your account, how much you have used and the limits attached to your current plan.</p>
      </div>
      ${renderUsageCard(accountUsage, icon)}
      <section class="usage-history-panel">
        <div class="usage-panel-heading"><div><span class="eyebrow">CURRENT ACCOUNT</span><h3>Allowance details</h3></div><span class="usage-sync-state ${accountUsage.available ? "is-synced" : ""}">${accountUsage.available ? "Live account data" : "Usage not synced"}</span></div>
        <div class="usage-detail-grid">
          <article><span>Current plan</span><strong>${planLabel}</strong><small>Plan assigned to your account</small></article>
          <article><span>AI credits remaining</span><strong>${accountUsage.available ? accountUsage.remaining : "—"} / ${accountUsage.dailyLimit}</strong><small>Successful generations in a rolling 24-hour window</small></article>
          <article><span>Examination questions</span><strong>Up to ${accountUsage.maxExamQuestions}</strong><small>Maximum questions per generation</small></article>
          <article><span>Usage period</span><strong>Rolling 24 hours</strong><small>Allowance refreshes as earlier requests leave the window</small></article>
        </div>
        <p class="usage-disclaimer">A credit represents one successful AI generation request. Failed requests should not consume a completed-generation credit. Actual provider availability may vary.</p>
        <button type="button" class="button button-secondary" data-action="refresh-usage">${icon("refresh-cw",16)} Refresh usage</button>
      </section>
      <section class="usage-plans-section">
        <div class="section-heading"><div><span class="eyebrow">PLAN STRUCTURE</span><h3>Plans available in LECTURENEX</h3><p>Paid plan activation and payments are not enabled yet. No charge will be made from this screen.</p></div></div>
        <div class="usage-plan-grid">
          ${plans.map((plan) => `
            <article class="usage-plan-card ${plan.key === accountUsage.planKey ? "is-current" : ""}">
              <div class="usage-plan-top"><span>${plan.name}</span>${plan.key === accountUsage.planKey ? '<span class="current-plan-tag">Current plan</span>' : ""}</div>
              <strong class="usage-plan-credits">${plan.credits}<small> credits / 24h</small></strong>
              <p>${plan.notes}</p>
              <div class="usage-plan-exams">Up to ${plan.exams} exam questions per generation</div>
              <ul>${plan.features.map((feature) => `<li>${icon("check",15)}<span>${feature}</span></li>`).join("")}</ul>
              <span class="usage-plan-status">${plan.key === "free" ? "Available" : "Coming later · no payment enabled"}</span>
            </article>`).join("")}
        </div>
      </section>
      <section class="usage-help-note"><span>${icon("shield-check",19)}</span><div><strong>Your allowance is account-controlled</strong><p>Credit limits are enforced by the academic service, not by the number shown in this interface. If the displayed balance looks wrong, refresh it and contact support.</p></div></section>
    </section>`;
}
