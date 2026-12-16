import { supabase } from "./supabase";

export interface UploadedMaterial {
  id: string;
  title: string;
  original_filename: string | null;
  mime_type: string | null;
  file_size_bytes: number | null;
  created_at: string;
  source_kind?: "upload" | "created_in_app" | "external_link";
}

interface StorageActionError { error?: string }
interface UploadTicket {
  materialId: string;
  objectKey: string;
  uploadUrl: string;
  requiredHeaders: Record<string, string>;
}
interface DownloadTicket { downloadUrl: string; filename: string }

async function invokeStorage<T>(body: Record<string, unknown>): Promise<T> {
  const { data, error } = await supabase.functions.invoke("lecturenex-storage", { body });
  if (error) {
    const context = (error as { context?: { json?: () => Promise<StorageActionError> } }).context;
    const detail = await context?.json?.().catch(() => undefined);
    throw new Error(detail?.error || error.message || "The private file service is unavailable.");
  }
  if (data?.error) throw new Error(String(data.error));
  return data as T;
}

export async function listUploadedMaterials(): Promise<UploadedMaterial[]> {
  const { data, error } = await supabase.from("materials")
    .select("id,title,original_filename,mime_type,file_size_bytes,created_at,source_kind")
    .not("storage_object_path", "is", null)
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message || "Your uploaded files could not be loaded.");
  return (data || []) as UploadedMaterial[];
}

export async function uploadSourceFile(file: File): Promise<UploadedMaterial> {
  return uploadPrivateFile(file, { sourceKind: "upload", title: file.name });
}

export async function uploadGeneratedExport(file: File, title: string, audience: "student" | "lecturer"): Promise<UploadedMaterial> {
  const extension = file.name.split(".").pop()?.toLowerCase() || "";
  const materialType = extension === "pptx" || extension === "ppt" ? "presentation" : "other";
  return uploadPrivateFile(file, { sourceKind: "created_in_app", title, audience, materialType });
}

async function uploadPrivateFile(file: File, options: { sourceKind: "upload" | "created_in_app"; title: string; audience?: "student" | "lecturer"; materialType?: string }): Promise<UploadedMaterial> {
  const extension = file.name.split(".").pop()?.toLowerCase() || "";
  const extensionTypes: Record<string, string> = {
    pdf: "application/pdf",
    doc: "application/msword",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ppt: "application/vnd.ms-powerpoint",
    pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    xls: "application/vnd.ms-excel",
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    txt: "text/plain",
    csv: "text/csv",
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
  };
  const mimeType = file.type || extensionTypes[extension] || "application/octet-stream";
  const ticket = await invokeStorage<UploadTicket>({
    action: "create-upload",
    filename: file.name,
    mimeType,
    size: file.size,
  });
  const response = await fetch(ticket.uploadUrl, {
    method: "PUT",
    headers: ticket.requiredHeaders,
    body: file,
  });
  if (!response.ok) throw new Error("The file could not be transferred to secure storage. Please try again.");
  const result = await invokeStorage<{ material: UploadedMaterial }>({
    action: "confirm-upload",
    materialId: ticket.materialId,
    objectKey: ticket.objectKey,
    filename: file.name,
    mimeType,
    size: file.size,
    title: options.title,
    sourceKind: options.sourceKind,
    audience: options.audience,
    materialType: options.materialType,
  });
  return result.material;
}

export async function getUploadedMaterialDownload(materialId: string): Promise<DownloadTicket> {
  return invokeStorage<DownloadTicket>({ action: "create-download", materialId });
}

export async function deleteUploadedMaterial(materialId: string): Promise<void> {
  await invokeStorage<{ ok: boolean }>({ action: "delete-material", materialId });
}

export async function checkCloudflareR2Connection(): Promise<{ ok: boolean; provider: string; privateBucket: boolean }> {
  return invokeStorage<{ ok: boolean; provider: string; privateBucket: boolean }>({ action: "health" });
}
