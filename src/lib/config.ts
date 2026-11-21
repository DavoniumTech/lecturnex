/**
 * Public browser configuration.
 * Supabase publishable keys are designed for browser use.
 * Never place the Groq API key or a Supabase secret/service-role key here.
 */
const env = import.meta.env;

export const APP_NAME = "LECTURNEX";
export const APP_TAGLINE = "The Intelligent Academic Nexus";
export const COMPANY_NAME = "Davonium Technologies";
export const COMPANY_URL = "https://www.davoniumtech.com";
export const SUPPORT_URL = COMPANY_URL;

export const SUPABASE_URL =
  env.VITE_SUPABASE_URL || "https://nldydufapvnnajmsbubb.supabase.co";

export const SUPABASE_PUBLISHABLE_KEY =
  env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  "sb_publishable_7vmYrQqGLpmQTf8bOLcUcw_ZIRMRFn_";

export const GOOGLE_AUTH_ENABLED =
  String(env.VITE_GOOGLE_AUTH_ENABLED || "false").toLowerCase() === "true";

export const APP_URL =
  env.VITE_APP_URL || "https://lecturnex.davoniumtech.com";

export const PRIVACY_EMAIL = "support@davoniumtech.com";
export const AI_FUNCTION_NAME = "lecturnex-ai";
