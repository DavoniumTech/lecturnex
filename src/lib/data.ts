import { supabase } from "./supabase";
import type { AcademicDocument, Course, LecturerProfile } from "./types";

export async function getProfile(userId: string): Promise<LecturerProfile | null> {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .maybeSingle();
  if (error) throw error;
  return data as LecturerProfile | null;
}

export async function saveProfile(
  userId: string,
  values: Partial<LecturerProfile>,
): Promise<LecturerProfile> {
  const { data, error } = await supabase
    .from("profiles")
    .update(values)
    .eq("id", userId)
    .select("*")
    .single();
  if (error) throw error;
  return data as LecturerProfile;
}

export async function listCourses(): Promise<Course[]> {
  const { data, error } = await supabase
    .from("courses")
    .select("id, course_code, title, description, academic_level, academic_year, semester, credit_units, course_outline, is_active, created_at")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as Course[];
}

export async function createCourse(input: {
  title: string;
  course_code?: string | null;
  description?: string | null;
  academic_level?: string | null;
  academic_year?: string | null;
  semester?: string | null;
  credit_units?: number | null;
  course_outline?: string | null;
}): Promise<Course> {
  const { data, error } = await supabase
    .from("courses")
    .insert(input)
    .select("*")
    .single();
  if (error) throw error;
  return data as Course;
}

export async function listDocuments(limit = 100): Promise<AcademicDocument[]> {
  const { data, error } = await supabase
    .from("generated_documents")
    .select("id, title, document_type, content_markdown, structured_content, input_summary, status, created_at, ai_provider, ai_model, course_id, document_metadata")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return (data ?? []) as AcademicDocument[];
}

/** Fetch one bounded library page. The exact count is used for honest capacity and pagination. */
export async function listLibraryDocuments(
  userId: string,
  page = 0,
  search = "",
  pageSize = 50,
): Promise<{ documents: AcademicDocument[]; count: number }> {
  const safePage = Math.max(0, Math.floor(page));
  const safeSize = Math.max(10, Math.min(100, Math.floor(pageSize)));
  const safeSearch = search.trim().slice(0, 80).replace(/[^\p{L}\p{N}\s_-]/gu, " ").replace(/\s+/g, " ");
  let query = supabase
    .from("generated_documents")
    .select("id, title, document_type, content_markdown, structured_content, input_summary, status, created_at, ai_provider, ai_model, course_id, document_metadata", { count: "exact" })
    .eq("owner_user_id", userId)
    .order("created_at", { ascending: false });
  if (safeSearch) {
    const term = safeSearch.replace(/[*]/g, " ");
    query = query.or("title.ilike.%"+term+"%,document_type.ilike.%"+term+"%,input_summary.ilike.%"+term+"%");
  }
  const start = safePage * safeSize;
  const { data, error, count } = await query.range(start, start + safeSize - 1);
  if (error) throw error;
  return { documents: (data ?? []) as AcademicDocument[], count: count ?? 0 };
}

/** Delete one saved academic document. Supabase row-level security enforces ownership. */
export async function deleteDocument(documentId: string): Promise<void> {
  const { error } = await supabase
    .from("generated_documents")
    .delete()
    .eq("id", documentId);
  if (error) throw error;
}

export async function getDashboardData() {
  const [courses, documents] = await Promise.all([
    listCourses(),
    listDocuments(6),
  ]);
  return {
    courses,
    documents,
    activeCourses: courses.filter((course) => course.is_active).length,
    savedDocuments: documents.length,
  };
}

export async function deleteCourse(courseId: string): Promise<void> {
  const { error } = await supabase.from("courses").delete().eq("id", courseId);
  if (error) throw error;
}

export async function updateDocument(
  documentId: string,
  values: { title: string; content_markdown: string },
): Promise<AcademicDocument> {
  const { data, error } = await supabase
    .from("generated_documents")
    .update({
      title: values.title,
      content_markdown: values.content_markdown,
    })
    .eq("id", documentId)
    .select("id, title, document_type, content_markdown, structured_content, input_summary, status, created_at, ai_provider, ai_model, course_id, document_metadata")
    .single();
  if (error) throw error;
  return data as AcademicDocument;
}

export async function updateCourse(
  courseId: string,
  values: Partial<Pick<Course, "title" | "course_code" | "description" | "academic_level" | "academic_year" | "semester" | "credit_units" | "course_outline">>,
): Promise<Course> {
  const { data, error } = await supabase.from("courses").update(values).eq("id", courseId).select("*").single();
  if (error) throw error;
  return data as Course;
}

export async function setCourseActive(courseId: string, isActive: boolean): Promise<void> {
  const { error } = await supabase
    .from("courses")
    .update({ is_active: isActive })
    .eq("id", courseId);
  if (error) throw error;
}
