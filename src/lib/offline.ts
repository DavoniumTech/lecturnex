export interface OfflineDraft {
  id: string;
  title: string;
  kind: "note" | "task";
  content: string;
  savedAt: string;
}

const STORAGE_KEY = "lecturnex-offline-drafts-v1";
const MAX_DRAFTS = 50;
const MAX_CONTENT_LENGTH = 12000;

export function getOfflineDrafts(): OfflineDraft[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is OfflineDraft =>
      !!item &&
      typeof item.id === "string" &&
      typeof item.title === "string" &&
      typeof item.content === "string" &&
      typeof item.savedAt === "string" &&
      (item.kind === "note" || item.kind === "task")
    );
  } catch {
    return [];
  }
}

export function saveOfflineDraft(input: {
  title: string;
  content: string;
  kind: "note" | "task";
  id?: string;
}): OfflineDraft {
  const drafts = getOfflineDrafts();
  const draft: OfflineDraft = {
    id: input.id || crypto.randomUUID(),
    title: input.title.trim().slice(0, 160) || "Untitled note",
    content: input.content.slice(0, MAX_CONTENT_LENGTH),
    kind: input.kind,
    savedAt: new Date().toISOString(),
  };
  const next = [draft, ...drafts.filter((item) => item.id !== draft.id)]
    .slice(0, MAX_DRAFTS);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return draft;
}

export function deleteOfflineDraft(id: string): void {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(getOfflineDrafts().filter((item) => item.id !== id)),
  );
}

export function clearOfflineDrafts(): void {
  localStorage.removeItem(STORAGE_KEY);
}
