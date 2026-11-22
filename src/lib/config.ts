/**
 * Public browser configuration.
 * Firebase web configuration and Supabase publishable keys are designed for browser use.
 * Never place a Google OAuth client secret, Supabase secret key or service-role key here.
 */
const env = import.meta.env;

export const APP_NAME = "LECTURENEX";
export const APP_TAGLINE = "Academic Workspace";
export const COMPANY_NAME = "Davonium Technologies";
export const COMPANY_URL = "https://www.davoniumtech.com";
export const SUPPORT_URL = COMPANY_URL;

export const SUPABASE_URL =
  env.VITE_SUPABASE_URL || "https://nldydufapvnnajmsbubb.supabase.co";

export const SUPABASE_PUBLISHABLE_KEY =
  env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  "sb_publishable_7vmYrQqGLpmQTf8bOLcUcw_ZIRMRFn_";

/**
 * Firebase browser configuration for the LECTURENEX Web app.
 * These values identify the Firebase project; they are not private credentials.
 */
export const FIREBASE_CONFIG = {
  apiKey: env.VITE_FIREBASE_API_KEY || "AIzaSyBIgyw6natSbuhUtDkSYITNYUuUq90mpbc",
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || "lecturenex.firebaseapp.com",
  projectId: env.VITE_FIREBASE_PROJECT_ID || "lecturenex",
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET || "lecturenex.firebasestorage.app",
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID || "36204092916",
  appId: env.VITE_FIREBASE_APP_ID || "1:36204092916:web:fa2cdd3643993515082da1",
  measurementId: env.VITE_FIREBASE_MEASUREMENT_ID || "G-ENELXB0E5F",
};

export const GOOGLE_AUTH_ENABLED = Boolean(
  FIREBASE_CONFIG.apiKey &&
  FIREBASE_CONFIG.authDomain &&
  FIREBASE_CONFIG.projectId &&
  FIREBASE_CONFIG.messagingSenderId &&
  FIREBASE_CONFIG.appId,
);

export const APP_URL =
  env.VITE_APP_URL || "https://lecturenex.davoniumtech.com";

export const PRIVACY_EMAIL = "support@davoniumtech.com";
export const AI_FUNCTION_NAME = "lecturnex-ai";
