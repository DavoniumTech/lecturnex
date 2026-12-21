export interface OfflineTaskPayload {
  taskType: string;
  preferredLanguage?: string;
  courseId: string | null;
  academicLevel: string;
  depth: string;
  targetAudience: string;
  questionCount: number;
  totalMarks?: number;
  questionTypes: string[];
  difficulty: string;
  durationMinutes: number;
  extraContext: string;
  sourceDocumentIds: string[];
  learningOutcomes?: string[];
  bloomFocus?: string;
  slideCount?: number;
  presentationStyle?: string;
}
export interface OfflineDraft {
  id: string;
  title: string;
  kind: "note" | "task";
  content: string;
  savedAt: string;
  taskPayload?: OfflineTaskPayload;
}

const STORAGE_KEY = "lecturnex-offline-drafts-v1";
const DATABASE_NAME = "lecturnex-offline-drafts";
const DATABASE_VERSION = 1;
const STORE_NAME = "drafts";
const MAX_DRAFTS = 100;
const MAX_CONTENT_LENGTH = 12000;
const INDEXED_DB_OPERATION_TIMEOUT_MS = 2500;
let cachedDrafts: OfflineDraft[] | null = null;
let databasePromise: Promise<IDBDatabase> | null = null;

function validTaskPayload(value: unknown): value is OfflineTaskPayload {
  if (!value || typeof value !== "object") return false;
  const p = value as Record<string, unknown>;
  return typeof p.taskType === "string" &&
    (p.preferredLanguage === undefined || typeof p.preferredLanguage === "string") &&
    (p.courseId === null || typeof p.courseId === "string") &&
    typeof p.academicLevel === "string" &&
    typeof p.depth === "string" &&
    typeof p.targetAudience === "string" &&
    typeof p.questionCount === "number" &&
    (p.totalMarks === undefined || (typeof p.totalMarks === "number" && p.totalMarks >= 1 && p.totalMarks <= 500)) &&
    Array.isArray(p.questionTypes) && p.questionTypes.every((v) => typeof v === "string") &&
    typeof p.difficulty === "string" &&
    typeof p.durationMinutes === "number" &&
    typeof p.extraContext === "string" &&
    Array.isArray(p.sourceDocumentIds) && p.sourceDocumentIds.every((v) => typeof v === "string");
}

function normalizeDraft(value: unknown): OfflineDraft | null {
  if (!value || typeof value !== "object") return null;
  const item = value as Record<string, unknown>;
  if (typeof item.id !== "string" || typeof item.title !== "string" ||
      typeof item.content !== "string" || typeof item.savedAt !== "string" ||
      (item.kind !== "note" && item.kind !== "task")) return null;
  return {
    id: item.id,
    title: item.title.slice(0, 160),
    content: item.content.slice(0, MAX_CONTENT_LENGTH),
    savedAt: item.savedAt,
    kind: item.kind,
    ...(validTaskPayload(item.taskPayload) ? { taskPayload: item.taskPayload } : {}),
  };
}

function readLegacyDrafts(): OfflineDraft[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(value)
      ? value.map(normalizeDraft).filter((item): item is OfflineDraft => item !== null).slice(0, MAX_DRAFTS)
      : [];
  } catch {
    return [];
  }
}

function writeLegacyDrafts(drafts: OfflineDraft[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts));
    return true;
  } catch {
    return false;
  }
}

function openDatabase(): Promise<IDBDatabase> {
  if (databasePromise) return databasePromise;
  if (typeof indexedDB === "undefined") return Promise.reject(new Error("IndexedDB is not available."));
  databasePromise = new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);
    let timedOut = false;
    const timeout = window.setTimeout(() => {
      timedOut = true;
      databasePromise = null;
      reject(new Error("Offline storage is taking too long. The device-only backup will be used where available."));
    }, INDEXED_DB_OPERATION_TIMEOUT_MS);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(STORE_NAME)) {
        request.result.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    request.onsuccess = () => {
      window.clearTimeout(timeout);
      if (timedOut) { request.result.close(); return; }
      resolve(request.result);
    };
    request.onerror = () => { window.clearTimeout(timeout); reject(request.error || new Error("Could not open offline storage.")); };
    request.onblocked = () => { window.clearTimeout(timeout); reject(new Error("Offline storage is busy in another tab.")); };
  }).catch((error) => {
    databasePromise = null;
    throw error;
  });
  return databasePromise;
}

