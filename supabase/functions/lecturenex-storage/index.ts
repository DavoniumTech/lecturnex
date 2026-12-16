import { createClient } from "npm:@supabase/supabase-js@2.119.2";
import {
  S3Client, PutObjectCommand, GetObjectCommand, HeadObjectCommand,
  HeadBucketCommand, DeleteObjectCommand,
} from "npm:@aws-sdk/client-s3@3.883.0";
import { getSignedUrl } from "npm:@aws-sdk/s3-request-presigner@3.883.0";

const MAX_FILE_BYTES = 25 * 1024 * 1024;
const UPLOAD_URL_TTL_SECONDS = 300;
const DOWNLOAD_URL_TTL_SECONDS = 180;
const ALLOWED_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "text/plain", "text/csv", "image/png", "image/jpeg",
]);
const DEFAULT_ORIGINS = [
  "https://lecturenex.davoniumtech.com",
  "https://www.lecturenex.davoniumtech.com",
  "http://localhost:5173",
  "http://127.0.0.1:5173",
];

function allowedOrigins(): string[] {
  const configured = Deno.env.get("LECTURENEX_ALLOWED_ORIGINS");
  return configured ? configured.split(",").map((v) => v.trim()).filter(Boolean) : DEFAULT_ORIGINS;
}
function corsHeaders(origin: string | null): HeadersInit {
  const allow = origin && allowedOrigins().includes(origin) ? origin : "https://lecturenex.davoniumtech.com";
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
}
function json(data: unknown, status: number, origin: string | null): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders(origin), "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}
function requiredEnv(name: string, fallback?: string): string {
  const value = Deno.env.get(name) || (fallback ? Deno.env.get(fallback) : "") || "";
  if (!value.trim()) throw new Error("Storage is not configured. Missing " + name + ".");
  return value.trim();
}
function storageConfig() {
  const accountId = requiredEnv("R2_ACCOUNT_ID");
  const endpoint = Deno.env.get("R2_ENDPOINT") || ("https://" + accountId + ".r2.cloudflarestorage.com");
  const bucket = requiredEnv("R2_BUCKET_NAME", "R2_BUCKET");
  const accessKeyId = requiredEnv("R2_ACCESS_KEY_ID");
  const secretAccessKey = requiredEnv("R2_SECRET_ACCESS_KEY");
  if (!endpoint.startsWith("https://") || !endpoint.includes(".r2.cloudflarestorage.com")) {
    throw new Error("R2_ENDPOINT must be your HTTPS Cloudflare R2 S3 endpoint.");
  }
  return { bucket, client: new S3Client({ region: "auto", endpoint, credentials: { accessKeyId, secretAccessKey } }) };
}
function safeFilename(value: unknown): string {
  const raw = typeof value === "string" ? value.normalize("NFKC").trim() : "";
  const cleaned = raw.replace(/[\\/]/g, "_").replace(/[^\p{L}\p{N}._ -]/gu, "_").replace(/\s+/g, " ").slice(0, 150);
  return cleaned && cleaned !== "." && cleaned !== ".." ? cleaned : "uploaded-file";
}
function isUuid(value: unknown): value is string {
  return typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}
