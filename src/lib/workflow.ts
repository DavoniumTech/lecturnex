import { supabase } from "./supabase";

export interface AcademicWorkflowSummary {
  id: string;
  title: string;
  workflow_type: "research_to_teaching" | "teaching_to_assessment";
  current_stage: "research_analysis" | "course_outline" | "lesson_plan" | "lecture_notes" | "presentation_deck" | "exam_questions" | "marking_guide" | "completed";
  status: "active" | "paused" | "completed" | "archived";
  created_at: string;
  updated_at: string;
}

export interface ResumableWorkflow {
  workflow: AcademicWorkflowSummary;
  nextTask: "course_outline" | "lesson_plan" | "lecture_notes" | "presentation_deck" | "exam_questions" | "marking_guide";
  sourceDocument: {
    id: string;
    title: string;
    content_markdown: string;
    document_type: string;
    created_at: string;
  };
}

export interface WorkflowProgressRenderers {
  icon: (name: string, size?: number) => string;
  escapeHtml: (value: unknown) => string;
}

/** Load only the current lecturer's active and paused workflow records. */
export async function listAcademicWorkflows(ownerUserId: string): Promise<AcademicWorkflowSummary[]> {
  const { data, error } = await supabase
    .from("academic_workflows")
    .select("id,title,workflow_type,current_stage,status,created_at,updated_at")
    .eq("owner_user_id", ownerUserId)
    .in("status", ["active", "paused"])
    .order("updated_at", { ascending: false })
    .limit(5);
  if (error) throw error;
  return (data || []) as AcademicWorkflowSummary[];
}

/** Resolve the latest successful output document so a workflow can resume after reload. */
export async function getResumableWorkflow(
  workflow: AcademicWorkflowSummary,
  ownerUserId: string,
): Promise<ResumableWorkflow> {
  const { data: step, error: stepError } = await supabase
    .from("academic_workflow_steps")
    .select("output_document_id")
    .eq("workflow_id", workflow.id)
    .eq("owner_user_id", ownerUserId)
    .not("output_document_id", "is", null)
    .order("step_order", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (stepError) throw stepError;
  if (!step?.output_document_id) {
    throw new Error("This workflow does not have a saved output to continue from.");
  }

  const { data: sourceDocument, error: documentError } = await supabase
    .from("generated_documents")
    .select("id,title,content_markdown,document_type,created_at")
    .eq("id", step.output_document_id)
    .eq("owner_user_id", ownerUserId)
    .single();
  if (documentError || !sourceDocument) {
    throw documentError || new Error("The saved source document for this workflow is unavailable.");
  }
  // Resume from the actual latest saved output, not only current_stage.
  // The database stage field predates course outlines and presentations.
  const nextTaskByDocumentType: Record<string, ResumableWorkflow["nextTask"]> = {
    research_summary: "course_outline",
    course_outline: "lesson_plan",
    lesson_plan: "lecture_notes",
    lecture_notes: "presentation_deck",
    presentation_deck: "exam_questions",
    exam_questions: "marking_guide",
  };
  const legacyNextTaskByStage: Record<string, ResumableWorkflow["nextTask"]> = {
    research_analysis: "course_outline",
    course_outline: "lesson_plan",
    lesson_plan: "lecture_notes",
    lecture_notes: "presentation_deck",
    presentation_deck: "exam_questions",
    exam_questions: "marking_guide",
  };
  const nextTask = nextTaskByDocumentType[sourceDocument.document_type] || legacyNextTaskByStage[workflow.current_stage];
  if (!nextTask) throw new Error("This workflow has already reached its final stage.");
  return { workflow, nextTask, sourceDocument };
}

export function workflowStageLabel(stage: string): string {
  const labels: Record<string, string> = {
    research_analysis: "Research completed",
    course_outline: "Course outline completed",
    lesson_plan: "Lesson plan completed",
    lecture_notes: "Lecture notes completed",
    presentation_deck: "Presentation completed",
    exam_questions: "Examination questions completed",
    marking_guide: "Marking guide completed",
    completed: "Workflow completed",
  };
  return labels[stage] || "Academic workflow";
}

/** Render the approval-first academic production path for the selected stage. */
export function renderAcademicWorkflowProgress(
  activeTask: string,
  approvedSourceTitle: string,
  renderers: WorkflowProgressRenderers,
): string {
  const stages = [
    { key: "course_outline", label: "Course outline" },
    { key: "lesson_plan", label: "Lesson plan" },
    { key: "lecture_notes", label: "Lecture notes" },
    { key: "presentation_deck", label: "Presentation" },
    { key: "exam_questions", label: "Exam questions" },
    { key: "marking_guide", label: "Marking guide" },
  ] as const;
  const activeIndex = Math.max(0, stages.findIndex((stage) => stage.key === activeTask));
  const { icon, escapeHtml } = renderers;
  return `
    <section class="academic-workflow-progress" aria-label="Academic workflow progress">
      <div class="workflow-progress-heading"><div><span class="eyebrow">APPROVAL-BASED WORKFLOW</span><strong>Build your teaching materials step by step</strong></div><span>Step ${activeIndex + 1} of 6</span></div>
      <ol>${stages.map((stage, index) => `<li class="${index < activeIndex ? "is-complete" : index === activeIndex ? "is-current" : "is-upcoming"}"><span class="workflow-step-index">${index < activeIndex ? icon("check",13) : index + 1}</span><span>${stage.label}</span></li>`).join("")}</ol>
      ${approvedSourceTitle ? `<p class="workflow-source-context">Using your approved previous document: <strong>${escapeHtml(approvedSourceTitle)}</strong></p>` : ""}
      <div class="workflow-progress-footer"><p class="workflow-approval-note">${icon("shield-check",14)} Each stage is generated only after you choose to continue. You can review, edit or stop at any point.</p><button type="button" class="workflow-pause-action" data-action="pause-workflow">Pause workflow</button></div>
    </section>`;
}