async function readIndexedDrafts(): Promise<OfflineDraft[]> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const request = tx.objectStore(STORE_NAME).getAll();
    let rows: unknown[] = [];
    let settled = false;
    const finish = (error?: Error) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeout);
      if (error) reject(error);
      else resolve(rows.map(normalizeDraft).filter((item): item is OfflineDraft => item !== null));
    };
    const timeout = window.setTimeout(() => {
      try { tx.abort(); } catch { /* transaction may already be complete */ }
      finish(new Error("Offline storage read timed out."));
    }, INDEXED_DB_OPERATION_TIMEOUT_MS);
    request.onsuccess = () => { rows = Array.isArray(request.result) ? request.result : []; };
    request.onerror = () => finish(request.error || new Error("Could not read offline drafts."));
    tx.oncomplete = () => finish();
    tx.onerror = () => finish(tx.error || new Error("Could not read offline drafts."));
    tx.onabort = () => finish(tx.error || new Error("Offline storage read was cancelled."));
  });
}

async function writeIndexedDrafts(drafts: OfflineDraft[]): Promise<void> {
  const db = await openDatabase();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    let settled = false;
    const finish = (error?: Error) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeout);
      if (error) reject(error);
      else resolve();
    };
    const timeout = window.setTimeout(() => {
      try { tx.abort(); } catch { /* transaction may already be complete */ }
      finish(new Error("Offline storage write timed out."));
    }, INDEXED_DB_OPERATION_TIMEOUT_MS);
    store.clear();
    for (const draft of drafts) store.put(draft);
    tx.oncomplete = () => finish();
    tx.onerror = () => finish(tx.error || new Error("Could not save offline drafts."));
    tx.onabort = () => finish(tx.error || new Error("Offline draft save was cancelled."));
  });
}

function mergeDrafts(a: OfflineDraft[], b: OfflineDraft[]): OfflineDraft[] {
  const map = new Map<string, OfflineDraft>();
  for (const draft of [...a, ...b]) {
    const old = map.get(draft.id);
    if (!old || Date.parse(draft.savedAt) >= Date.parse(old.savedAt)) map.set(draft.id, draft);
  }
  return [...map.values()].sort((x, y) => Date.parse(y.savedAt) - Date.parse(x.savedAt)).slice(0, MAX_DRAFTS);
}

let hydrationPromise: Promise<OfflineDraft[]> | null = null;

/**
 * Reconcile the compatibility copy with IndexedDB exactly once at a time.
 * Concurrent page navigation and save operations must not overwrite a newer
 * draft with an older snapshot read during startup.
 */
export async function hydrateOfflineDrafts(): Promise<OfflineDraft[]> {
  if (hydrationPromise) return hydrationPromise;
  hydrationPromise = (async () => {
    const legacy = readLegacyDrafts();
    let indexed: OfflineDraft[] = [];
    try { indexed = await readIndexedDrafts(); } catch { /* localStorage fallback */ }
    // Preserve any draft saved while this asynchronous hydration was in flight.
    cachedDrafts = mergeDrafts(mergeDrafts(legacy, indexed), cachedDrafts ?? []);
    writeLegacyDrafts(cachedDrafts);
    try { await writeIndexedDrafts(cachedDrafts); } catch { /* legacy copy remains */ }
    return getOfflineDrafts();
  })();
  try {
    return await hydrationPromise;
  } finally {
    hydrationPromise = null;
  }
}

export function getOfflineDrafts(): OfflineDraft[] {
  if (!cachedDrafts) cachedDrafts = readLegacyDrafts();
  return cachedDrafts.map((draft) => ({
    ...draft,
    ...(draft.taskPayload ? {
      taskPayload: {
        ...draft.taskPayload,
        totalMarks: Math.max(1, Math.min(500, Number(draft.taskPayload.totalMarks) || 100)),
        questionTypes: [...draft.taskPayload.questionTypes],
        sourceDocumentIds: [...draft.taskPayload.sourceDocumentIds],
        ...(draft.taskPayload.learningOutcomes ? { learningOutcomes: [...draft.taskPayload.learningOutcomes] } : {}),
      },
    } : {}),
  }));
}

