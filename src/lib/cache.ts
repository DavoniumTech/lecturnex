export type WorkspaceSnapshotName = "profile" | "courses" | "documents";

interface WorkspaceSnapshot<T = unknown> {
  key: string;
  userId: string;
  name: WorkspaceSnapshotName;
  savedAt: string;
  value: T;
}

const DATABASE_NAME = "lecturnex-device-cache";
const DATABASE_VERSION = 1;
const STORE_NAME = "snapshots";

let databasePromise: Promise<IDBDatabase> | null = null;

function openDatabase(): Promise<IDBDatabase> {
  if (databasePromise) return databasePromise;
  if (typeof indexedDB === "undefined") {
    return Promise.reject(new Error("Device storage is not available."));
  }

  const pending: Promise<IDBDatabase> = new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);

    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        database.createObjectStore(STORE_NAME, { keyPath: "key" });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Could not open device storage."));
    request.onblocked = () => reject(new Error("Device storage upgrade is blocked by another tab."));
  }).catch((error) => {
    databasePromise = null;
    throw error;
  });

  databasePromise = pending;
  return pending;
}

function snapshotKey(userId: string, name: WorkspaceSnapshotName): string {
  return `${userId}:${name}`;
}

function fallbackKey(userId: string, name: WorkspaceSnapshotName): string {
  return `lecturnex-device-cache-v1:${userId}:${name}`;
}

/**
 * Store a last-synced, account-scoped snapshot for read-only offline access.
 * IndexedDB is used because full document collections can exceed localStorage limits.
 */
export async function saveWorkspaceSnapshot<T>(
  userId: string,
  name: WorkspaceSnapshotName,
  value: T,
): Promise<void> {
  if (!userId) return;

  const record: WorkspaceSnapshot<T> = {
    key: snapshotKey(userId, name),
    userId,
    name,
    savedAt: new Date().toISOString(),
    value,
  };

  try {
    const database = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, "readwrite");
      transaction.objectStore(STORE_NAME).put(record);
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error || new Error("Could not save device data."));
      transaction.onabort = () => reject(transaction.error || new Error("Device data save was cancelled."));
    });
  } catch (error) {
    // Small snapshots may still be recoverable when IndexedDB is unavailable.
    try {
      localStorage.setItem(fallbackKey(userId, name), JSON.stringify(record));
    } catch {
      throw error;
    }
  }
}

export async function readWorkspaceSnapshot<T>(
  userId: string,
  name: WorkspaceSnapshotName,
): Promise<T | null> {
  if (!userId) return null;

  try {
    const database = await openDatabase();
    const record = await new Promise<WorkspaceSnapshot<T> | undefined>((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, "readonly");
      const request = transaction.objectStore(STORE_NAME).get(snapshotKey(userId, name));
      request.onsuccess = () => resolve(request.result as WorkspaceSnapshot<T> | undefined);
      request.onerror = () => reject(request.error || new Error("Could not read device data."));
    });
    if (record && record.userId === userId && record.name === name) return record.value;
  } catch {
    // Fall through to the localStorage compatibility copy.
  }

  try {
    const raw = localStorage.getItem(fallbackKey(userId, name));
    if (!raw) return null;
    const record = JSON.parse(raw) as WorkspaceSnapshot<T>;
    return record?.userId === userId && record?.name === name ? record.value : null;
  } catch {
    return null;
  }
}

export async function clearWorkspaceSnapshots(userId: string): Promise<void> {
  if (!userId) return;

  try {
    const database = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, "readwrite");
      const store = transaction.objectStore(STORE_NAME);
      for (const name of ["profile", "courses", "documents"] as const) {
        store.delete(snapshotKey(userId, name));
      }
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error || new Error("Could not clear device data."));
      transaction.onabort = () => reject(transaction.error || new Error("Device data cleanup was cancelled."));
    });
  } catch {
    // The localStorage copies below are still removed when IndexedDB is unavailable.
  }

  for (const name of ["profile", "courses", "documents"] as const) {
    try {
      localStorage.removeItem(fallbackKey(userId, name));
    } catch {
      // Ignore storage cleanup errors.
    }
  }
}