function publishableKey(): string {
  const legacy = Deno.env.get("SUPABASE_ANON_KEY");
  if (legacy) return legacy;
  try {
    const keys = JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS") || "{}");
    return keys.default || Object.values(keys)[0] || "";
  } catch { return ""; }
}
async function authenticate(request: Request) {
  const authorization = request.headers.get("Authorization");
  if (!authorization?.startsWith("Bearer ")) throw new Error("Please sign in again to manage your files.");
  const url = requiredEnv("SUPABASE_URL");
  const key = publishableKey();
  if (!key) throw new Error("The secure database connection is not configured.");
  const supabase = createClient(url, key, {
    global: { headers: { Authorization: authorization } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) throw new Error("Your session is invalid or has expired. Please sign in again.");
  return { supabase, user: data.user };
}
function objectKeyFor(userId: string, materialId: string, filename: string): string {
  return userId + "/materials/" + materialId + "/" + filename;
}

async function handleAction(request: Request): Promise<Response> {
  const origin = request.headers.get("Origin");
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders(origin) });
  if (request.method !== "POST") return json({ error: "Method not allowed." }, 405, origin);
  try {
    const { supabase, user } = await authenticate(request);
    const body = await request.json().catch(() => ({}));
    const action = typeof body.action === "string" ? body.action : "";
    const { bucket, client } = storageConfig();

    if (action === "health") {
      await client.send(new HeadBucketCommand({ Bucket: bucket }));
      return json({ ok: true, provider: "cloudflare-r2", privateBucket: true }, 200, origin);
    }

    if (action === "create-upload") {
      const filename = safeFilename(body.filename);
      const contentType = typeof body.mimeType === "string" ? body.mimeType.toLowerCase() : "";
      const size = Number(body.size);
      if (!ALLOWED_TYPES.has(contentType)) return json({ error: "This file type is not supported. Upload a PDF, Office document, text file or image." }, 415, origin);
      if (!Number.isSafeInteger(size) || size < 1 || size > MAX_FILE_BYTES) return json({ error: "Files must be smaller than 25 MB." }, 413, origin);
      const materialId = crypto.randomUUID();
      const objectKey = objectKeyFor(user.id, materialId, filename);
      const command = new PutObjectCommand({
        Bucket: bucket, Key: objectKey, ContentType: contentType,
      });
      const uploadUrl = await getSignedUrl(client, command, { expiresIn: UPLOAD_URL_TTL_SECONDS });
      return json({
        materialId, objectKey, bucket, uploadUrl,
        expiresIn: UPLOAD_URL_TTL_SECONDS, maxBytes: MAX_FILE_BYTES,
        requiredHeaders: { "Content-Type": contentType },
      }, 200, origin);
    }

    if (action === "confirm-upload") {
      const materialId = body.materialId;
      const objectKey = body.objectKey;
      const filename = safeFilename(body.filename);
      const contentType = typeof body.mimeType === "string" ? body.mimeType.toLowerCase() : "";
      if (!isUuid(materialId) || typeof objectKey !== "string" || !objectKey.startsWith(user.id + "/materials/" + materialId + "/")) {
        return json({ error: "The uploaded file reference is invalid." }, 400, origin);
      }
      if (!ALLOWED_TYPES.has(contentType)) return json({ error: "This file type is not supported." }, 415, origin);
      const head = await client.send(new HeadObjectCommand({ Bucket: bucket, Key: objectKey }));
      const actualSize = Number(head.ContentLength || 0);
      if (!actualSize || actualSize > MAX_FILE_BYTES || actualSize !== Number(body.size)) {
        await client.send(new DeleteObjectCommand({ Bucket: bucket, Key: objectKey }));
        return json({ error: "The uploaded file size could not be verified. Please upload it again." }, 400, origin);
      }
      if (head.ContentType && head.ContentType.toLowerCase() !== contentType) {
        await client.send(new DeleteObjectCommand({ Bucket: bucket, Key: objectKey }));
        return json({ error: "The uploaded file type did not match the selected file." }, 400, origin);
      }
      const title = (typeof body.title === "string" && body.title.trim() ? body.title.trim() : filename).slice(0, 180);
      const sourceKind = body.sourceKind === "created_in_app" ? "created_in_app" : "upload";
      const allowedMaterialTypes = new Set(["course_outline", "lecture_note", "reading_material", "presentation", "research_article", "research_document", "other"]);
      const materialType = allowedMaterialTypes.has(body.materialType) ? body.materialType : (contentType.includes("presentation") ? "presentation" : "other");
      const insert = {
        id: materialId, owner_user_id: user.id,
        course_id: isUuid(body.courseId) ? body.courseId : null,
        research_project_id: isUuid(body.researchProjectId) ? body.researchProjectId : null,
        title, description: typeof body.description === "string" ? body.description.trim().slice(0, 1000) : null,
        material_type: materialType, source_kind: sourceKind, original_filename: filename,
        mime_type: contentType, file_size_bytes: actualSize, storage_bucket: bucket,
        storage_object_path: objectKey, processing_status: "not_started",
        material_metadata: { storage_provider: "cloudflare_r2", verified: true, ...(sourceKind === "created_in_app" && (body.audience === "student" || body.audience === "lecturer") ? { audience: body.audience } : {}) },
      };
      const { data, error } = await supabase.from("materials").insert(insert).select("*").single();
      if (error) {
        await client.send(new DeleteObjectCommand({ Bucket: bucket, Key: objectKey }));
        throw new Error("The file uploaded, but its library record could not be saved. Please retry.");
      }
      return json({ material: data }, 201, origin);
    }

    if (action === "create-download") {
      if (!isUuid(body.materialId)) return json({ error: "Choose a valid library file." }, 400, origin);
      const { data: material, error } = await supabase.from("materials")
        .select("id,owner_user_id,storage_bucket,storage_object_path,original_filename,mime_type")
        .eq("id", body.materialId).maybeSingle();
      if (error || !material || material.owner_user_id !== user.id || material.storage_bucket !== bucket ||
          !material.storage_object_path?.startsWith(user.id + "/materials/" + material.id + "/")) {
        return json({ error: "That file could not be found in your library." }, 404, origin);
      }
      const filename = safeFilename(material.original_filename || "download");
      const command = new GetObjectCommand({
        Bucket: bucket, Key: material.storage_object_path,
        ResponseContentDisposition: 'attachment; filename="' + filename.replace(/"/g, "") + '"',
        ResponseContentType: material.mime_type || "application/octet-stream",
      });
      const downloadUrl = await getSignedUrl(client, command, { expiresIn: DOWNLOAD_URL_TTL_SECONDS });
      return json({ downloadUrl, filename, expiresIn: DOWNLOAD_URL_TTL_SECONDS }, 200, origin);
    }

    if (action === "delete-material") {
      if (!isUuid(body.materialId)) return json({ error: "Choose a valid library file." }, 400, origin);
      const { data: material, error } = await supabase.from("materials")
        .select("id,owner_user_id,storage_bucket,storage_object_path")
        .eq("id", body.materialId).maybeSingle();
      if (error || !material || material.owner_user_id !== user.id || material.storage_bucket !== bucket ||
          !material.storage_object_path?.startsWith(user.id + "/materials/" + material.id + "/")) {
        return json({ error: "That file could not be found in your library." }, 404, origin);
      }
      await client.send(new DeleteObjectCommand({ Bucket: bucket, Key: material.storage_object_path }));
      const { error: deleteError } = await supabase.from("materials").delete().eq("id", material.id);
      if (deleteError) throw new Error("The file was removed from storage, but its library record could not be cleared. Please contact support.");
      return json({ ok: true }, 200, origin);
    }
    return json({ error: "Unknown storage action." }, 400, origin);
  } catch (error) {
    const message = error instanceof Error ? error.message : "The file service could not complete the request.";
    const status = /sign in|session|authorization/i.test(message) ? 401 : /not configured|missing R2/i.test(message) ? 503 : 500;
    console.error("lecturenex-storage:", message);
    return json({ error: message }, status, request.headers.get("Origin"));
  }
}
Deno.serve(handleAction);
