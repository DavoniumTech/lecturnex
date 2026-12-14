import { supabase } from "./supabase";

export interface LecturerFeedbackInput {
  ownerUserId: string;
  feedbackType: "suggestion" | "problem" | "experience" | "billing" | "other";
  rating: number | null;
  subject: string;
  message: string;
  pageKey: string;
}

/** Submit validated feedback for the authenticated lecturer. RLS remains authoritative. */
export async function submitLecturerFeedback(input: LecturerFeedbackInput): Promise<void> {
  const subject = input.subject.trim().slice(0, 160);
  const message = input.message.trim().slice(0, 4000);
  if (!subject) throw new Error("Add a short subject before sending feedback.");
  if (message.length < 20) throw new Error("Please add at least 20 characters so our team can understand your feedback.");
  if (input.rating !== null && (!Number.isInteger(input.rating) || input.rating < 1 || input.rating > 5)) {
    throw new Error("Choose a valid rating between 1 and 5.");
  }
  const { error } = await supabase.from("lecturer_feedback").insert({
    owner_user_id: input.ownerUserId,
    feedback_type: input.feedbackType,
    rating: input.rating,
    subject,
    message,
    page_key: input.pageKey.slice(0, 80),
    app_version: "0.1.0",
  });
  if (error) throw error;
}
