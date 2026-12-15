import { initializeApp } from "firebase/app";
import { getMessaging, getToken, isSupported, onMessage, type MessagePayload } from "firebase/messaging";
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

export type NotificationPreferences = {
  in_app_enabled: boolean;
  push_enabled: boolean;
  billing_enabled: boolean;
  academic_enabled: boolean;
  product_updates_enabled: boolean;
  weekly_digest_enabled: boolean;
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
  push_enabled: false,
  billing_enabled: true,
  academic_enabled: true,
  product_updates_enabled: false,
  weekly_digest_enabled: false,
};

let messagingPromise: ReturnType<typeof getMessaging> | null = null;
let foregroundListenerStarted = false;

async function getSupportedMessaging() {
  if (typeof window === "undefined" || !("Notification" in window) || !("serviceWorker" in navigator)) {
    throw new Error("This browser does not support web push notifications.");
  }
  if (!await isSupported()) throw new Error("Push notifications are not supported by this browser.");
  if (!messagingPromise) messagingPromise = getMessaging(firebaseApp);
  return messagingPromise;
}

export async function enablePushNotifications(userId: string): Promise<void> {
  const permission = Notification.permission === "granted"
    ? "granted"
    : await Notification.requestPermission();
  if (permission !== "granted") throw new Error("Notification permission was not granted. You can enable it in your browser settings.");

  const messaging = await getSupportedMessaging();
  const registration = await navigator.serviceWorker.ready;
  const token = await getToken(messaging, {
    vapidKey: VAPID_PUBLIC_KEY,
    serviceWorkerRegistration: registration,
  });
  if (!token) throw new Error("Firebase did not return a device token. Check the web push certificate and try again.");

  const { error: deviceError } = await supabase.from("push_devices").upsert({
    owner_user_id: userId,
    fcm_token: token,
    platform: "web",
    device_label: navigator.userAgent.slice(0, 180),
    enabled: true,
    last_seen_at: new Date().toISOString(),
  }, { onConflict: "fcm_token" });
  if (deviceError) throw new Error(deviceError.message);

  const { error: preferenceError } = await supabase.from("notification_preferences").upsert({
    owner_user_id: userId,
    push_enabled: true,
  }, { onConflict: "owner_user_id" });
  if (preferenceError) throw new Error(preferenceError.message);

  startForegroundNotifications(messaging);
}

export async function disablePushNotifications(userId: string): Promise<void> {
  const messaging = await getSupportedMessaging();
  const { data: sessionData } = await supabase.auth.getSession();
  const registration = await navigator.serviceWorker.ready;
  const token = await getToken(messaging, { vapidKey: VAPID_PUBLIC_KEY, serviceWorkerRegistration: registration });
  if (token) {
    await supabase.from("push_devices")
      .update({ enabled: false, last_seen_at: new Date().toISOString() })
      .eq("owner_user_id", userId)
      .eq("fcm_token", token);
  }
  await supabase.from("notification_preferences")
    .upsert({ owner_user_id: userId, push_enabled: false }, { onConflict: "owner_user_id" });
  if (sessionData.session) {
    // Keep the browser token so the lecturer can re-enable notifications without re-registering a new device.
  }
}

export async function loadNotificationPreferences(userId: string): Promise<NotificationPreferences> {
  const { data, error } = await supabase.from("notification_preferences")
    .select("in_app_enabled,push_enabled,billing_enabled,academic_enabled,product_updates_enabled,weekly_digest_enabled")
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

function startForegroundNotifications(messaging: ReturnType<typeof getMessaging>): void {
  if (foregroundListenerStarted) return;
  foregroundListenerStarted = true;
  onMessage(messaging, (payload: MessagePayload) => {
    const title = payload.notification?.title || "LECTURENEX";
    const body = payload.notification?.body || "You have a new notification.";
    const url = payload.data?.url || "https://lecturenex.davoniumtech.com/#notifications";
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
  try {
    const messaging = await getSupportedMessaging();
    startForegroundNotifications(messaging);
  } catch (error) {
    console.info("LECTURENEX push is not available in this browser yet:", error);
  }
}
