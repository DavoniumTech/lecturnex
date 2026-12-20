/**
 * Public browser configuration.
 * Only the Supabase URL and publishable key are exposed to the browser.
 * Never place a Supabase secret/service-role key or any private credential here.
 */
const env = import.meta.env;

export const APP_NAME = "LECTURENEX";
export const APP_TAGLINE = "Academic Workspace";
export const COMPANY_NAME = "Davonium Technologies";
export const COMPANY_URL = "https://www.davoniumtech.com";
export const PRODUCT_WEBSITE_URL = "https://www.lecturenex.davoniumtech.com";
export const SUPPORT_URL = COMPANY_URL;

export const SUPABASE_URL =
  env.VITE_SUPABASE_URL || "https://nldydufapvnnajmsbubb.supabase.co";

export const SUPABASE_PUBLISHABLE_KEY =
  env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  "sb_publishable_7vmYrQqGLpmQTf8bOLcUcw_ZIRMRFn_";

export const APP_URL =
  env.VITE_APP_URL || "https://lecturenex.davoniumtech.com";

export const PRIVACY_EMAIL = "support@davoniumtech.com";
export const AI_FUNCTION_NAME = "lecturnex-ai";
