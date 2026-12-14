export interface WorkflowProgressRenderers {
  icon: (name: string, size?: number) => string;
  escapeHtml: (value: unknown) => string;
}

/** Render the approval-first academic production path for the selected stage. */
export function renderAcademicWorkflowProgress(
  activeTask: string,
  approvedSourceTitle: string,
  renderers: WorkflowProgressRenderers,
): string {
  const stages = [
    { key: "research_summary", label: "Research" },
    { key: "lesson_plan", label: "Lesson plan" },
    { key: "lecture_notes", label: "Lecture notes" },
    { key: "exam_questions", label: "Exam questions" },
    { key: "marking_guide", label: "Marking guide" },
  ] as const;
  const activeIndex = Math.max(0, stages.findIndex((stage) => stage.key === activeTask));
  const { icon, escapeHtml } = renderers;
  return `
    <section class="academic-workflow-progress" aria-label="Academic workflow progress">
      <div class="workflow-progress-heading"><div><span class="eyebrow">APPROVAL-BASED WORKFLOW</span><strong>Build your teaching materials step by step</strong></div><span>Step ${activeIndex + 1} of 5</span></div>
      <ol>${stages.map((stage, index) => `<li class="${index < activeIndex ? "is-complete" : index === activeIndex ? "is-current" : "is-upcoming"}"><span class="workflow-step-index">${index < activeIndex ? icon("check",13) : index + 1}</span><span>${stage.label}</span></li>`).join("")}</ol>
      ${approvedSourceTitle ? `<p class="workflow-source-context">Using your approved previous document: <strong>${escapeHtml(approvedSourceTitle)}</strong></p>` : ""}
      <p class="workflow-approval-note">${icon("shield-check",14)} Each stage is generated only after you choose to continue. You can review, edit or stop at any point.</p>
    </section>`;
}
