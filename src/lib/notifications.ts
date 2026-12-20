import { initializeApp } from "firebase/app";
import {
  getMessaging, getToken, unregister, isSupported, onMessage,
  type MessagePayload, type Messaging,
} from "firebase/messaging";
import { supabase } from "./supabase";

const firebaseApp = initializeApp({
  apiKey: "AIzaSyBIgyw6natSbuhUtDkSYITNYUuRq90mpbc",
  authDomain: "lecturenex.firebaseapp.com",
  projectId: "lecturenex",
  storageBucket: "lecturenex.firebasestorage.app",
  messagingSenderId: "36204092916",
  appId: "1:36204092916:web:fa2cdd3643993515082da1",
  measurementId: "G-ENELXB0E5F",
});

const VAPID_PUBLIC_KEY = "BAqzLI8f-hx2cgdaQshaeB_NhuahFYPEfexl0cvFb5knIUVQwOz13zwBq9wdy2UirrHw3Fu-K4J0l6RCxY-vDSo";

const BROWSER_DEVICE_ID_KEY = "lecturenex:push-device-id-v1";
function getBrowserDeviceId(): string {
  let deviceId = localStorage.getItem(BROWSER_DEVICE_ID_KEY) || "";
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(deviceId)) {
    deviceId = crypto.randomUUID();
    localStorage.setItem(BROWSER_DEVICE_ID_KEY, deviceId);
  }
  return deviceId;
}


export type NotificationPreferences = {
  in_app_enabled: boolean;
  push_enabled: boolean;
  billing_enabled: boolean;
  academic_enabled: boolean;
  product_updates_enabled: boolean;
  weekly_digest_enabled: boolean;
  security_enabled: boolean;
  engagement_enabled: boolean;
};

export type LecturerNotification = {
  id: string;
  category: string;
  title: string;
  body: string;
  action_url: string | null;
  read_at: string | null;
  created_at: string;
};

export const DEFAULT_NOTIFICATION_PREFERENCES: NotificationPreferences = {
  in_app_enabled: true,
  push_enabled: true,
  billing_enabled: true,
  academic_enabled: true,
  product_updates_enabled: true,
  weekly_digest_enabled: true,
  security_enabled: true,
  engagement_enabled: true,
};

let messagingInstance: Messaging | null = null;
let foregroundListenerStarted = false;

async function getSupportedMessaging(): Promise<Messaging> {
  if (typeof window === "undefined" || !("Notification" in window) || !("serviceWorker" in navigator)) {
    throw new Error("This browser does not support web push notifications.");
  }
  if (!await isSupported()) throw new Error("Push notifications are not supported by this browser.");
  if (!messagingInstance) messagingInstance = getMessaging(firebaseApp);
  return messagingInstance;
}

async function registerFidAndSave(userId: string, messaging: Messaging, registration: ServiceWorkerRegistration): Promise<string> {
  const token = await getToken(messaging, {
    vapidKey: VAPID_PUBLIC_KEY,
    serviceWorkerRegistration: registration,
  });
  if (!token) throw new Error("Firebase did not return a push registration token. Please try again.");
  const { error } = await supabase.from("push_devices").upsert({
    owner_user_id: userId,
    fcm_token: token,
    fcm_fid: null,
    client_device_id: getBrowserDeviceId(),
    platform: "web",
    device_label: navigator.userAgent.slice(0, 180),
    enabled: true,
    last_seen_at: new Date().toISOString(),
  }, { onConflict: "fcm_token" });
  if (error) throw new Error(error.message);
  return token;
}

export async function enablePushNotifications(userId: string): Promise<void> {
  if (typeof Notification === "undefined" || !("serviceWorker" in navigator)) {
    throw new Error("This browser does not support outside-app notifications.");
  }
  const permission = Notification.permission === "granted"
    ? "granted"
    : await Notification.requestPermission();
  if (permission !== "granted") throw new Error("Notification permission was not granted. You can enable it in your browser settings.");

  const messaging = await getSupportedMessaging();
  const registration = await navigator.serviceWorker.ready;
  await registerFidAndSave(userId, messaging, registration);

  const { error } = await supabase.from("notification_preferences").upsert({
    owner_user_id: userId,
    push_enabled: true,
  }, { onConflict: "owner_user_id" });
  if (error) throw new Error(error.message);
  startForegroundNotifications(messaging);
}

export async function releaseCurrentPushRegistration(previousUserId: string): Promise<void> {
  if (!previousUserId || typeof window === "undefined" || !("serviceWorker" in navigator)) return;
  let messaging: Messaging | null = null;
  try {
    const clientDeviceId = localStorage.getItem(BROWSER_DEVICE_ID_KEY);
    const hasPushPermission = typeof Notification !== "undefined" && Notification.permission === "granted";
    // Avoid waiting for a service worker during ordinary sign-out when this
    // browser has never registered for push notifications.
    if (!clientDeviceId && !hasPushPermission) return;
    if (!await isSupported()) return;
    messaging = getMessaging(firebaseApp);
    const registration = await navigator.serviceWorker.ready;
    let token = "";
    if (hasPushPermission) {
      token = await getToken(messaging, {
        vapidKey: VAPID_PUBLIC_KEY,
        serviceWorkerRegistration: registration,
      });
    }
    if (token || clientDeviceId) {
      const { data, error } = await supabase.functions.invoke("lecturenex-push", {
        body: { action: "release_device", previousUserId, clientDeviceId, fcmToken: token || null },
      });
      if (error || data?.error) {
        throw new Error(error?.message || String(data?.error || "device_release_failed"));
      }
    }
  } catch (error) {
    console.warn("Previous account's push token could not be detached server-side:", error);
  } finally {
    // Revoke the browser's local FCM registration even if the network is down.
    // The server-side device rows are removed when connectivity is available.
    if (messaging) {
      try { await unregister(messaging); }
      catch (error) { console.warn("The local push registration could not be unregistered:", error); }
    }
  }
}