export async function saveOfflineDraft(input: {
  title: string;
  content: string;
  kind: "note" | "task";
  id?: string;
  taskPayload?: OfflineTaskPayload;
}): Promise<OfflineDraft> {
  await hydrateOfflineDrafts();
  const previous = getOfflineDrafts();
  const draft: OfflineDraft = {
    id: input.id || crypto.randomUUID(),
    title: input.title.trim().slice(0, 160) || "Untitled note",
    content: input.content.slice(0, MAX_CONTENT_LENGTH),
    kind: input.kind,
    savedAt: new Date().toISOString(),
    ...(input.kind === "task" && input.taskPayload && validTaskPayload(input.taskPayload)
      ? { taskPayload: input.taskPayload } : {}),
  };
  const next = [draft, ...previous.filter((item) => item.id !== draft.id)].slice(0, MAX_DRAFTS);
  cachedDrafts = next;
  const localSaved = writeLegacyDrafts(next);
  let indexedSaved = false;
  try { await writeIndexedDrafts(next); indexedSaved = true; } catch { /* localStorage fallback */ }
  if (!localSaved && !indexedSaved) {
    cachedDrafts = previous;
    throw new Error("This browser could not save offline data. Check its storage settings.");
  }
  return draft;
}

export async function deleteOfflineDraft(id: string): Promise<void> {
  const previous = getOfflineDrafts();
  const next = previous.filter((item) => item.id !== id);
  cachedDrafts = next;
  const localSaved = writeLegacyDrafts(next);
  let indexedSaved = false;
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error || new Error("Could not delete offline draft."));
      tx.onabort = () => reject(tx.error || new Error("Offline draft deletion was cancelled."));
    });
    indexedSaved = true;
  } catch { /* localStorage fallback */ }
  if (!localSaved && !indexedSaved) {
    cachedDrafts = previous;
    throw new Error("This browser could not update offline storage.");
  }
}

export async function clearOfflineDrafts(): Promise<void> {
  cachedDrafts = [];
  let localSaved = false;
  try { localStorage.removeItem(STORAGE_KEY); localSaved = true; } catch { /* try IndexedDB */ }
  let indexedSaved = false;
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error || new Error("Could not clear offline drafts."));
      tx.onabort = () => reject(tx.error || new Error("Offline draft cleanup was cancelled."));
    });
    indexedSaved = true;
  } catch { /* localStorage fallback */ }
  if (!localSaved && !indexedSaved) throw new Error("This browser could not clear offline drafts.");
}

/**
 * Create a portable backup of local drafts. The returned object is intended
 * for an explicit user-initiated download and is never uploaded automatically.
 */
export async function createOfflineDraftBackup(): Promise<{
  product: "LECTURENEX";
  schemaVersion: 1;
  exportedAt: string;
  drafts: OfflineDraft[];
}> {
  await hydrateOfflineDrafts();
  return {
    product: "LECTURENEX",
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    drafts: getOfflineDrafts(),
  };
}

/**
 * Import a LECTURENEX offline-drafts JSON backup into this browser only.
 * No imported item is written to Supabase.
 */
export async function importOfflineDraftBackup(value: unknown): Promise<number> {
  if (!value || typeof value !== "object") throw new Error("This file is not a LECTURENEX offline backup.");
  const backup = value as Record<string, unknown>;
  if (backup.product !== "LECTURENEX" || backup.schemaVersion !== 1 || !Array.isArray(backup.drafts)) {
    throw new Error("This backup format is not supported.");
  }
  const incoming = backup.drafts
    .map(normalizeDraft)
    .filter((item): item is OfflineDraft => item !== null)
    .slice(0, MAX_DRAFTS);
  if (!incoming.length) throw new Error("This backup does not contain any valid offline drafts.");

  const previous = getOfflineDrafts();
  const next = mergeDrafts(previous, incoming);
  cachedDrafts = next;
  const localSaved = writeLegacyDrafts(next);
  let indexedSaved = false;
  try {
    await writeIndexedDrafts(next);
    indexedSaved = true;
  } catch {
    // Continue using the localStorage compatibility copy where possible.
  }
  if (!localSaved && !indexedSaved) {
    cachedDrafts = previous;
    throw new Error("This browser could not save the imported offline drafts.");
  }
  return incoming.length;
}