export async function disablePushNotifications(userId: string): Promise<void> {
  // Disable every device for this account without trying to create a new registration.
  // This also works for new users who untick the default-on preference before granting browser permission.
  const { error: deviceError } = await supabase.from("push_devices")
    .update({ enabled: false, last_seen_at: new Date().toISOString() })
    .eq("owner_user_id", userId)
    .eq("enabled", true);
  if (deviceError) throw new Error(deviceError.message);

  const { error: preferenceError } = await supabase.from("notification_preferences")
    .upsert({ owner_user_id: userId, push_enabled: false }, { onConflict: "owner_user_id" });
  if (preferenceError) throw new Error(preferenceError.message);

  try {
    if (await isSupported()) await unregister(getMessaging(firebaseApp));
  } catch (error) {
    console.warn("The browser registration could not be removed locally; server-side delivery is disabled:", error);
  }
}

export async function loadNotificationPreferences(userId: string): Promise<NotificationPreferences> {
  const { data, error } = await supabase.from("notification_preferences")
    .select("in_app_enabled,push_enabled,billing_enabled,academic_enabled,product_updates_enabled,weekly_digest_enabled,security_enabled,engagement_enabled")
    .eq("owner_user_id", userId)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return { ...DEFAULT_NOTIFICATION_PREFERENCES, ...(data || {}) };
}

export async function saveNotificationPreferences(userId: string, preferences: NotificationPreferences): Promise<void> {
  const { error } = await supabase.from("notification_preferences").upsert({
    owner_user_id: userId,
    ...preferences,
    updated_at: new Date().toISOString(),
  }, { onConflict: "owner_user_id" });
  if (error) throw new Error(error.message);
}

export async function listNotifications(limit = 40): Promise<LecturerNotification[]> {
  const { data, error } = await supabase.from("notifications")
    .select("id,category,title,body,action_url,read_at,created_at")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw new Error(error.message);
  return (data || []) as LecturerNotification[];
}

export async function unreadNotificationCount(): Promise<number> {
  const { count, error } = await supabase.from("notifications")
    .select("id", { count: "exact", head: true })
    .is("read_at", null);
  if (error) throw new Error(error.message);
  return count || 0;
}

export async function markNotificationRead(id: string): Promise<void> {
  const { error } = await supabase.from("notifications")
    .update({ read_at: new Date().toISOString() })
    .eq("id", id)
    .is("read_at", null);
  if (error) throw new Error(error.message);
}

export async function markAllNotificationsRead(): Promise<void> {
  const { error } = await supabase.from("notifications")
    .update({ read_at: new Date().toISOString() })
    .is("read_at", null);
  if (error) throw new Error(error.message);
}

export async function deleteNotification(id: string): Promise<void> {
  const { error } = await supabase.from("notifications").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

export async function deleteAllReadNotifications(): Promise<void> {
  const { error } = await supabase.from("notifications").delete().not("read_at", "is", null);
  if (error) throw new Error(error.message);
}

export async function sendTestNotification(): Promise<{ sent: number; failed: number; inAppCreated: boolean }> {
  const { data, error } = await supabase.functions.invoke("lecturenex-push", {
    body: { action: "test" },
  });
  if (error) throw new Error(error.message);
  if (data?.error) throw new Error(String(data.error));
  return {
    sent: Number(data?.sent || 0),
    failed: Number(data?.failed || 0),
    inAppCreated: Boolean(data?.inAppCreated),
  };
}

function startForegroundNotifications(messaging: Messaging): void {
  if (foregroundListenerStarted) return;
  foregroundListenerStarted = true;
  onMessage(messaging, (payload: MessagePayload) => {
    const title = payload.notification?.title || "LECTURENEX";
    const body = payload.notification?.body || "You have a new notification.";
    const url = "https://lecturenex.davoniumtech.com/#notifications";
    if (Notification.permission === "granted") {
      void navigator.serviceWorker.ready.then((registration) => registration.showNotification(title, {
        body,
        icon: new URL("./icons/lecturenex-icon-192.png", window.location.origin).href,
        tag: payload.messageId || "lecturenex-update",
        data: { url, lecturenexForeground: true },
      })).catch((error) => console.warn("Foreground system notification could not be displayed:", error));
    }
    window.dispatchEvent(new CustomEvent("lecturenex:notification", { detail: payload }));
  });
}

export async function initialiseNotificationForegroundListener(): Promise<void> {
  if (foregroundListenerStarted) return;
  try {
    const messaging = await getSupportedMessaging();
    startForegroundNotifications(messaging);
  } catch (error) {
    console.info("LECTURENEX push is not available in this browser yet:", error);
  }
}
