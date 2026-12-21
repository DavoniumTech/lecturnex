import { supabase } from "./lib/supabase";
import { APP_URL, COMPANY_URL, PRODUCT_WEBSITE_URL, PRIVACY_EMAIL, SUPABASE_URL } from "./lib/config";
import { getLegacyHostRedirect } from "./lib/canonicalHost";
import { createCourse, deleteDocument, getDashboardData, getProfile, listCourses, listDocuments, listLibraryDocuments, saveProfile, setCourseActive, updateCourse, updateDocument } from "./lib/data";
import { generateAcademicWorkInBackground } from "./lib/ai";
import { dateLabel, downloadText, escapeHtml, firstName, friendlyError, initials, lecturerGreeting, markdownToHtml } from "./lib/format";
import type { AcademicDocument, Course, LecturerProfile, ThemeMode, AccentColor, FontScale } from "./lib/types";
import { getOfflineDrafts, hydrateOfflineDrafts, saveOfflineDraft, deleteOfflineDraft, clearOfflineDrafts, createOfflineDraftBackup, importOfflineDraftBackup, type OfflineDraft, type OfflineTaskPayload } from "./lib/offline";
import { readWorkspaceSnapshot, saveWorkspaceSnapshot, clearWorkspaceSnapshots } from "./lib/cache";
import { DEFAULT_ACCOUNT_USAGE, formatCreditCountdown, loadAccountUsage } from "./lib/usage";
import { submitLecturerFeedback } from "./lib/feedback";
import { getResumableWorkflow, listAcademicWorkflows, renderAcademicWorkflowProgress, workflowStageLabel, type AcademicWorkflowSummary } from "./lib/workflow";
import { renderUsagePage } from "./pages/usage";
import { UI_LANGUAGES, translateUiText, type UiLanguage } from "./lib/i18n";
import {
  DEFAULT_NOTIFICATION_PREFERENCES, enablePushNotifications, disablePushNotifications, releaseCurrentPushRegistration,
  loadNotificationPreferences, saveNotificationPreferences, listNotifications,
  unreadNotificationCount, markNotificationRead, markAllNotificationsRead, deleteNotification,
  sendTestNotification, initialiseNotificationForegroundListener,
  type NotificationPreferences, type LecturerNotification,
} from "./lib/notifications";
import "./styles.css";
import "./pwa";

type Page = "home" | "courses" | "create" | "library" | "offline" | "usage" | "guide" | "settings" | "notifications" | "privacy" | "terms" | "admin";
type AuthMode = "signin" | "signup";
type SettingsSection = "overview" | "profile" | "appearance" | "privacy" | "offline" | "support" | "notifications";
type UsageSection = "overview" | "allowance" | "workspace" | "my-plan" | "plans" | "checkout" | "faq-list" | "faq-answer";

interface LecturnexHistoryState {
  app: "lecturnex";
  page: Page;
  settingsSection: SettingsSection;
  legalReturnPage: Page;
  selectedCourseId?: string | null;
  createTaskPreset?: string | null;
  createToolPreset?: string | null;
  createCoursePresetId?: string | null;
  usageSection?: UsageSection;
  usageFaqIndex?: number;
  usageFaqPage?: number;
}

// The old misspelled hostname remains attached to the site. Move it to the
// official host before any sign-in interaction can be started.
const legacyHostRedirect = getLegacyHostRedirect(window.location.href, APP_URL);
if (legacyHostRedirect) window.location.replace(legacyHostRedirect);

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) throw new Error("Application root element is missing.");

let appBootstrapping = true;
let currentUser: { id: string; email?: string } | null = null;
let profile: LecturerProfile | null = null;
let courses: Course[] = [];
let documents: AcademicDocument[] = [];
let page: Page = window.location.pathname.replace(/\/+$/, "") === "/admin" ? "admin" : "home";
type AdminFeedbackRow = { id:string; feedback_type:string; rating:number|null; subject:string; message:string; page_key:string; status:string; created_at:string };
type AdminTrendDay = { day:string; generations:number; input_tokens:number; output_tokens:number; estimated_cost_usd:number };
type AdminTaskUsage = { task_type:string; generations:number };
type AdminOverview = { users_total:number; courses_total:number; documents_total:number; ai_generations_total:number; ai_generations_7d:number; feedback_total:number; feedback_new:number; workflows_total:number; workflows_active:number; ai_tokens_total:number; ai_cost_estimate_usd_30d:number; ai_generation_trend_30d:AdminTrendDay[]; ai_generation_by_task_30d:AdminTaskUsage[] };
let adminOverview: AdminOverview | null = null;
let adminAccessStatus: "idle" | "loading" | "allowed" | "denied" | "error" = "idle";
let adminFeedbackRows: AdminFeedbackRow[] = [];
let adminFeedbackError = "";
let selectedCourseId: string | null = null;
let editingCourseId: string | null = null;
let createTaskPreset: string | null = null;
let createToolPreset: "assessment_marking_studio" | "course_alignment_checker" | null = null;
let createCoursePresetId: string | null = null;
let createProToolsHub = false;
let proCourseWorkflowMode = false;
let specialistTourOpen = false;
let specialistTourStep = 0;
let specialistTourTool: "assessment_marking_studio" | "course_alignment_checker" | "course_to_class_workflow" | null = null;
let specialistTourTotalSteps = 0;


let settingsSection: SettingsSection = "overview";
let legalReturnPage: Page = "settings";
let offlineAccess = false;
let authMode: AuthMode = "signin";
let recoveryMode = false;
let authFormDraft: { name: string; email: string; password: string; accept: boolean } | null = null;
let busy = false;
let loadingData = false;
let notice = "";
let noticeType: "success" | "error" | "info" = "info";
let accountUsage = { ...DEFAULT_ACCOUNT_USAGE };
let planComparisonPage = 0;
let billingOptionsExpanded = false;
let selectedBillingInterval: string | null = null;
let selectedBillingCurrency: "NGN" | "USD" = "NGN";
let proUpgradeNudgeVisible = false;
let proUpgradeNudgeUserId: string | null = null;
let proUpgradeNudgeTimer: number | null = null;
let usageSection: UsageSection = "overview";
let usageFaqIndex = 0;
let usageFaqPage = 0;
function hasPaidLanguageAccess(): boolean {
  return accountUsage.available && accountUsage.planKey !== "free";
}
function isUiLanguageAvailable(language: string): boolean {
  return UI_LANGUAGES.some((item) => item.value === language);
}
function languageOptionsMarkup(items: Array<{value:string;label:string;nativeLabel?:string}>, selected: string, showNative = false): string {
  return items.map((item) => {
    const label = showNative ? (item.nativeLabel || item.label) : item.label;
    return `<option value="${item.value}" ${selected === item.value ? "selected" : ""}>${label}</option>`;
  }).join("");
}
const LIBRARY_PAGE_SIZE = 8;
const COURSE_PAGE_SIZE = 4;
const OFFLINE_DRAFT_PAGE_SIZE = 6;
let libraryPage = 0;
let coursePage = 0;
let offlineDraftPage = 0;
let libraryTotal = 0;
let libraryCachedTotal = 0;
let librarySearchQuery = "";
let librarySearchTimer: number | null = null;
let modal: "course" | null = null;
let modalCourseTitle = "";
let selectedDocument: AcademicDocument | null = null;
let editingDocument = false;
let generatedDocument: { title: string; content: string; id: string } | null = null;
let generatedTask: string | null = null;
let generatedResultVisible = false;
let workflowLocalOnly = false;
let activeWorkflowId: string | null = null;
let activeWorkflows: AcademicWorkflowSummary[] = [];
let workflowPreviousDocumentId: string | null = null;
let workflowSourceText = "";
let workflowSourceTitle = "";
let workflowPromptOpen = false;
let exportTarget: { title: string; content: string; documentType?: string; courseTitle?: string } | null = null;
let exportAudience: "student" | "lecturer" = "student";
let exportIncludeLecturerIdentity = false;
let pendingShareFile: File | null = null;
let exportInProgress = false;
let connectionState: "online" | "offline" = navigator.onLine ? "online" : "offline";
let reconnectInProgress = false;
let lastReconnectAttemptAt = 0;
const exportBranding = true;
let offlineDrafts: OfflineDraft[] = getOfflineDrafts();
let offlineDraftsClearing = false;
let offlineDraftCleanup: Promise<void> = Promise.resolve();
let offlineStorageUsageLabel = "Not checked yet";
let offlineStoragePersistenceLabel = "Not checked yet";
let notificationPreferences: NotificationPreferences = { ...DEFAULT_NOTIFICATION_PREFERENCES };
let notificationRows: LecturerNotification[] = [];
let selectedNotificationId: string | null = null;
let unreadNotifications = 0;
let notificationsLoading = false;
let notificationsError = "";
let notificationPreferencesLoadedFor: string | null = null;
let lastActivityTouchAt = 0;
let lastActivityTouchUserId: string | null = null;
let installPrompt: BeforeInstallPromptEvent | null = null;
const storedThemeMode = localStorage.getItem("lecturnex-theme");
const hasExplicitThemeChoice = localStorage.getItem("lecturnex-theme-user-choice-v1") === "1";
let themeMode: ThemeMode = hasExplicitThemeChoice && (storedThemeMode === "light" || storedThemeMode === "dark" || storedThemeMode === "system") ? storedThemeMode : "system";
let uiLanguage: UiLanguage = (localStorage.getItem("lecturnex-ui-language") as UiLanguage) || "en";
if (!isUiLanguageAvailable(uiLanguage)) {
  uiLanguage = "en";
  localStorage.setItem("lecturnex-ui-language", "en");
}
let accentColor: AccentColor = (localStorage.getItem("lecturnex-accent") as AccentColor) || "blue";
let fontScale: FontScale = (localStorage.getItem("lecturnex-font-scale") as FontScale) || "comfortable";
let onboardingStep = 1;
let onboardingIntroAccepted = false;
let profileSettingsStep = 1;
let noticeTimer: number | null = null;
let noticeTimerKey = "";
let welcomeDismissTimer: number | null = null;
let contextHelpDismissTimer: number | null = null;
let contextHelpStartTimer: number | null = null;
let contextHelpReady = false;
let contextHelpStep = 0;
let cookiePreferencesOpen = false;
const COOKIE_CONSENT_KEY = "lecturenex-cookie-consent-v1";
const THEME_USER_CHOICE_KEY = "lecturnex-theme-user-choice-v1";
type CookieConsentChoice = { necessary: true; analytics: boolean; savedAt: string };
let cookieConsentChoice: CookieConsentChoice | null = readCookieConsent();
const ACADEMIC_LEVELS = [
  "Foundation / Access", "Certificate", "Diploma", "Higher National Diploma",
  "Undergraduate — Year 1", "Undergraduate — Year 2", "Undergraduate — Year 3",
  "Undergraduate — Year 4", "Undergraduate — Year 5", "Postgraduate Diploma",
  "Master's", "MPhil", "Doctoral / PhD", "Professional Education",
  "Continuing Education", "Other"
];

const QUALIFICATIONS = [
  "PhD", "Doctor of Education (EdD)", "Doctor of Business Administration (DBA)",
  "Doctor of Law (LLD)", "Doctor of Letters (DLitt)", "MPhil",
  "Master's degree (MA / MSc / MBA / MEd / LLM)", "Postgraduate Diploma",
  "Bachelor's degree (BA / BSc / BEd / LLB)", "Higher National Diploma",
  "National Diploma", "Professional qualification", "Other"
];

const ACADEMIC_RANKS = [
  "Graduate assistant", "Teaching assistant", "Assistant lecturer",
  "Lecturer II", "Lecturer I", "Senior lecturer", "Associate professor",
  "Professor", "Adjunct lecturer", "Visiting lecturer", "Instructor",
  "Research fellow", "Other"
];

const GREETING_TITLES = [
  { value: "", label: "Use my preferred name only" },
  { value: "Dr.", label: "Dr." },
  { value: "Professor", label: "Professor" },
  { value: "Associate Professor", label: "Associate Professor" },
  { value: "Mr.", label: "Mr." },
  { value: "Mrs.", label: "Mrs." },
  { value: "Ms.", label: "Ms." },
  { value: "Mx.", label: "Mx." }
];

const DISCIPLINES = [
  "Accounting", "Agriculture", "Architecture", "Biochemistry", "Biology",
  "Business Administration", "Chemistry", "Computer Science", "Economics",
  "Education", "Engineering", "English", "Environmental Science", "Geography",
  "History", "Law", "Linguistics", "Mass Communication", "Mathematics",
  "Medicine", "Nursing", "Pharmacy", "Philosophy", "Physics", "Political Science",
  "Psychology", "Public Administration", "Sociology", "Statistics", "Theology",
  "Other"
];

const USE_CASE_OPTIONS = [
  { value: "lecture_preparation", label: "Prepare lecture notes and teaching materials" },
  { value: "lesson_planning", label: "Plan lessons, seminars and weekly teaching" },
  { value: "assessment_design", label: "Create tests, examinations and question banks" },
  { value: "marking_and_feedback", label: "Develop marking guides and student feedback" },
  { value: "student_supervision", label: "Support project and dissertation supervision" },
  { value: "research_support", label: "Organise and understand research materials" },
  { value: "course_management", label: "Organise courses and course outlines" },
  { value: "academic_administration", label: "Prepare academic reports and documentation" }
];

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

const iconPaths: Record<string, string> = {
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M4 5.5v14A2.5 2.5 0 0 1 6.5 17H20"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  library: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/>',
  settings: '<path d="M12 2.8 14 4l2.2-.2.9 2.1 2.1.9-.2 2.2 1.2 2-1.2 2 .2 2.2-2.1.9-.9 2.1-2.2-.2-2 1.2-2-1.2-2.2.2-.9-2.1-2.1-.9.2-2.2-1.2-2 1.2-2-.2-2.2 2.1-.9.9-2.1 2.2.2z"/><circle cx="12" cy="12" r="3.2"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',
  "credit-card": '<rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="M2.5 9h19M7 15h3"/>',
  workflow: '<rect x="3" y="4" width="7" height="6" rx="1"/><rect x="14" y="14" width="7" height="6" rx="1"/><path d="M10 7h4a2 2 0 0 1 2 2v5M14 17h-4a2 2 0 0 1-2-2V10"/>',
  award: '<circle cx="12" cy="8" r="5"/><path d="m8.5 12-1.2 9 4.7-2.8 4.7 2.8-1.2-9"/><path d="m10 8 1.3 1.3L14 6.8"/>',
  "file-check": '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 14l2.2 2.2L16 10.5"/>',
  "shield-check": '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
  clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5h6a1.5 1.5 0 0 0-3-1 1.5 1.5 0 0 0-3 1ZM9 11h6M9 15h6"/>',
  graduation: '<path d="m2 10 10-6 10 6-10 6z"/><path d="M6 12v5c4 3 8 3 12 0v-5M22 10v6"/>',
  microscope: '<path d="m6 18 5-5M14 4l4 4M12 6l6 6M8 20h12M4 20h1"/><path d="M13 3 9 7l8 8 4-4zM17 15a5 5 0 0 1-5 5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
  moon: '<path d="M20.9 13A8.5 8.5 0 0 1 11 3.1 8.5 8.5 0 1 0 20.9 13Z"/>',
  monitor: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  arrow: '<path d="M5 12h14m-7-7 7 7-7 7"/>',
  "arrow-left": '<path d="M19 12H5m7 7-7-7 7-7"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  "more-horizontal": '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  searchFile: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h5M8 17h3"/>',
  logout: '<path d="M10 17l5-5-5-5M15 12H3"/><path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>',
  shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  "check-circle": '<circle cx="12" cy="12" r="10"/><path d="m8 12 2.5 2.5L16 9"/>',
  "alert-circle": '<circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4m0-4h.01"/>',
  sparkles: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 15l1 2.5 2.5 1-2.5 1L19 22l-1-2.5-2.5-1 2.5-1zM5 2l.8 2.2L8 5l-2.2.8L5 8l-.8-2.2L2 5l2.2-.8z"/>',
  calendar: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
  trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="m19 6-1 14H6L5 6"/><path d="M10 11v5m4-5v5"/>',
  close: '<path d="m18 6-12 12M6 6l12 12"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  plusCircle: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
  save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8M7 3v5h8"/>',
  "wifi-off": '<path d="M3 3l18 18M9.5 9.5a5 5 0 0 1 5 1M5 12a11 11 0 0 1 2-1.6M2 8a16 16 0 0 1 3-2M22 8a16 16 0 0 0-4-2.7M12 20h.01"/>',
};

function icon(name: string, size = 20): string {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] ?? iconPaths.file}</svg>`;
}

function setNotice(message: string, type: "success" | "error" | "info" = "info", force = false) {
  const nextNotice = translateUiText(message, uiLanguage);
  if (!force && notice === nextNotice && noticeType === type && document.querySelector(".notice")) return;
  if (noticeTimer !== null) window.clearTimeout(noticeTimer);
  noticeTimer = null;
  noticeTimerKey = "";
  notice = nextNotice;
  noticeType = type;
  render();
}


let lastAccountUsageRefreshAt = 0;
let creditExpiryRefreshPending = false;
function updateUsageCountdownDisplays(): void {
  const now = Date.now();
  document.querySelectorAll<HTMLElement>("[data-usage-countdown]").forEach((element) => {
    const timestamp = element.dataset.nextCreditAt;
    if (timestamp) element.textContent = formatCreditCountdown(timestamp, now);
  });
  const unlockAt = accountUsage.nextCreditAt ? Date.parse(accountUsage.nextCreditAt) : Number.NaN;
  if (Number.isFinite(unlockAt) && unlockAt <= now && !creditExpiryRefreshPending &&
      currentUser && navigator.onLine && !offlineAccess) {
    creditExpiryRefreshPending = true;
    void refreshAccountUsage(true).finally(() => { creditExpiryRefreshPending = false; });
  }
}

async function refreshAccountUsage(force = false): Promise<void> {
  if (!currentUser || offlineAccess || !navigator.onLine) {
    accountUsage = { ...DEFAULT_ACCOUNT_USAGE, remaining: 0, available: false };
    return;
  }
  const requestedUserId = currentUser.id;
  const now = Date.now();
  if (!force && now - lastAccountUsageRefreshAt < 3000) return;
  lastAccountUsageRefreshAt = now;
  try {
    const latestUsage = await loadAccountUsage(requestedUserId);
    // A slow response for a previous account must never overwrite the new
    // lecturer's allowance after an account switch.
    if (currentUser?.id !== requestedUserId || offlineAccess || !navigator.onLine) return;
    accountUsage = latestUsage;
    // Interface language is a basic accessibility feature on every plan.
    // Only the selected AI task may have a generation-language restriction.
    const savedUiLanguage = profile?.preferences?.uiLanguage;
    if (typeof savedUiLanguage === "string" && UI_LANGUAGES.some((item) => item.value === savedUiLanguage)) {
      uiLanguage = savedUiLanguage as UiLanguage;
      localStorage.setItem("lecturnex-ui-language", uiLanguage);
    }
  } catch (error) {
    console.warn("Could not refresh LECTURENEX AI allowance:", error);
    if (currentUser?.id !== requestedUserId) return;
    accountUsage = { ...DEFAULT_ACCOUNT_USAGE, remaining: 0, available: false };
  }
  if (currentUser?.id === requestedUserId) render();
}
const uiSourceText = new WeakMap<Text, string>();
const uiSourceAttributes = new WeakMap<HTMLElement, Record<string,string>>();
let uiLanguageObserver: MutationObserver | null = null;
function applyUiLanguage(): void {
  const language = UI_LANGUAGES.some((item) => item.value === uiLanguage) && isUiLanguageAvailable(uiLanguage) ? uiLanguage : "en";
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.body.dataset.uiLanguage = language;
  if (!app) return;
  if (!uiLanguageObserver) {
    uiLanguageObserver = new MutationObserver(() => {
      if (uiLanguage !== "en") applyUiLanguage();
    });
    uiLanguageObserver.observe(app, { childList: true, subtree: true });
  }
  const excluded = ".document-reading,.markdown-content,.markdown-table-wrap,.document-editor,.generated-document-content,.offline-draft-content,textarea";
  const walker = document.createTreeWalker(app, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  for (const node of nodes) {
    if (node.parentElement?.closest(excluded)) continue;
    const original = uiSourceText.get(node) ?? node.nodeValue ?? "";
    if (!uiSourceText.has(node)) uiSourceText.set(node, original);
    const match = original.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (!match) continue;
    const translated = translateUiText(match[2], language);
    node.nodeValue = match[1] + translated + match[3];
  }
  app.querySelectorAll<HTMLElement>("[aria-label],[title],[placeholder]").forEach((element) => {
    if (element.closest(excluded)) return;
    const originals = uiSourceAttributes.get(element) || {};
    for (const attribute of ["aria-label", "title", "placeholder"] as const) {
      const current = element.getAttribute(attribute);
      if (current && originals[attribute] === undefined) originals[attribute] = current;
      const source = originals[attribute];
      if (source) element.setAttribute(attribute, translateUiText(source, language));
    }
    uiSourceAttributes.set(element, originals);
  });
}
function uiLanguageControl(id: string): string {
  return '<label class="ui-language-control" for="' + id + '"><span>' + translateUiText("Application language", uiLanguage) + '</span><select class="form-control" id="' + id + '" name="ui_language">' + languageOptionsMarkup(UI_LANGUAGES, uiLanguage) + '</select></label>';
}

const COUNTRY_CODES = "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(" ");
function countryFlag(code: string): string {
  return String.fromCodePoint(...code.toUpperCase().split("").map((letter) => 127397 + letter.charCodeAt(0)));
}
function countryOptions(selected: string): string {
  const englishNames = new Intl.DisplayNames(["en"], { type: "region" });
  const localNames = new Intl.DisplayNames([uiLanguage, "en"], { type: "region" });
  return COUNTRY_CODES.map((code) => {
    const value = englishNames.of(code) || code;
    const label = localNames.of(code) || value;
    return { code, value, label, search: `${code} ${value} ${label}`.toLocaleLowerCase() };
  }).sort((a, b) => a.label.localeCompare(b.label, uiLanguage)).map((item) =>
    `<option value="${escapeHtml(item.value)}" data-country-search="${escapeHtml(item.search)}" ${selected === item.value || selected === item.code ? "selected" : ""}>${countryFlag(item.code)} ${escapeHtml(item.label)}</option>`
  ).join("");
}
function countrySelect(id: string, name: string, selected: string): string {
  const searchLabel = translateUiText("Search countries", uiLanguage);
  return `<div class="country-picker"><input class="form-control country-search" type="search" data-country-filter-for="${id}" aria-label="${searchLabel}" aria-controls="${id}-results" placeholder="${searchLabel}" autocomplete="off" /><div class="country-search-results" id="${id}-results" role="listbox" aria-live="polite"></div><select class="form-control" id="${id}" name="${name}" data-country-select><option value="">🌐 ${translateUiText("Choose a country", uiLanguage)}</option>${countryOptions(selected)}</select></div>`;
}
const AI_GENERATION_LANGUAGES = [
  ...UI_LANGUAGES,
  { value: "yo", label: "Yoruba", nativeLabel: "Yorùbá" },
  { value: "ig", label: "Igbo", nativeLabel: "Asụsụ Igbo" },
] as Array<{ value: string; label: string; nativeLabel: string }>;
function aiLanguageSelect(id: string, name: string, selected: string): string {
  const freeAccount = !hasPaidLanguageAccess();
  const effectiveSelected = freeAccount ? "en" : selected;
  const options = AI_GENERATION_LANGUAGES.map((item) => `<option value="${item.value}" ${effectiveSelected === item.value ? "selected" : ""}>${item.nativeLabel || item.label}${freeAccount && item.value !== "en" ? " (Premium)" : ""}</option>`).join("");
  return `<select class="form-control" id="${id}" name="${name}">${options}</select>`;
}
function topbarLanguageControl(): string {
  const language = UI_LANGUAGES.find((item) => item.value === uiLanguage);
  const languageCode = (uiLanguage || "en").toUpperCase();
  const languageName = language?.label || "English";
  return `<label class="topbar-language-picker" data-language-code="${languageCode}"><span class="sr-only">Application language</span><select id="topbar-ui-language" aria-label="Change application language (${languageName})" title="Change language: ${languageName}">${languageOptionsMarkup(UI_LANGUAGES, uiLanguage)}</select></label>`;
}

function syncLanguageControlSize(): void {
  // Match the language control to the circular avatar itself, not the wider
  // desktop profile chip that also contains the lecturer's name.
  const profileAvatar = document.querySelector<HTMLElement>(".profile-chip .small-avatar");
  const languageSelect = document.querySelector<HTMLSelectElement>("#topbar-ui-language");
  if (!profileAvatar || !languageSelect) return;
  const bounds = profileAvatar.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  const size = Math.round(Math.min(bounds.width, bounds.height));
  languageSelect.style.width = `${size}px`;
  languageSelect.style.height = `${size}px`;
  languageSelect.style.minWidth = `${size}px`;
  languageSelect.style.minHeight = `${size}px`;
  languageSelect.style.maxWidth = `${size}px`;
  languageSelect.style.maxHeight = `${size}px`;
  languageSelect.style.borderRadius = "50%";
  const avatarStyle = getComputedStyle(profileAvatar);
  const profileStyle = getComputedStyle(document.querySelector<HTMLElement>(".profile-chip")!);
  languageSelect.style.borderColor = profileStyle.borderColor;
  languageSelect.style.backgroundColor = profileStyle.backgroundColor;
  languageSelect.style.color = "transparent";
  languageSelect.style.font = avatarStyle.font;
  languageSelect.style.fontSize = "0";
  languageSelect.style.padding = "0";
  languageSelect.style.boxShadow = profileStyle.boxShadow;
}

function applyTheme() {
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const effective = themeMode === "system" ? (systemDark ? "dark" : "light") : themeMode;
  document.documentElement.dataset.theme = effective;
  document.documentElement.dataset.themeMode = themeMode;
  document.documentElement.dataset.accent = accentColor;
  document.documentElement.dataset.fontScale = fontScale;
  const scales: Record<FontScale, string> = { system: "1.08", comfortable: "1.15", large: "1.25", "extra-large": "1.36" };
  document.documentElement.style.setProperty("--text-scale", scales[fontScale] || "1.08");
  document.querySelector('meta[name="theme-color"]')?.setAttribute(
    "content",
    effective === "dark" ? "#101113" : "#f6f8f6",
  );
}

async function persistAppearance(): Promise<void> {
  localStorage.setItem("lecturnex-theme", themeMode);
  localStorage.setItem("lecturnex-accent", accentColor);
  localStorage.setItem("lecturnex-font-scale", fontScale);
  applyTheme();
  if (!currentUser || !profile || offlineAccess || !navigator.onLine) return;
  const preferences = {
    ...(profile.preferences || {}),
    theme: themeMode,
    themeUserChoice: true,
    accentColor,
    fontScale,
  };
  try {
    profile = await saveProfile(currentUser.id, { preferences });
    localStorage.setItem(profileCacheKey(currentUser.id), JSON.stringify(profile));
    void saveWorkspaceSnapshot(currentUser.id, "profile", profile).catch(() => undefined);
  } catch {
    // Device preference remains available locally; notify only if online.
    if (navigator.onLine) setNotice("Your appearance changed on this device, but could not be synced to your account.", "info");
  }
}

function hydrateAppearanceFromProfile(value: LecturerProfile | null): void {
  const preferences = value?.preferences || {};
  const savedTheme = preferences.theme;
  const savedAccent = preferences.accentColor;
  const savedScale = preferences.fontScale;
  const savedUiLanguage = preferences.uiLanguage;
  if (typeof savedUiLanguage === "string" && UI_LANGUAGES.some((item) => item.value === savedUiLanguage) && isUiLanguageAvailable(savedUiLanguage)) {
    uiLanguage = savedUiLanguage as UiLanguage;
    localStorage.setItem("lecturnex-ui-language", uiLanguage);
  }
  const hasSavedThemeChoice = preferences.themeUserChoice === true || localStorage.getItem(THEME_USER_CHOICE_KEY) === "1";
  if (hasSavedThemeChoice) {
    if (savedTheme === "light" || savedTheme === "dark" || savedTheme === "system") themeMode = savedTheme;
    localStorage.setItem(THEME_USER_CHOICE_KEY, "1");
  } else if (savedTheme === "dark" || savedTheme === "system") {
    // Preserve an explicit non-default choice from older account profiles.
    themeMode = savedTheme;
  } else {
    // Legacy accounts that inherited the old light default now follow the device.
    themeMode = "system";
    localStorage.removeItem(THEME_USER_CHOICE_KEY);
  }
  const accents: AccentColor[] = ["blue", "teal", "violet", "amber", "rose", "emerald", "indigo", "cyan", "coral", "slate"];
  if (typeof savedAccent === "string" && accents.includes(savedAccent as AccentColor)) accentColor = savedAccent as AccentColor;
  if (savedScale === "system" || savedScale === "comfortable" || savedScale === "large" || savedScale === "extra-large") fontScale = savedScale;
  localStorage.setItem("lecturnex-theme", themeMode);
  localStorage.setItem("lecturnex-accent", accentColor);
  localStorage.setItem("lecturnex-font-scale", fontScale);
  applyTheme();
}

function queueNoticeDismissal(): void {
  if (!notice || exportInProgress) return;
  const key = noticeType + "::" + notice;
  if (noticeTimer !== null && noticeTimerKey === key) return;
  if (noticeTimer !== null) window.clearTimeout(noticeTimer);
  noticeTimerKey = key;
  const duration = 30_000;
  noticeTimer = window.setTimeout(() => {
    if (noticeType === key.split("::", 1)[0] && notice === key.slice(noticeType.length + 2)) {
      notice = "";
      noticeType = "info";
      noticeTimerKey = "";
      noticeTimer = null;
      pendingShareFile = null;
      const toast = document.querySelector<HTMLElement>(".notice");
      if (toast) {
        toast.classList.add("is-leaving");
        window.setTimeout(() => toast.remove(), 260);
      }
    }
  }, duration);
}

function brandMark() {
  return `<span class="brand-mark brand-mark-emblem" role="img" aria-label="LECTURENEX LN logo">
    <svg viewBox="0 0 128 128" aria-hidden="true" focusable="false">
      <rect x="3" y="3" width="122" height="122" rx="29" fill="#FFFFFF"/>
      <path d="M35 29V98H57" fill="none" stroke="#159B69" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M70 98V30" fill="none" stroke="#20B9C6" stroke-width="12" stroke-linecap="round"/>
      <path d="M70 30L99 98" fill="none" stroke="#357BEA" stroke-width="12" stroke-linecap="round"/>
      <path d="M99 98V30" fill="none" stroke="#8054D8" stroke-width="12" stroke-linecap="round"/>
    </svg>
  </span>`;
}
function themeChoices() {
  return `
    <div class="theme-control" role="group" aria-label="Appearance">
      <button type="button" class="theme-choice ${themeMode === "system" ? "active" : ""}" data-theme="system" title="Follow device appearance">${icon("monitor", 16)}<span>System</span></button>
      <button type="button" class="theme-choice ${themeMode === "light" ? "active" : ""}" data-theme="light" title="Light mode">${icon("sun", 16)}<span>Light</span></button>
      <button type="button" class="theme-choice ${themeMode === "dark" ? "active" : ""}" data-theme="dark" title="Dark mode">${icon("moon", 16)}<span>Dark</span></button>
    </div>`;
}

function accentChoices() {
  const colors: Array<{value: AccentColor; label: string; color: string}> = [
    { value: "blue", label: "Ocean blue", color: "#2879c8" },
    { value: "teal", label: "Teal", color: "#0e9b9d" },
    { value: "violet", label: "Violet", color: "#7957d5" },
    { value: "amber", label: "Amber", color: "#c18125" },
    { value: "rose", label: "Rose", color: "#d34f83" },
    { value: "emerald", label: "Emerald", color: "#16845b" },
    { value: "indigo", label: "Indigo", color: "#5264ce" },
    { value: "cyan", label: "Glacier cyan", color: "#0b86ad" },
    { value: "coral", label: "Coral", color: "#cf624d" },
    { value: "slate", label: "Slate", color: "#526578" }
  ];
  return `<div class="accent-picker" role="group" aria-label="Accent colour">${colors.map((item) =>
    `<button type="button" class="accent-swatch ${accentColor === item.value ? "active" : ""}" data-accent="${item.value}" aria-label="${item.label}" aria-pressed="${accentColor === item.value}" title="${item.label}" style="--swatch:${item.color}"></button>`
  ).join("")}</div>`;
}

function fontScaleChoices() {
  const options: Array<{value: FontScale; label: string; description: string}> = [
    { value: "system", label: "Device +", description: "Follow device preferences with clearer base text" },
    { value: "comfortable", label: "Comfortable", description: "A little larger for everyday reading" },
    { value: "large", label: "Large", description: "Larger text and more generous reading" },
    { value: "extra-large", label: "Extra large", description: "Maximum reading comfort" }
  ];
  return `<div class="font-scale-picker" role="group" aria-label="Text size">${options.map((item) =>
    `<button type="button" class="font-scale-choice ${fontScale === item.value ? "active" : ""}" data-font-scale="${item.value}" aria-pressed="${fontScale === item.value}"><strong>${item.label}</strong><small>${item.description}</small></button>`
  ).join("")}</div>`;
}

function navItems(): Array<{ id: Page; label: string; glyph: string }> {
  return [
    { id: "home", label: "Home", glyph: "home" },
    { id: "courses", label: "My courses", glyph: "book" },
    { id: "create", label: "Create", glyph: "plusCircle" },
    { id: "library", label: "My library", glyph: "library" },
    { id: "offline", label: "Offline drafts", glyph: "file" },
    { id: "settings", label: "Settings", glyph: "settings" },
  ];
}

function titleForPage(): string {
  const titles: Record<Page, string> = {
    home: "Academic desk",
    courses: "My courses",
    create: "Create academic work",
    library: "My library",
    offline: "Offline workspace",
    usage: "Plans and AI usage",
    guide: "Guidance & insights",
    notifications: "Notifications",
    settings: settingsSection === "overview" ? "Settings" : ({ profile: "Academic profile", appearance: "Appearance", privacy: "Account and privacy", offline: "Offline and storage", support: "Help and support" } as Record<Exclude<SettingsSection, "overview">, string>)[settingsSection],
    privacy: "Privacy",
    terms: "Terms of use",
    admin: "Feedback inbox",
  };
  if (page === "courses" && selectedCourseId) return courses.find((course) => course.id === selectedCourseId)?.title || "Course workspace";
  return titles[page];
}

function sidebar() {
  return `
    <aside class="sidebar">
      <a class="brand-lockup" href="#" data-page="home">
        ${brandMark()}
        <span class="brand-copy"><strong>LECTURENEX</strong><small>Academic workspace</small></span>
      </a>
      <div class="workspace-label">WORKSPACE</div>
      <nav class="side-nav" aria-label="Main navigation">
        ${navItems().map((item) => `
          <button type="button" class="nav-item ${page === item.id ? "active" : ""}" data-page="${item.id}" data-guide-target="${item.id}">
            ${icon(item.glyph, 19)}<span>${item.label}</span>
            ${item.id === "create" ? '<span class="nav-new">AI</span>' : ""}
          </button>`).join("")}
      </nav>
      <div class="sidebar-spacer"></div>
      <div class="sidebar-help">
        <div class="help-orb">${icon("sparkles", 20)}</div>
        <strong>Make more room for teaching.</strong>
        <p>Prepare, organise and revisit your academic work in one place.</p>
        <button type="button" class="text-action" data-page="create">Start creating ${icon("arrow", 15)}</button>
      </div>
      <div class="sidebar-bottom">
        <div class="user-mini">
          <div class="avatar">${initials(profile?.preferred_name || profile?.full_name || "Lecturer")}</div>
          <div class="user-mini-copy"><strong>${escapeHtml(profile?.preferred_name || profile?.full_name || "Lecturer")}</strong><small>${escapeHtml(profile?.primary_discipline || "Academic workspace")}</small></div>
          <button class="icon-button small" data-action="signout" aria-label="Sign out" title="Sign out">${icon("logout", 17)}</button>
        </div>
      </div>
    </aside>`;
}

function mobileNav() {
  return `
    <nav class="mobile-nav" aria-label="Mobile navigation">
      ${navItems().map((item) => `
        <button type="button" class="mobile-nav-item ${page === item.id ? "active" : ""}" data-page="${item.id}" data-guide-target="${item.id}">
          ${icon(item.glyph, 21)}<span>${item.label}</span>
        </button>`).join("")}
    </nav>`;
}

function header() {
  const name = profile?.preferred_name || profile?.full_name || "Lecturer";
  const pageTitle = titleForPage();
  return `
    <header class="topbar">
      <div class="topbar-brand">
        ${brandMark()}
        <span class="topbar-brand-copy"><strong>LECTURENEX</strong></span>
        <span class="connection-indicator ${connectionState === "online" ? "is-online" : "is-offline"}" data-connection-indicator role="img" aria-label="${connectionState === "online" ? "Online" : "Offline"}" title="${connectionState === "online" ? "Online" : "Offline"}"></span>
      </div>
      <div class="topbar-heading">
        <span class="eyebrow">THE ACADEMIC NEXUS · ${page.toUpperCase()}</span>
        <h1>${escapeHtml(pageTitle)}</h1>
      </div>
      <div class="topbar-actions">
        <div class="topbar-date">${new Intl.DateTimeFormat(undefined, { weekday: "short", month: "short", day: "numeric" }).format(new Date())}</div>
        <button type="button" class="topbar-credit-pill" data-page="usage" aria-label="View AI credits"><span>${icon("sparkles", 14)}</span><strong>${accountUsage.available ? accountUsage.remaining : "—"}</strong><small>credits</small></button>
        ${topbarLanguageControl()}
        <button type="button" class="icon-button notification-bell" data-page="notifications" aria-label="Notifications" title="Notifications">
          ${icon("bell", 19)}${unreadNotifications > 0 ? `<span class="notification-count">${unreadNotifications > 99 ? "99+" : unreadNotifications}</span>` : ""}
        </button>
        <button type="button" class="profile-chip" data-page="settings" aria-label="Open settings">
          <span class="avatar small-avatar">${initials(name)}</span><span>${escapeHtml(firstName(name))}</span>
        </button>
      </div>
    </header>`;
}
function flashNotice() {
  if (notice) queueNoticeDismissal();
  const floating = exportInProgress || Boolean(pendingShareFile);
  return notice ? `
    <div class="notice notice-${noticeType} ${floating ? "notice-floating" : ""} ${exportInProgress ? "notice-export-progress" : ""}" role="${noticeType === "error" ? "alert" : "status"}" aria-live="${noticeType === "error" ? "assertive" : "polite"}" aria-atomic="true">
      <span class="notice-symbol">${noticeType === "success" ? icon("check-circle", 17) : noticeType === "error" ? icon("alert-circle", 17) : icon("info", 17)}</span>
      <span class="notice-copy">${escapeHtml(notice)}</span>
      ${pendingShareFile ? `<button type="button" class="button button-secondary notice-sync-button notice-share-button" data-action="share-export" aria-label="${translateUiText("Share file", uiLanguage)}" title="${translateUiText("Share file", uiLanguage)}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.7 10.7 6.6-4.4M8.7 13.3l6.6 4.4"/></svg></button>` : ""}
      ${offlineAccess && navigator.onLine ? '<button type="button" class="button button-secondary notice-sync-button" data-action="sign-in-to-sync">Sign in to sync</button>' : ""}
      <button type="button" class="icon-button small" data-action="dismiss-notice" aria-label="Dismiss">${icon("close", 15)}</button>
    </div>` : "";
}
function emptyState(glyph: string, heading: string, text: string, action?: Page | "open-course-modal", label?: string) {
  const actionAttribute = action === "open-course-modal"
    ? `data-action="${action}"`
    : action
      ? `data-page="${action}"`
      : "";
  return `
    <div class="empty-state">
      <div class="empty-icon">${icon(glyph, 28)}</div>
      <h3>${heading}</h3><p>${text}</p>
      ${action ? `<button class="button button-primary" type="button" ${actionAttribute}>${icon("plus", 17)} ${label || "Get started"}</button>` : ""}
    </div>`;
}


async function loadAdminFeedback(): Promise<void> {
  if (adminAccessStatus === "loading") return;
  adminAccessStatus = "loading";
  adminFeedbackError = "";
  render();
  try {
    const { data: authData, error: authError } = await supabase.auth.getUser();
    if (authError || !authData.user || authData.user.app_metadata?.role !== "admin") {
      adminAccessStatus = "denied";
      adminFeedbackRows = [];
      return;
    }
    const [feedbackResult, overviewResult] = await Promise.all([
      supabase.from("lecturer_feedback")
        .select("id,feedback_type,rating,subject,message,page_key,status,created_at")
        .order("created_at", { ascending: false }).limit(250),
      supabase.rpc("get_lecturnex_admin_overview"),
    ]);
    if (feedbackResult.error) throw feedbackResult.error;
    if (overviewResult.error) throw overviewResult.error;
    adminFeedbackRows = (feedbackResult.data || []) as AdminFeedbackRow[];
    adminOverview = overviewResult.data as AdminOverview;
    adminAccessStatus = "allowed";
  } catch (error) {
    adminAccessStatus = "error";
    adminFeedbackError = friendlyError(error);
    adminFeedbackRows = [];
  } finally { render(); }
}
function adminView(): string {
  if (adminAccessStatus === "idle") void loadAdminFeedback();
  if (adminAccessStatus === "loading" || adminAccessStatus === "idle") return `<main class="admin-screen"><div class="admin-loading"><span class="spinner"></span><p>${translateUiText("Verifying administrator access…",uiLanguage)}</p></div></main>`;
  if (adminAccessStatus === "denied") return `<main class="admin-screen"><section class="admin-access-card"><span class="eyebrow">LECTURENEX · RESTRICTED</span><h1>${translateUiText("Administrator access required",uiLanguage)}</h1><p>${translateUiText("This account is not authorised to view lecturer feedback.",uiLanguage)}</p><button class="button button-secondary" data-action="signout">${translateUiText("Sign out",uiLanguage)}</button></section></main>`;
  if (adminAccessStatus === "error") return `<main class="admin-screen"><section class="admin-access-card"><span class="eyebrow">${translateUiText("Owner workspace",uiLanguage)}</span><h1>${translateUiText("We couldn't load feedback",uiLanguage)}</h1><p>${escapeHtml(adminFeedbackError || translateUiText("Please try again.",uiLanguage))}</p><button class="button button-primary" data-action="admin-refresh">${translateUiText("Try again",uiLanguage)}</button></section></main>`;
  const trend = adminOverview?.ai_generation_trend_30d || [];
  const maxGenerations = Math.max(1,...trend.map((item)=>Number(item.generations)||0));
  const chartWidth = 720, chartHeight = 210, chartLeft = 34, chartRight = 690, chartTop = 18, chartBottom = 168;
  const chartStep = trend.length > 1 ? (chartRight-chartLeft)/(trend.length-1) : 0;
  const chartPoints = trend.map((item,index)=>({x:chartLeft+index*chartStep,y:chartBottom-(Math.max(0,Number(item.generations)||0)/maxGenerations)*(chartBottom-chartTop),value:Number(item.generations)||0,day:item.day}));
  const chartLine = chartPoints.map((point)=>`${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(" ");
  const chartBars = chartPoints.map((point)=>`<rect x="${(point.x-4).toFixed(1)}" y="${point.y.toFixed(1)}" width="8" height="${Math.max(2,chartBottom-point.y).toFixed(1)}" rx="3" class="admin-chart-bar"><title>${escapeHtml(point.day)}: ${point.value} generations</title></rect>`).join("");
  const chartLabels = [0,7,14,21,29].filter((index)=>index<trend.length).map((index)=>`<text x="${chartPoints[index].x}" y="195" text-anchor="middle">${escapeHtml(trend[index].day.slice(5))}</text>`).join("");
  const taskRows = (adminOverview?.ai_generation_by_task_30d || []).slice(0,6).map((item)=>`<div class="admin-task-row"><span>${escapeHtml(item.task_type.replaceAll("_"," "))}</span><strong>${Number(item.generations).toLocaleString()}</strong></div>`).join("");
  return `<main class="admin-screen"><header class="admin-header"><div><span class="eyebrow">LECTURENEX · DAVONIUM TECHNOLOGIES</span><h1>${translateUiText("Owner workspace",uiLanguage)}</h1><p>${translateUiText("Platform activity and lecturer feedback, in one private place.",uiLanguage)}</p></div><div class="admin-header-actions"><span class="admin-count">${adminOverview?.feedback_new || 0} ${translateUiText("new feedback",uiLanguage)}</span><button class="button button-secondary" data-action="admin-refresh">${translateUiText("Refresh data",uiLanguage)}</button><button class="button button-secondary" data-action="signout">${translateUiText("Sign out",uiLanguage)}</button></div></header>
  <div class="admin-workspace-grid"><aside class="admin-sidebar" aria-label="${translateUiText("Owner workspace navigation",uiLanguage)}"><span class="eyebrow">${translateUiText("WORKSPACE",uiLanguage)}</span><a href="#admin-overview">${icon("workflow",17)} ${translateUiText("Overview",uiLanguage)}</a><a href="#admin-usage">${icon("workflow",17)} ${translateUiText("Usage analytics",uiLanguage)}</a><a href="#admin-feedback">${icon("mail",17)} ${translateUiText("Feedback inbox",uiLanguage)}<span>${adminOverview?.feedback_new || 0}</span></a></aside><div class="admin-main-column">
  <section id="admin-overview" class="admin-metric-grid" aria-label="${translateUiText("Platform overview",uiLanguage)}">${[["Registered accounts",adminOverview?.users_total || 0],["Courses created",adminOverview?.courses_total || 0],["Saved academic documents",adminOverview?.documents_total || 0],["AI generations",adminOverview?.ai_generations_total || 0],["AI generations · 7 days",adminOverview?.ai_generations_7d || 0],["Active academic workflows",adminOverview?.workflows_active || 0]].map(([label,value]) => `<article class="admin-metric-card"><span>${translateUiText(String(label),uiLanguage)}</span><strong>${Number(value).toLocaleString()}</strong></article>`).join("")}</section>
  <section id="admin-usage" class="admin-analytics-section"><div class="admin-section-heading"><div><span class="eyebrow">${translateUiText("PLATFORM USAGE",uiLanguage)}</span><h2>${translateUiText("Usage analytics",uiLanguage)}</h2><p>${translateUiText("Daily successful AI generations over the last 30 days.",uiLanguage)}</p></div><span class="admin-period-pill">${translateUiText("Last 30 days",uiLanguage)}</span></div>
  <div class="admin-usage-summary"><article><span>${translateUiText("Successful generations",uiLanguage)}</span><strong>${Number(trend.reduce((sum,item)=>sum+(Number(item.generations)||0),0)).toLocaleString()}</strong></article><article><span>${translateUiText("Tokens processed",uiLanguage)}</span><strong>${Number(adminOverview?.ai_tokens_total||0).toLocaleString()}</strong></article><article><span>${translateUiText("Estimated AI cost · 30 days",uiLanguage)}</span><strong>${Number(adminOverview?.ai_cost_estimate_usd_30d||0).toFixed(4)}</strong></article></div>
  <div class="admin-chart-card"><div class="admin-chart-heading"><div><h3>${translateUiText("AI generation activity",uiLanguage)}</h3><p>${translateUiText("Daily usage trend · successful requests",uiLanguage)}</p></div><span class="admin-chart-legend"><i></i>${translateUiText("Generations",uiLanguage)}</span></div>${trend.length ? `<div class="admin-chart-scroll"><svg class="admin-usage-chart" viewBox="0 0 ${chartWidth} ${chartHeight}" role="img" aria-label="${translateUiText("Daily successful AI generations over the last 30 days.",uiLanguage)}"><line x1="34" y1="168" x2="690" y2="168" class="admin-chart-axis"/><line x1="34" y1="93" x2="690" y2="93" class="admin-chart-gridline"/><line x1="34" y1="18" x2="690" y2="18" class="admin-chart-gridline"/>${chartBars}<polyline points="${chartLine}" class="admin-chart-line"/>${chartPoints.filter((_,index)=>index===0||index===trend.length-1||index%7===0).map((point)=>`<circle cx="${point.x}" cy="${point.y}" r="4" class="admin-chart-point"><title>${escapeHtml(point.day)}: ${point.value}</title></circle>`).join("")}${chartLabels}</svg></div>` : `<div class="admin-chart-empty">${translateUiText("No successful AI generations have been recorded in this period.",uiLanguage)}</div>`}</div>
  <div class="admin-task-card"><h3>${translateUiText("Usage by task",uiLanguage)}</h3>${taskRows || `<p>${translateUiText("No task usage recorded yet.",uiLanguage)}</p>`}</div></section>
  <section id="admin-feedback" class="admin-feedback-section"><div class="admin-section-heading"><div><span class="eyebrow">${translateUiText("LECTURER VOICE",uiLanguage)}</span><h2>${translateUiText("Feedback inbox",uiLanguage)}</h2><p>${adminOverview?.feedback_total || 0} ${translateUiText("submissions recorded",uiLanguage)} · ${adminOverview?.feedback_new || 0} ${translateUiText("awaiting review",uiLanguage)}</p></div></div><section class="admin-feedback-list" aria-label="${translateUiText("Submitted feedback",uiLanguage)}">${adminFeedbackRows.length ? adminFeedbackRows.map((item) => `<article class="admin-feedback-card"><div class="admin-feedback-top"><span class="admin-feedback-type">${escapeHtml(item.feedback_type.replaceAll("_"," "))}</span><time datetime="${escapeHtml(item.created_at)}">${escapeHtml(new Intl.DateTimeFormat(undefined,{dateStyle:"medium",timeStyle:"short"}).format(new Date(item.created_at)))}</time></div><h2>${escapeHtml(item.subject)}</h2><p class="admin-feedback-message">${escapeHtml(item.message)}</p><div class="admin-feedback-meta"><span>${item.rating === null ? translateUiText("No rating",uiLanguage) : `${translateUiText("Rating",uiLanguage)}: ${item.rating}/5`}</span><span>${translateUiText("Screen",uiLanguage)}: ${escapeHtml(item.page_key)}</span><span>${translateUiText("Status",uiLanguage)}: ${escapeHtml(item.status)}</span></div></article>`).join("") : `<div class="admin-empty"><span>${icon("inbox",30)}</span><h2>${translateUiText("No feedback yet",uiLanguage)}</h2><p>${translateUiText("New submissions will appear here after lecturers send feedback.",uiLanguage)}</p></div>`}</section></section>
  <footer class="admin-footer">${translateUiText("Private owner workspace · Aggregate platform metrics and feedback are visible only to the verified owner account.",uiLanguage)}</footer></div></div></main>`;
}

function homeView() {
  const name = profile?.preferred_name || profile?.full_name || "Lecturer";
  const currentPlanName = accountUsage.planKey === "pro" ? "Pro" : "Free";
  const visiblePlanKey = accountUsage.planKey || "free";
  const active = courses.filter((course) => course.is_active).length;
  const recent = documents.slice(0, 1);
  return `
    <section class="welcome-row">
      <div class="welcome-copy">
        <div class="welcome-greeting-row">
          <div class="welcome-greeting"><strong>${escapeHtml(lecturerGreeting(profile, uiLanguage))}</strong><span class="wave" aria-hidden="true">✦</span></div>
          <button type="button" class="plan-badge plan-${visiblePlanKey}" data-action="open-current-plan" aria-label="${translateUiText(`View your ${currentPlanName} plan`,uiLanguage)}"><span class="plan-medal" aria-hidden="true">${icon("award",13)}</span><span class="plan-badge-name">${translateUiText(`${currentPlanName} PLAN`,uiLanguage)}</span><span class="plan-badge-chevron">${icon("chevron",11)}</span></button>
        </div>
        <h2>Your academic work, <span>in one place.</span></h2>
        <p>Pick up where you left off or start something new.</p>
      </div>
      <div class="welcome-side-actions">
        <button type="button" class="button button-primary welcome-cta" data-page="create" data-guide-target="create">${icon("sparkles", 18)} Create with AI</button>
      </div>
    </section>
    ${welcomeCard()}
    <section class="stat-grid">
      <article class="stat-card"><div class="stat-top"><span>Active courses</span><span class="stat-icon blue">${icon("book", 18)}</span></div><strong>${active}</strong><small>Courses you're teaching</small></article>
      <article class="stat-card"><div class="stat-top"><span>Saved documents</span><span class="stat-icon violet">${icon("file", 18)}</span></div><strong>${documents.length}</strong><small>Your growing academic library</small></article>
      <article class="stat-card"><div class="stat-top"><span>Academic discipline</span><span class="stat-icon mint">${icon("graduation", 18)}</span></div><strong class="stat-discipline">${escapeHtml(profile?.primary_discipline || "Not set")}</strong><small>Your workspace context</small></article>
    </section>

    <section class="section-block">
      <div class="section-heading"><div><span class="eyebrow">YOUR TOOLS</span><h2>What would you like to work on?</h2></div></div>
      <div class="action-grid">
        <button type="button" class="action-card" data-action="quick-create" data-task="research_summary"><span class="action-icon mint">${icon("workflow", 18)}</span><strong>Build a complete teaching pack</strong><small>Research → lesson → notes → assessment → marking guide</small></button>
        <button type="button" class="action-card" data-action="quick-create" data-task="lesson_plan"><span class="action-icon amber"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg></span><strong>Plan a lesson</strong></button>
        <button type="button" class="action-card" data-action="quick-create" data-task="lecture_notes"><span class="action-icon blue"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/></svg></span><strong>Prepare lecture notes</strong></button>
        <button type="button" class="action-card" data-action="quick-create" data-task="exam_questions"><span class="action-icon green"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5h6a1.5 1.5 0 0 0-3-1 1.5 1.5 0 0 0-3 1ZM9 11h6M9 15h6"/></svg></span><strong>Create assessment</strong></button>
        </div>
    </section>
    <section class="section-block recent-section">
      <div class="section-heading"><div><span class="eyebrow">YOUR ACTIVITY</span><h2>Recently saved</h2></div><button type="button" class="button button-secondary button-small" data-page="library">View full library ${icon("arrow", 15)}</button></div>
      ${recent.length ? `<div class="document-list">${recent.map(documentRow).join("")}</div>` : emptyState("library", "Your library is ready", "Documents you create will be saved here so you can return to them anytime.", "create", "Create your first document")}
    </section>`;
}

function documentTypeLabel(documentType: string): string {
  return translateUiText(documentType.replaceAll("_", " "), uiLanguage);
}
function documentRow(document: AcademicDocument) {
  const type = documentTypeLabel(document.document_type);
  return `
    <button type="button" class="document-row" data-action="open-document" data-id="${document.id}">
      <span class="document-type-icon">${icon(document.document_type.includes("exam") || document.document_type.includes("assessment") ? "clipboard" : "file", 19)}</span>
      <span class="document-row-main"><strong>${escapeHtml(document.title)}</strong><small>${escapeHtml(type)} · ${dateLabel(document.created_at)}</small></span>
      <span class="document-status">${escapeHtml(document.status)}</span>
      ${icon("chevron", 17)}
    </button>`;
}

const COURSE_STARTERS: Record<string, string[]> = {
  "political science": [
    "Introduction to Political Science", "Political Theory", "Comparative Politics",
    "International Relations", "Nigerian Government and Politics",
    "Public Administration", "Public Policy", "Political Economy",
    "Research Methods in Political Science", "African Politics",
    "International Organisations", "Constitutional Government"
  ],
  economics: [
    "Principles of Economics", "Microeconomics", "Macroeconomics",
    "Development Economics", "Public Finance", "International Economics",
    "Econometrics", "Economic Policy", "Monetary Economics", "Research Methods"
  ],
  sociology: [
    "Introduction to Sociology", "Social Theory", "Research Methods",
    "Sociology of Development", "Political Sociology", "Social Institutions",
    "Gender and Society", "Urban Sociology", "Criminology", "Social Policy"
  ],
  "business administration": [
    "Principles of Management", "Business Communication", "Marketing Management",
    "Human Resource Management", "Organisational Behaviour", "Entrepreneurship",
    "Strategic Management", "Business Research Methods", "Operations Management"
  ],
  accounting: [
    "Financial Accounting", "Cost and Management Accounting", "Auditing",
    "Taxation", "Public Sector Accounting", "Financial Reporting",
    "Management Information Systems", "Corporate Finance"
  ],
  education: [
    "Foundations of Education", "Educational Psychology", "Curriculum Studies",
    "Educational Technology", "Assessment and Evaluation",
    "Classroom Management", "Educational Research Methods", "Instructional Design"
  ],
  "computer science": [
    "Introduction to Programming", "Data Structures and Algorithms",
    "Database Systems", "Computer Networks", "Software Engineering",
    "Operating Systems", "Web Development", "Artificial Intelligence",
    "Cybersecurity Fundamentals", "Human-Computer Interaction"
  ],
  law: [
    "Constitutional Law", "Contract Law", "Criminal Law",
    "Administrative Law", "Public International Law", "Jurisprudence",
    "Property Law", "Legal Research and Writing", "Law of Evidence"
  ],
  history: [
    "Introduction to History", "African History", "Nigerian History",
    "Historical Methods", "Modern World History", "Political History",
    "Historiography", "Social and Economic History"
  ],
  psychology: [
    "Introduction to Psychology", "Developmental Psychology",
    "Social Psychology", "Cognitive Psychology", "Research Methods",
    "Psychological Assessment", "Abnormal Psychology", "Learning and Behaviour"
  ],
  "mass communication": [
    "Introduction to Mass Communication", "News Writing and Reporting",
    "Media Ethics and Law", "Broadcast Journalism", "Public Relations",
    "Communication Theory", "Digital Media", "Media Research Methods"
  ],
};

function suggestedCourses(): string[] {
  const discipline = (profile?.primary_discipline || "").toLowerCase();
  const key = Object.keys(COURSE_STARTERS).find((item) => discipline.includes(item));
  const suggestions = key ? COURSE_STARTERS[key] : [
    "Introduction to " + (profile?.primary_discipline || "Your Discipline"),
    "Foundations and Core Concepts",
    "Research Methods",
    "Contemporary Issues and Debates",
    "Theory and Practice",
    "Applied Studies and Case Analysis",
    "Advanced Topics",
    "Seminar and Independent Study",
  ];
  const existing = new Set(courses.map((course) => course.title.trim().toLowerCase()));
  return suggestions.filter((title) => !existing.has(title.toLowerCase())).slice(0, 8);
}

function coursesView() {
  const suggestions = suggestedCourses();
  const courseLimitReached = courses.length >= accountUsage.maxCourses;
  const courseLimitAction = courseLimitReached
    ? `<button class="button button-secondary" type="button" disabled>${icon("lock",16)} ${translateUiText("Course limit reached", uiLanguage)}</button>`
    : `<button class="button button-primary" data-action="open-course-modal">${icon("plus",17)} Add a course</button>`;
  if (selectedCourseId) {
    const course = courses.find((item) => item.id === selectedCourseId);
    if (!course) return `<section class="course-desk-empty"><h2>Course workspace not found</h2><button class="button button-primary" data-action="back-to-courses">Back to My Courses</button></section>`;
    const courseDocs = documents.filter((doc) => doc.course_id === course.id);
    const groups = [
      { title:"Research briefs", types:["research_summary"], task:"research_summary", action:"Understand research" },
      { title:"Lesson plans", types:["lesson_plan"], task:"lesson_plan", action:"Plan a lesson" },
      { title:"Lecture notes", types:["lecture_notes"], task:"lecture_notes", action:"Prepare lecture notes" },
      { title:"Assessments", types:["exam_questions","marking_guide"], task:"exam_questions", action:"Create exam questions" },
      { title:"Other course documents", types:["course_outline"], task:"course_outline", action:"Create course outline" },
    ];
    return `
      <section class="course-desk">
        <button class="icon-button back-icon-button" data-action="back-to-courses" aria-label="Back to My Courses" title="Back to My Courses">${icon("arrow-left",18)}</button>
        <div class="course-desk-hero"><div><span class="eyebrow">${translateUiText("COURSE WORKSPACE",uiLanguage)} · ${escapeHtml(course.course_code || "COURSE")}</span><h2>${escapeHtml(course.title)}</h2><p>${escapeHtml(course.description || "Teaching resources and academic work for this course.")}</p><div class="course-desk-meta"><span>${escapeHtml(course.academic_level || "Academic level not set")}</span>${course.academic_year ? `<span>${escapeHtml(course.academic_year)}</span>` : ""}${course.semester ? `<span>${escapeHtml(course.semester)}</span>` : ""}</div></div><button class="button button-secondary" data-action="edit-course" data-id="${course.id}">Edit course details</button></div>
        ${course.course_outline ? `<details class="course-outline-panel"><summary>Course outline and learning outcomes</summary><div class="markdown-content">${markdownToHtml(course.course_outline)}</div></details>` : ""}
        <div class="course-desk-summary"><strong>${courseDocs.length}</strong><span>saved course documents</span></div>
        <div class="course-desk-groups">${groups.map(group => {const items=courseDocs.filter(doc=>group.types.includes(doc.document_type));return `<section class="course-desk-group"><div class="course-desk-group-heading"><h3>${group.title}</h3><span>${items.length}</span></div>${items.length ? `<div class="document-list">${items.map(documentRow).join("")}</div>` : `<p class="course-desk-no-docs">No saved items yet.</p>`}<button class="text-action" data-action="course-task" data-task="${group.task}" data-course-id="${course.id}">${group.action} ${icon("arrow",15)}</button></section>`;}).join("")}</div>
        
      </section>`;
  }
  const coursePages = Math.max(1, Math.ceil(courses.length / COURSE_PAGE_SIZE));
  coursePage = Math.min(coursePage, coursePages - 1);
  const visibleCourses = courses.slice(coursePage * COURSE_PAGE_SIZE, (coursePage + 1) * COURSE_PAGE_SIZE);
  return `
    <section class="page-intro-row"><div><span class="eyebrow">YOUR TEACHING</span><h2>Your courses</h2><p class="field-help">${courses.length} / ${accountUsage.maxCourses} ${translateUiText("courses",uiLanguage)}</p></div>${courseLimitAction}</section>
    ${courses.length ? `<div class="course-grid">${visibleCourses.map(course => `<article class="course-card"><div class="course-card-top"><span class="course-symbol">${icon("book",21)}</span><span class="course-active">${course.is_active?"Active":"Archived"}</span></div><div class="course-code">${escapeHtml(course.course_code||"COURSE")}</div><h3>${escapeHtml(course.title)}</h3><p>${escapeHtml(course.description||"Course teaching resources and academic work.")}</p><div class="course-meta"><span>${icon("graduation",15)} ${escapeHtml(course.academic_level||"Academic level not set")}</span><span>${documents.filter(doc=>doc.course_id===course.id).length} saved items</span></div><div class="course-card-actions"><button class="course-open" data-action="open-course" data-id="${course.id}">Open course workspace ${icon("arrow",15)}</button><button class="course-archive" data-action="edit-course" data-id="${course.id}">Edit</button><button class="course-archive" data-action="toggle-course" data-id="${course.id}">${course.is_active?"Archive":"Restore"}</button></div></article>`).join("")}</div>` : emptyState("book","Add your first course","Add a course to create a dedicated workspace for its academic work.","open-course-modal","Add a course")}
    ${courses.length > COURSE_PAGE_SIZE ? `<nav class="library-pagination" aria-label="Course pages"><span>${translateUiText("Page", uiLanguage)} ${coursePage + 1} ${translateUiText("of", uiLanguage)} ${coursePages}</span><div><button class="button button-secondary" type="button" data-action="course-page-prev" ${coursePage <= 0 ? "disabled" : ""}>Previous</button><button class="button button-secondary" type="button" data-action="course-page-next" ${coursePage + 1 >= coursePages ? "disabled" : ""}>Next</button></div></nav>` : ""}
    ${suggestions.length ? `<section class="section-block course-suggestions"><div class="section-heading"><div><span class="eyebrow">SUGGESTED STARTING POINTS</span><h2>${profile?.primary_discipline ? "Common courses in " + escapeHtml(profile.primary_discipline) : "Popular academic course templates"}</h2></div></div><div class="suggested-course-grid">${suggestions.map(title => `<button class="suggested-course" data-action="suggest-course" data-course-title="${escapeHtml(title)}"><span>${icon("book",18)}</span><strong>${escapeHtml(title)}</strong><em>Add course ${icon("arrow",14)}</em></button>`).join("")}</div></section>` : ""}
  `;
}

function sourceDocumentPicker(courseId: string, taskType: string) {
  const filters: Record<string,string[]> = {
    exam_questions:["lecture_notes"], marking_guide:["lecture_notes","exam_questions"],
    lesson_plan:["research_summary","course_outline","lecture_notes","lesson_plan"],
    lecture_notes:["research_summary","course_outline","lesson_plan","lecture_notes"],
    research_summary:["research_summary","course_outline","lecture_notes"],
    course_outline:["research_summary","course_outline"],
    presentation_deck:["research_summary","course_outline","lecture_notes"],
  };
  if (!courseId) return `<div class="source-document-panel" id="source-document-panel"><strong>Reuse saved course work</strong><p>Choose a course to select saved documents. Only selected documents will be sent.</p></div>`;
  const available=documents.filter(doc=>doc.course_id===courseId&&(filters[taskType]||[]).includes(doc.document_type));
  return `<div class="source-document-panel" id="source-document-panel"><div class="source-panel-heading"><strong>${taskType==="exam_questions"?"Select lecture notes for this assessment":"Select saved course documents to use"}</strong><span>OPTIONAL · UP TO 5</span></div><p>${taskType==="exam_questions"?"Only lecture notes from this course are shown. Questions will be grounded in your selections.":"Choose research briefs, lesson plans or lecture notes you want the assistant to use."}</p>${available.length ? `<div class="source-document-list">${available.map(doc=>`<label class="source-document-choice"><input type="checkbox" name="sourceDocumentIds" value="${doc.id}"><span><strong>${escapeHtml(doc.title)}</strong><small>${escapeHtml(doc.document_type.replaceAll("_"," "))} · ${dateLabel(doc.created_at)}</small></span></label>`).join("")}</div><div class="source-selection-count" aria-live="polite">Choose only relevant documents.</div>` : `<p class="source-empty">No matching saved documents exist in this course yet.</p>`}</div>`;
}
const taskOptions: Array<{ value: string; label: string; description: string }> = [
  { value: "research_summary", label: "Understand research", description: "Analyse research material you provide and preserve source honesty." },
  { value: "lesson_plan", label: "Plan a lesson or seminar", description: "Prepare a structured teaching session or seminar, with learning outcomes, discussion prompts, activities and follow-up work." },
  { value: "lecture_notes", label: "Prepare lecture notes", description: "Develop structured teaching notes using sources you select." },
  { value: "exam_questions", label: "Create assessment", description: "Prepare quizzes, tests, assignments or examination questions based on your teaching materials." },
  { value: "marking_guide", label: "Marking guide", description: "Define clear criteria and partial-credit guidance." },
  { value: "course_outline", label: "Course outline", description: "Organise course aims, outcomes and weekly topics." },
  { value: "presentation_deck", label: "Create a presentation", description: "Build an editable slide deck with lecturer presenter notes and a selected visual style." },
];

function proToolsHubView(): string {
  const isPremium = accountUsage.available && accountUsage.planKey === "pro";
  if (!isPremium) {
    return `<section class="page-intro-row"><div><span class="eyebrow">LECTURENEX</span><h2>${translateUiText("Academic Automation",uiLanguage)}</h2></div><button type="button" class="button button-secondary" data-action="close-pro-tools">${icon("arrow-left",16)} ${translateUiText("Back to Create",uiLanguage)}</button></section>
      <section class="academic-automation-workspace"><span class="academic-automation-lock">${icon("lock",20)}</span><strong>${translateUiText("Premium access required",uiLanguage)}</strong><p>${translateUiText("Your existing Free creation and export tools remain available.",uiLanguage)}</p><button type="button" class="button button-primary" data-action="view-plans">${translateUiText("View Premium plans",uiLanguage)} ${icon("arrow",14)}</button></section>`;
  }
  return `<section class="page-intro-row academic-automation-heading"><div><span class="eyebrow">LECTURENEX PREMIUM</span><h2>${translateUiText("Academic Automation",uiLanguage)}</h2><p>${translateUiText("One integrated workspace for exams, marking, course alignment and teaching workflows.",uiLanguage)}</p></div><button type="button" class="button button-secondary" data-action="close-pro-tools">${icon("arrow-left",16)} ${translateUiText("Back to Create",uiLanguage)}</button></section>
    <section class="academic-automation-workspace">
      <label class="field-label" for="academic-automation-task">${translateUiText("Choose an academic workflow",uiLanguage)}</label>
      <select id="academic-automation-task" class="form-control">
        <option value="exam_questions">${translateUiText("Examination and assessment production",uiLanguage)}</option>
        <option value="assessment_marking_studio">${translateUiText("Marking and feedback",uiLanguage)}</option>
        <option value="course_alignment_checker">${translateUiText("Course alignment review",uiLanguage)}</option>
        <option value="course_to_class_workflow">${translateUiText("Build a course-to-class teaching sequence",uiLanguage)}</option>
        <option value="lecture_notes">${translateUiText("Lecture notes and teaching packs",uiLanguage)}</option>
        <option value="research_summary">${translateUiText("Research-to-teaching",uiLanguage)}</option>
        <option value="course_outline">${translateUiText("Course outline and teaching plan",uiLanguage)}</option>
        <option value="presentation_deck">${translateUiText("Presentation deck",uiLanguage)}</option>
      </select>
      <p class="field-help">${translateUiText("All workflows use the same course context, saved materials and review-first academic workspace.",uiLanguage)}</p>
      <div class="academic-automation-actions"><button type="button" class="button button-primary" data-action="start-academic-automation">${translateUiText("Start selected workflow",uiLanguage)} ${icon("arrow-right",15)}</button></div>
    </section>`;
}

function specialistTourMarkup(tool: "assessment_marking_studio" | "course_alignment_checker" | "course_to_class_workflow"): string {
  const steps = tool === "assessment_marking_studio" ? [
    { target: ".pro-tool-intro", title: "Your marking workspace", body: "Provide the official question, the lecturer-approved rubric and the student's work. The report will keep the three sources distinct.", glyph: "shield-check" },
    { target: "#courseId", title: "Choose the course", body: "Select a course to keep this work connected to your workspace. You can continue without one.", glyph: "book" },
    { target: "#studioAssessmentBrief", title: "Assessment brief or question", body: "Paste the exact assessment question, instructions and any stated mark allocation.", glyph: "file-text" },
    { target: "#studioMarkingRubric", title: "Lecturer-approved marking rubric", body: "List each criterion, its maximum marks and the standard expected for each level.", glyph: "list-checks" },
    { target: "#studioStudentSubmission", title: "Student submission", body: "Paste the student's answer or submission. Remove names, student numbers and contact details first.", glyph: "file-check" },
    { target: ".generate-button", title: "Generate and review", body: "Review every criterion, mark and feedback suggestion before using or sharing the result.", glyph: "check" },
  ] : tool === "course_alignment_checker" ? [
    { target: ".pro-tool-intro", title: "Your alignment workspace", body: "Review alignment between course outcomes, teaching content and assessment coverage; identify gaps and improvement opportunities.", glyph: "shield-check" },
    { target: "#courseId", title: "Choose the course", body: "Select an existing course to keep the review connected to your workspace.", glyph: "book" },
    { target: "#studioCourseSpecification", title: "Course specification or description", body: "Paste the approved course description, aims, level and credit or contact-hour details.", glyph: "file-text" },
    { target: "#studioCourseOutcomes", title: "Course learning outcomes", body: "List the approved learning outcomes, preferably one outcome per line.", glyph: "target" },
    { target: "#studioCourseTeaching", title: "Weekly topics and teaching activities", body: "Add weekly topics, learning activities, practicals, seminars or other teaching coverage.", glyph: "book-open" },
    { target: "#studioCourseAssessment", title: "Assessment methods and weighting", body: "List assignments, tests, projects, examinations and their mark or percentage weighting.", glyph: "clipboard-check" },
    { target: ".generate-button", title: "Review the findings", body: "Inspect the evidence and gaps in the report, then decide which improvements to adopt.", glyph: "check" },
  ] : [
    { target: ".create-heading", title: "Course-to-Class Workflow", body: "Start with the course outline, then continue through lesson plans, lecture notes, exam questions and the marking guide.", glyph: "workflow" },
    { target: "#taskType", title: "I want to create", body: "Start with the course outline.", glyph: "list-checks" },
    { target: "#courseId", title: "Choose the course", body: "Select the course that will anchor the teaching sequence.", glyph: "book" },
    { target: "#source-document-panel-slot", title: "Select source materials", body: "Add the course syllabus and relevant materials from your library.", glyph: "folder-open" },
    { target: "#topic", title: "Topic or subject", body: "Enter the course title or subject area.", glyph: "book-open" },
    { target: ".generate-button", title: "Generate and review", body: "Review each output before moving to the next stage of the teaching sequence.", glyph: "check" },
  ];
  specialistTourTotalSteps = steps.length;
  const step = steps[Math.min(specialistTourStep, steps.length - 1)];
  return '<aside class="specialist-tour-card" role="dialog" aria-modal="false" aria-labelledby="specialist-tour-title" data-tour-target="' + step.target + '">' +
    '<div class="specialist-tour-top"><span>' + translateUiText("YOUR PRO TOOL GUIDE", uiLanguage) + ' · ' + (specialistTourStep + 1) + ' / ' + steps.length + '</span><button type="button" data-action="specialist-tour-skip">' + translateUiText("Skip", uiLanguage) + '</button></div>' +
    '<div class="specialist-tour-progress" style="grid-template-columns:repeat(' + steps.length + ',1fr)">' + steps.map((_, index) => '<span class="' + (index === specialistTourStep ? 'is-active' : '') + '"></span>').join('') + '</div>' +
    '<div class="specialist-tour-body"><span class="specialist-tour-illustration">' + icon(step.glyph, 24) + '</span><div><h3 id="specialist-tour-title">' + translateUiText(step.title, uiLanguage) + '</h3><p>' + translateUiText(step.body, uiLanguage) + '</p></div></div>' +
    '<div class="specialist-tour-actions"><button type="button" class="button button-secondary" data-action="specialist-tour-prev" ' + (specialistTourStep === 0 ? 'disabled' : '') + '>' + translateUiText("Previous", uiLanguage) + '</button><button type="button" class="button button-primary" data-action="specialist-tour-next">' + translateUiText(specialistTourStep === steps.length - 1 ? "Finish guide" : "Next", uiLanguage) + ' ' + icon("arrow", 14) + '</button></div></aside>';
}

function positionSpecialistTour(): void {
  app?.querySelectorAll(".specialist-tour-target").forEach((element) => element.classList.remove("specialist-tour-target"));
  const card = app?.querySelector<HTMLElement>(".specialist-tour-card");
  if (!card) return;
  const selector = card.dataset.tourTarget;
  const target = selector ? app?.querySelector<HTMLElement>(selector) : null;
  if (target) { target.classList.add("specialist-tour-target"); target.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
}

function createView() {
  if (createProToolsHub) return proToolsHubView();
  const query = new URLSearchParams(location.hash.split("?")[1] || "");
  const hasResolvedPlan = accountUsage.available;
  const maxQuestionCount = hasResolvedPlan ? accountUsage.maxExamQuestions : 100;
  const questionCountOptions = [3, 5, 10, 20, 30, 50, 75, 100];
  const maxSlideCount = hasResolvedPlan ? accountUsage.maxPresentationSlides : 30;
  const hasProAccess = accountUsage.available && accountUsage.planKey === "pro";
  const slideCountOptions = [5, 8, 10, 15, 30];
  const defaultSlideCount = maxSlideCount >= 8 ? 8 : 5;
  const toolPresetValue = query.get("tool") || createToolPreset;
  const toolPreset = toolPresetValue === "assessment_marking_studio" || toolPresetValue === "course_alignment_checker" ? toolPresetValue : null;
  const activeTourTool = toolPreset || (proCourseWorkflowMode ? "course_to_class_workflow" : null);
  if (activeTourTool && currentUser && hasProAccess) {
    const tourKey = "lecturenex:specialist-tour:v1:" + currentUser.id + ":" + activeTourTool;
    specialistTourTool = activeTourTool;
    if (localStorage.getItem(tourKey) !== "1" && !specialistTourOpen) {
      specialistTourOpen = true;
      specialistTourStep = 0;
    }
  } else if (!activeTourTool) {
    specialistTourOpen = false;
    specialistTourTool = null;
  }
  const preselected = query.get("task") || createTaskPreset || (toolPreset === "assessment_marking_studio" ? "marking_guide" : toolPreset === "course_alignment_checker" ? "course_outline" : null);
  const preselectedCourseId = query.get("course") || createCoursePresetId || "";
  const chosen = taskOptions.find((item) => item.value === preselected)?.value || "lecture_notes";
  const toolTitle = toolPreset === "assessment_marking_studio" ? translateUiText("Assessment Marking Studio", uiLanguage) : toolPreset === "course_alignment_checker" ? translateUiText("Course Alignment Checker", uiLanguage) : "";
  const toolDescription = toolPreset === "assessment_marking_studio" ? translateUiText("Evaluate a student submission against your marking criteria, award criterion-level marks and prepare actionable feedback.", uiLanguage) : toolPreset === "course_alignment_checker" ? translateUiText("Review alignment between course outcomes, teaching content and assessment coverage; identify gaps and improvement opportunities.", uiLanguage) : "";
  const nextWorkflowSteps: Record<string,{task:string;label:string}> = {
    research_summary:{task:"lesson_plan",label:"Continue to lesson plan"},
    course_outline:{task:"lesson_plan",label:"Create a lesson plan"},
    lesson_plan:{task:"lecture_notes",label:"Continue to lecture notes"},
    lecture_notes:{task:"exam_questions",label:"Create exam questions"},
    exam_questions:{task:"marking_guide",label:"Create marking guide"},
  };
  const nextWorkflowAction = generatedTask ? nextWorkflowSteps[generatedTask] : null;
  return `
    <section class="create-layout">
      <div class="create-main-card">
        ${workflowSourceText ? renderAcademicWorkflowProgress(chosen, workflowSourceTitle, { icon, escapeHtml }) : ""}
        ${!toolPreset && !proCourseWorkflowMode ? `
        <button type="button" class="academic-automation-entry ${!hasResolvedPlan ? "is-checking" : hasProAccess ? "is-unlocked" : "is-locked"}" data-action="${!hasResolvedPlan ? "" : hasProAccess ? "open-pro-tools" : "view-plans"}" ${!hasResolvedPlan ? "disabled aria-disabled=\"true\"" : ""} aria-label="${translateUiText("Academic Automation",uiLanguage)}">
          <span class="academic-automation-entry-icon">${icon(hasProAccess ? "sparkles" : "lock",17)}</span>
          <span class="academic-automation-entry-copy"><strong>${translateUiText("Academic Automation",uiLanguage)}</strong><small>${translateUiText("One integrated workspace for exams, marking, course alignment and teaching workflows.",uiLanguage)}</small></span>
          <span class="academic-automation-entry-state">${!hasResolvedPlan ? translateUiText("Checking plan access…",uiLanguage) : hasProAccess ? translateUiText("Open workspace",uiLanguage) : translateUiText("Premium · Locked",uiLanguage)} ${icon("arrow-right",14)}</span>
        </button>` : toolPreset || proCourseWorkflowMode ? `<div class="create-specialist-switch"><button type="button" class="button button-secondary" data-action="clear-pro-tool">${icon("arrow-left",15)} ${translateUiText("Back to all Create tools", uiLanguage)}</button><button type="button" class="button button-secondary" data-action="specialist-tour-replay">${icon("info",15)} ${translateUiText("Replay guide",uiLanguage)}</button></div>` : ""}
        <div class="create-heading"><span class="ai-badge">${icon("sparkles", 15)} ACADEMIC WORK ENGINE</span><h2>What are you working on?</h2><p>Choose a task, add your topic and create a draft to review.</p></div>
        <form id="generate-form" class="form-stack">
          ${toolPreset ? `<input type="hidden" name="toolKey" value="${toolPreset}"/><section class="pro-tool-intro"><span class="eyebrow">${translateUiText("PREMIUM SPECIALIST WORKSPACE", uiLanguage)}</span><h3>${toolTitle}</h3><p>${toolDescription}</p><span class="pro-tool-access-note">${icon("shield-check",14)} ${translateUiText("Premium account access is verified securely when the task starts.", uiLanguage)}</span></section>` : ""}
          ${workflowSourceText ? `<input type="hidden" name="sourceText" value="${escapeHtml(workflowSourceText)}"/>` : ""}
          ${toolPreset ? `<input type="hidden" name="taskType" value="${chosen}"/>` : `<label class="field-label" for="taskType">I want to create</label>
          <select id="taskType" name="taskType" class="form-control task-select">
            ${taskOptions.map((task) => `<option value="${task.value}" ${task.value === chosen ? "selected" : ""}>${task.label}</option>`).join("")}
          </select>
          <div class="task-hint" id="task-hint">${taskOptions.find((task) => task.value === chosen)?.description}</div>`}
          <div class="field-row">
            <div class="field-grow"><label class="field-label" for="courseId">Course <span class="optional">Optional</span></label><select id="courseId" name="courseId" class="form-control"><option value="">Choose a course (or continue without one)</option>${courses.map((course) => `<option value="${course.id}" ${course.id===preselectedCourseId?"selected":""}>${escapeHtml(course.course_code ? course.course_code + " — " : "")}${escapeHtml(course.title)}</option>`).join("")}</select></div>
            <div class="field-grow"><label class="field-label" for="academicLevel">Student level</label><select id="academicLevel" name="academicLevel" class="form-control">${ACADEMIC_LEVELS.map((level) => `<option ${level === "Undergraduate — Year 1" ? "selected" : ""}>${escapeHtml(level)}</option>`).join("")}</select></div>
          </div>
          <div id="source-document-panel-slot">${sourceDocumentPicker(preselectedCourseId,chosen)}</div>
          <label class="field-label" for="topic">Topic or subject</label>
          <input id="topic" name="topic" class="form-control" required maxlength="250" value="${escapeHtml(workflowSourceTitle)}" placeholder="e.g. The Social Contract Theory" />
          <div class="field-row">
            <div class="field-grow"><label class="field-label" for="preferredLanguage">Language of generated content</label>${aiLanguageSelect("preferredLanguage", "preferredLanguage", profile?.preferred_language || "en")}<span class="field-help" id="generation-language-help">English is included with every plan. Other AI generation languages are available with Premium.</span><div class="generation-language-upgrade" id="generation-language-upgrade" hidden role="status"><div class="generation-language-lock">${icon("lock",18)}</div><div><strong>Unlock multilingual AI generation</strong><p>Choose English on Free, or view Premium to unlock the other generation languages for lesson plans, lecture notes, assessments and every academic task.</p><button type="button" class="button button-secondary" data-action="view-plans">View Premium plans ${icon("arrow",14)}</button></div></div></div>
            <div class="field-grow"><label class="field-label" for="depth">Level of detail</label><select id="depth" name="depth" class="form-control"><option value="standard">Standard</option><option value="detailed">Detailed</option><option value="concise">Concise</option></select></div>
            <div class="field-grow">${toolPreset ? '<input type="hidden" name="documentEdition" value="lecturer"/>' : ""}<label class="field-label" for="documentEdition">Document edition</label><select id="documentEdition" name="${toolPreset ? "documentEditionDisplay" : "documentEdition"}" class="form-control" ${toolPreset ? "disabled" : ""}><option value="student" ${toolPreset ? "" : "selected"}>Student Edition</option><option value="lecturer" ${toolPreset ? "selected" : ""}>Lecturer Edition</option></select><span class="field-help">${toolPreset ? translateUiText("Specialist reports are prepared for lecturer review.", uiLanguage) : "Student Edition keeps private lecturer notes and answer guidance out of student handouts. Lecturer Edition includes teaching guidance."}</span></div><div class="field-grow"><label class="field-label" for="targetAudience">Who is it for?</label><input id="targetAudience" name="targetAudience" class="form-control" placeholder="e.g. Year 2 students" /></div>
          </div>
          <div class="conditional-fields" id="exam-fields" ${chosen === "exam_questions" ? "" : "hidden"}>
            <div class="field-row">
              <div class="field-grow"><label class="field-label" for="questionCount">Number of questions</label><select class="form-control" id="questionCount" name="questionCount" ${!hasResolvedPlan ? "disabled" : ""}>${questionCountOptions.map((count) => `<option value="${count}" ${count > maxQuestionCount ? "disabled" : ""} ${count === Math.min(5, maxQuestionCount) ? "selected" : ""}>${count > maxQuestionCount ? "🔒 " : ""}${translateUiText(`${count} questions`, uiLanguage)}${count > maxQuestionCount ? ` · Premium` : ""}</option>`).join("")}</select><span class="field-help">${translateUiText(`${hasResolvedPlan ? `Your plan allows up to ${maxQuestionCount} questions per paper.` : "Checking your plan…"}`, uiLanguage)}</span></div>
              <div class="field-grow"><label class="field-label" for="totalMarks">Total marks</label><input class="form-control" type="number" id="totalMarks" name="totalMarks" min="1" max="500" step="1" value="100" required/><span class="field-help">The assessment and marking guide will add up to this total.</span></div>
            </div>
            <div class="field-row"><div class="field-grow"><label class="field-label" for="difficulty">Difficulty</label><select class="form-control" id="difficulty" name="difficulty"><option value="intermediate">Intermediate</option><option value="introductory">Introductory</option><option value="advanced">Advanced</option><option value="mixed">Mixed</option></select></div></div>
            <label class="field-label" for="learningOutcomes">Course learning outcomes <span class="optional">Recommended</span></label>
            <textarea class="form-control textarea" id="learningOutcomes" name="learningOutcomes" rows="3" maxlength="1600" placeholder="Enter one approved course learning outcome per line.\nExample: Analyse how public institutions shape policy decisions."></textarea>
            <span class="field-help">LECTURENEX will map each question to the outcomes you provide. These are your course outcomes, not AI-invented institutional standards.</span>
            <div class="field-row">
              <div class="field-grow"><label class="field-label" for="bloomFocus">Cognitive focus</label><select class="form-control" id="bloomFocus" name="bloomFocus"><option value="balanced">Balanced across levels</option><option value="remember_understand">Remember and understand</option><option value="apply_analyse">Apply and analyse</option><option value="evaluate_create">Evaluate and create</option><option value="higher_order">Emphasise higher-order thinking</option></select></div>
            </div>
            <label class="field-label">Question formats</label><div class="choice-row"><label class="check-choice"><input type="checkbox" name="questionTypes" value="essay" checked> Essay</label><label class="check-choice"><input type="checkbox" name="questionTypes" value="short_answer" checked> Short answer</label><label class="check-choice"><input type="checkbox" name="questionTypes" value="multiple_choice"> Multiple choice</label></div>
          </div>
          <div class="conditional-fields" id="lesson-fields" ${chosen === "lesson_plan" ? "" : "hidden"}><label class="field-label" for="durationMinutes">Lesson duration</label><select class="form-control" id="durationMinutes" name="durationMinutes"><option value="45">45 minutes</option><option value="60" selected>60 minutes</option><option value="90">90 minutes</option><option value="120">2 hours</option></select></div>
          <div class="conditional-fields" id="research-fields" ${chosen === "research_summary" ? "" : "hidden"}><label class="field-label" for="sourceText">Research text to analyse</label><textarea class="form-control textarea" id="sourceText" name="sourceText" rows="6" placeholder="Paste an abstract, article excerpt or research notes here. Use material you are permitted to share."></textarea><span class="field-help">At least 100 characters. LECTURENEX analyses what you provide; it does not invent citations.</span></div>
          <div class="conditional-fields" id="presentation-fields" ${chosen === "presentation_deck" ? "" : "hidden"}><div class="field-row"><div class="field-grow"><label class="field-label" for="slideCount">Number of slides</label><select class="form-control" id="slideCount" name="slideCount" ${!hasResolvedPlan ? "disabled" : ""}>${slideCountOptions.map((count) => `<option value="${count}" ${count > maxSlideCount ? "disabled" : ""} ${count === defaultSlideCount ? "selected" : ""}>${count > maxSlideCount ? "🔒 " : ""}${translateUiText(`${count} slides`, uiLanguage)}${count > maxSlideCount ? ` · Premium` : ""}</option>`).join("")}</select><span class="field-help">${translateUiText(`${hasResolvedPlan ? `Your current plan allows up to ${maxSlideCount} slides. 🔒 marks options on a higher plan.` : "Checking your plan…"}`, uiLanguage)}</span></div><div class="field-grow"><label class="field-label" for="presentationStyle">Presentation style</label><select class="form-control" id="presentationStyle" name="presentationStyle"><option value="classic">University professional</option><option value="minimal">Minimal and clean</option><option value="vibrant">Visual and engaging</option></select></div></div><p class="field-help">Each slide includes lecturer-facing presenter notes in the editable PowerPoint. Your institution and lecturer details are added from your academic profile.</p></div>
          ${toolPreset === "assessment_marking_studio" ? `
          <section class="studio-input-stack" aria-labelledby="studio-assessment-inputs">
            <div class="studio-input-heading"><span class="eyebrow">${translateUiText("ASSESSMENT REVIEW INPUTS", uiLanguage)}</span><h3 id="studio-assessment-inputs">${translateUiText("Prepare a marking review", uiLanguage)}</h3><p>${translateUiText("Provide the official question, the lecturer-approved rubric and the student's work. The report will keep the three sources distinct.", uiLanguage)}</p></div>
            <label class="field-label" for="studioAssessmentBrief">${translateUiText("Assessment brief or question", uiLanguage)} <span class="optional">${translateUiText("Required", uiLanguage)}</span></label>
            <textarea id="studioAssessmentBrief" name="studioAssessmentBrief" class="form-control textarea" rows="3" maxlength="5000" required placeholder="${translateUiText("Paste the exact assessment question, instructions and any stated mark allocation.", uiLanguage)}"></textarea>
            <label class="field-label" for="studioMarkingRubric">${translateUiText("Lecturer-approved marking rubric", uiLanguage)} <span class="optional">${translateUiText("Required", uiLanguage)}</span></label>
            <textarea id="studioMarkingRubric" name="studioMarkingRubric" class="form-control textarea" rows="4" maxlength="5000" required placeholder="${translateUiText("List each criterion, its maximum marks and the standard expected for each level.", uiLanguage)}"></textarea>
            <label class="field-label" for="studioStudentSubmission">${translateUiText("Student submission", uiLanguage)} <span class="optional">${translateUiText("Required · remove identifying details", uiLanguage)}</span></label>
            <textarea id="studioStudentSubmission" name="studioStudentSubmission" class="form-control textarea" rows="7" maxlength="10000" required placeholder="${translateUiText("Paste the student's answer or submission. Remove names, student numbers and contact details first.", uiLanguage)}"></textarea>
            <input type="hidden" name="extraContext" value=""/>
          </section>` : toolPreset === "course_alignment_checker" ? `
          <section class="studio-input-stack" aria-labelledby="studio-course-inputs">
            <div class="studio-input-heading"><span class="eyebrow">${translateUiText("COURSE ALIGNMENT INPUTS", uiLanguage)}</span><h3 id="studio-course-inputs">${translateUiText("Build a course alignment audit", uiLanguage)}</h3><p>${translateUiText("Use the approved course information so the audit can trace every finding back to evidence.", uiLanguage)}</p></div>
            <label class="field-label" for="studioCourseSpecification">${translateUiText("Course specification or description", uiLanguage)} <span class="optional">${translateUiText("Required", uiLanguage)}</span></label>
            <textarea id="studioCourseSpecification" name="studioCourseSpecification" class="form-control textarea" rows="3" maxlength="3000" required placeholder="${translateUiText("Paste the approved course description, aims, level and credit or contact-hour details.", uiLanguage)}"></textarea>
            <label class="field-label" for="studioCourseOutcomes">${translateUiText("Course learning outcomes", uiLanguage)} <span class="optional">${translateUiText("Required", uiLanguage)}</span></label>
            <textarea id="studioCourseOutcomes" name="studioCourseOutcomes" class="form-control textarea" rows="4" maxlength="3000" required placeholder="${translateUiText("List the approved learning outcomes, preferably one outcome per line.", uiLanguage)}"></textarea>
            <label class="field-label" for="studioCourseTeaching">${translateUiText("Weekly topics and teaching activities", uiLanguage)} <span class="optional">${translateUiText("Required", uiLanguage)}</span></label>
            <textarea id="studioCourseTeaching" name="studioCourseTeaching" class="form-control textarea" rows="4" maxlength="3000" required placeholder="${translateUiText("Add weekly topics, learning activities, practicals, seminars or other teaching coverage.", uiLanguage)}"></textarea>
            <label class="field-label" for="studioCourseAssessment">${translateUiText("Assessment methods and weighting", uiLanguage)} <span class="optional">${translateUiText("Required", uiLanguage)}</span></label>
            <textarea id="studioCourseAssessment" name="studioCourseAssessment" class="form-control textarea" rows="4" maxlength="3000" required placeholder="${translateUiText("List assignments, tests, projects, examinations and their mark or percentage weighting.", uiLanguage)}"></textarea>
            <input type="hidden" name="extraContext" value=""/>
          </section>` : `
          <label class="field-label" for="extraContext">Anything else to consider <span class="optional">Optional</span></label>
          <textarea id="extraContext" name="extraContext" class="form-control textarea" rows="3" maxlength="2500" placeholder="Add teaching preferences, examples, course expectations or other helpful context..."></textarea>`}
          <div class="generate-footer"><span class="privacy-inline">${icon("lock", 15)} ${toolPreset === "assessment_marking_studio" ? translateUiText("Student submissions are excluded from offline drafts; reports are saved privately.", uiLanguage) : toolPreset === "course_alignment_checker" ? translateUiText("Course source materials are excluded from offline drafts; reports are saved privately.", uiLanguage) : translateUiText("Completed work is saved to your private library.", uiLanguage)}</span><div class="generate-actions">${toolPreset ? "" : `<button class="button button-secondary" type="button" data-action="save-offline-task">${icon("save",16)} Save task offline</button>`}<button class="button button-primary generate-button" type="submit" ${busy || offlineAccess || !navigator.onLine ? "disabled" : ""}>${busy ? '<span class="spinner"></span> Preparing…' : icon("sparkles", 17) + " Generate academic work"}</button></div></div>

        </form>
      </div>
    </section>
    ${hasProAccess && specialistTourOpen && specialistTourTool ? specialistTourMarkup(specialistTourTool) : ""}
    ${generatedDocument && generatedResultVisible ? `
      <div class="generated-result-backdrop" id="generated-result" role="presentation"><section class="generated-panel generated-compact-card generated-result-dialog" role="dialog" aria-modal="true" aria-labelledby="generated-result-title" aria-describedby="generated-result-description">
        <button type="button" class="generated-result-dismiss" data-action="dismiss-generated" aria-label="Cancel" title="Cancel">${icon("close",15)}<span>Cancel</span></button>
        <span class="generated-saved-icon">${icon("check",21)}</span><div class="generated-compact-copy"><span class="eyebrow">SAVED AUTOMATICALLY TO MY LIBRARY</span><h2 id="generated-result-title">${escapeHtml(generatedDocument.title)}</h2><p id="generated-result-description">Your academic document is ready and safely saved. Open it now to review, edit or export it. You can close this message and find it later in My Library.</p></div>
        <div class="generated-compact-actions">${nextWorkflowAction ? `<button class="button button-secondary" type="button" data-action="workflow-next" data-task="${nextWorkflowAction.task}">${nextWorkflowAction.label}</button>` : ""}<button class="button button-primary" type="button" data-action="open-generated">Open document in My Library ${icon("arrow",15)}</button></div>
      </section></div>
    ` : ""}
    `;
}

function sourceDocumentsView(doc: AcademicDocument) {
  const metadata = doc.document_metadata || {};
  const sources = Array.isArray(metadata.source_documents) ? metadata.source_documents.filter((source): source is { id: string; title: string; document_type: string } =>
    !!source && typeof source === "object" &&
    typeof (source as Record<string, unknown>).id === "string" &&
    typeof (source as Record<string, unknown>).title === "string" &&
    typeof (source as Record<string, unknown>).document_type === "string") : [];
  if (!sources.length) return "";
  return `<section class="document-sources"><h3>Course materials used</h3><p>This draft was prepared using documents selected from the same course:</p><ul>${sources.map((source) => `<li><strong>${escapeHtml(source.title)}</strong><span>${escapeHtml(documentTypeLabel(source.document_type))}</span></li>`).join("")}</ul></section>`;
}

function libraryView() {
  if (selectedDocument) {
    return `
      <section class="document-detail">
        <div class="detail-toolbar"><button class="icon-button back-icon-button" type="button" data-action="back-library" aria-label="Back to library" title="Back to library">${icon("arrow-left", 18)}</button><div class="detail-toolbar-actions"><details class="document-actions-menu"><summary tabindex="0" aria-label="More document actions" title="More actions">${icon("more-horizontal", 21)}</summary><div class="document-actions-popover" role="menu" aria-label="Document actions"><button type="button" role="menuitem" data-action="edit-document" ${offlineAccess || !navigator.onLine || editingDocument ? "disabled" : ""}>${icon("notebook-pen", 16)} Edit</button><button type="button" role="menuitem" data-action="delete-document" class="danger-menu-item" ${offlineAccess || !navigator.onLine || editingDocument ? "disabled" : ""}>${icon("trash-2", 16)} Delete</button><button type="button" role="menuitem" data-action="download-document">${icon("download", 16)} Export and download</button></div></details></div></div>
        <div class="document-detail-header"><span class="eyebrow">${escapeHtml(documentTypeLabel(selectedDocument.document_type))} · ${dateLabel(selectedDocument.created_at)}</span><h2>${escapeHtml(selectedDocument.title)}</h2><span class="saved-pill">${icon("check", 14)} Saved to My Library</span></div>
        ${!editingDocument ? (() => { const nextSteps: Record<string,{task:string;heading:string;copy:string;label:string}> = { research_summary:{task:"lesson_plan",heading:"Continue your research",copy:"Turn this saved research into a structured lesson plan.",label:"Create lesson plan"}, course_outline:{task:"lesson_plan",heading:"Build from this course outline",copy:"Use this outline to prepare a structured lesson plan.",label:"Create lesson plan"}, lesson_plan:{task:"lecture_notes",heading:"Continue your teaching workflow",copy:"Expand this lesson plan into detailed lecture notes.",label:"Create lecture notes"}, lecture_notes:{task:"exam_questions",heading:"Prepare an assessment",copy:"Build assessment questions from these lecture notes.",label:"Create assessment"}, exam_questions:{task:"marking_guide",heading:"Complete the assessment",copy:"Prepare a structured marking guide for this assessment.",label:"Create marking guide"} }; const next = nextSteps[selectedDocument.document_type]; return next ? `<section class="research-follow-on"><div><strong>${next.heading}</strong><p>${next.copy}</p></div><button type="button" class="button button-primary" data-action="workflow-next" data-task="${next.task}">${icon("sparkles",16)} ${next.label}</button></section>` : ""; })() : ""}
        ${editingDocument ? `<form id="document-edit-form" class="document-edit-form"><label class="field-label" for="edit-document-title">Document title</label><input class="form-control" id="edit-document-title" name="title" required maxlength="180" value="${escapeHtml(selectedDocument.title)}"/><label class="field-label" for="edit-document-content">Your document</label><textarea class="form-control textarea document-editor" id="edit-document-content" name="content_markdown" required rows="20">${escapeHtml(selectedDocument.content_markdown)}</textarea><p class="field-help">You can edit the text and headings. Use Markdown headings with # and ## if you want to keep a clear structure.</p><div class="modal-actions"><button type="button" class="button button-secondary" data-action="cancel-document-edit">Cancel</button><button type="submit" class="button button-primary" ${busy ? "disabled" : ""}>${busy ? "Saving…" : "Save changes"}</button></div></form>` : `<article class="markdown-content document-reading" dir="auto">${markdownToHtml(selectedDocument.content_markdown)}</article>${sourceDocumentsView(selectedDocument)}`}
      </section>`;
  }
  const libraryPages = Math.max(1, Math.ceil(libraryTotal / LIBRARY_PAGE_SIZE));
  return `
    <section class="page-intro-row"><div><span class="eyebrow">YOUR ACADEMIC WORK</span><h2>Everything you've saved</h2><p>Return to a teaching document or continue developing an idea.</p></div><button class="button button-primary" data-page="create">${icon("plus", 17)} Create something</button></section>
    <div class="library-toolbar"><div class="search-box">${icon("search", 17)}<input id="library-search" type="search" value="${escapeHtml(librarySearchQuery)}" placeholder="Search your saved work..." aria-label="Search documents"></div><span class="result-count">${libraryTotal} ${libraryTotal === 1 ? "document" : "documents"}</span></div>
    <div id="library-list">${documents.length ? `<div class="document-list library-list">${documents.map(documentRow).join("")}</div>` : librarySearchQuery ? '<div class="empty-search">No saved work matches that search.</div>' : emptyState("library", "Your library is empty", "When you create lecture notes, plans or assessments, they will be saved here.", "create", "Create your first document")}</div>
    ${libraryTotal > LIBRARY_PAGE_SIZE ? `<nav class="library-pagination" aria-label="Library pages"><span>${translateUiText("Page", uiLanguage)} ${libraryPage + 1} ${translateUiText("of", uiLanguage)} ${libraryPages}</span><div><button class="button button-secondary" type="button" data-action="library-page-prev" ${libraryPage <= 0 ? "disabled" : ""}>Previous</button><button class="button button-secondary" type="button" data-action="library-page-next" ${libraryPage + 1 >= libraryPages ? "disabled" : ""}>Next</button></div></nav>` : ""}`;
}

async function saveTaskRecoveryDraft(form: HTMLFormElement): Promise<OfflineDraft> {
  await offlineDraftCleanup;
  const data = new FormData(form);
  const taskTitle = String(data.get("topic") || "Academic task").trim();
  const taskPayload: OfflineTaskPayload = {
    taskType: String(data.get("taskType") || "lecture_notes"),
    preferredLanguage: String(data.get("preferredLanguage") || profile?.preferred_language || "en"),
    courseId: String(data.get("courseId") || "") || null,
    academicLevel: String(data.get("academicLevel") || ""),
    depth: String(data.get("depth") || "standard"),
    targetAudience: String(data.get("targetAudience") || ""),
    questionCount: Number(data.get("questionCount") || 5),
    totalMarks: Number(data.get("totalMarks") || 100),
    questionTypes: data.getAll("questionTypes").map(String),
    difficulty: String(data.get("difficulty") || "intermediate"),
    durationMinutes: Number(data.get("durationMinutes") || 60),
    extraContext: String(data.get("toolKey") ? `[LECTURENEX_PRO_TOOL:${String(data.get("toolKey"))}]\n` : "") + String(data.get("extraContext") || ""),
    sourceDocumentIds: data.getAll("sourceDocumentIds").map(String).slice(0, 5),
    learningOutcomes: String(data.get("learningOutcomes") || "").split("\n").map((item) => item.trim()).filter(Boolean).slice(0, 8),
    bloomFocus: String(data.get("bloomFocus") || "balanced") as NonNullable<OfflineTaskPayload["bloomFocus"]>,
    slideCount: Number(data.get("slideCount") || 8),
    presentationStyle: String(data.get("presentationStyle") || "classic"),
  };
  const taskLabel = taskOptions.find((item) => item.value === taskPayload.taskType)?.label || taskPayload.taskType;
  const taskText = [
    translateUiText("Task:", uiLanguage) + " " + translateUiText(taskLabel, uiLanguage),
    translateUiText("Topic:", uiLanguage) + " " + taskTitle,
    translateUiText("Student level:", uiLanguage) + " " + translateUiText(taskPayload.academicLevel, uiLanguage),
    translateUiText("Audience:", uiLanguage) + " " + taskPayload.targetAudience,
    translateUiText("Extra instructions:", uiLanguage) + " " + taskPayload.extraContext,
    "",
    translateUiText("Saved locally as a recovery copy. Pasted source text is deliberately not stored in offline task backups.", uiLanguage),
  ].join("\n");
  return saveOfflineDraft({ title: taskTitle, content: taskText, kind: "task", taskPayload });
}

function offlineView() {
  offlineDrafts = offlineDraftsClearing ? [] : getOfflineDrafts();
  const offlinePages = Math.max(1, Math.ceil(offlineDrafts.length / OFFLINE_DRAFT_PAGE_SIZE));
  offlineDraftPage = Math.min(offlineDraftPage, offlinePages - 1);
  const visibleOfflineDrafts = offlineDrafts.slice(offlineDraftPage * OFFLINE_DRAFT_PAGE_SIZE, (offlineDraftPage + 1) * OFFLINE_DRAFT_PAGE_SIZE);
  return `
    <section class="page-intro-row">
      <div><span class="eyebrow">PRIVATE · THIS DEVICE ONLY</span><h2>Your offline space</h2><p>A private place for unfinished AI task forms and quick teaching notes you want to continue later.</p></div>
      <div class="offline-page-actions"><span class="offline-status-pill">${navigator.onLine ? translateUiText("Online",uiLanguage) : translateUiText("Offline",uiLanguage)} · ${translateUiText("Saved on this device",uiLanguage)}</span><div class="offline-backup-actions"><button type="button" class="button button-secondary small" data-action="export-offline-drafts">${icon("download",14)} ${translateUiText("Export drafts",uiLanguage)}</button><button type="button" class="button button-secondary small" data-action="import-offline-drafts">${icon("upload",14)} ${translateUiText("Import drafts",uiLanguage)}</button><input id="offline-draft-import-file" type="file" accept="application/json,.json" hidden aria-label="Import offline draft backup"/></div></div>
    </section>
    <div class="offline-info offline-recovery-info"><span>${icon("shield-check",17)}</span><div><strong>${translateUiText("Private local storage",uiLanguage)}</strong><p>${translateUiText("Drafts stay in this browser and are not sent to AI. This storage is not encrypted by LECTURENEX. Avoid confidential student records or unpublished examinations. Signing out clears local drafts.",uiLanguage)}</p></div></div>
    <section class="offline-editor-card">
      <div class="section-heading"><div><span class="eyebrow">QUICK NOTES</span><h2>Capture an idea</h2></div></div>
      <form id="offline-note-form" class="form-stack">
        ${offlineDraftsClearing ? `<p class="field-help offline-storage-wait">${translateUiText("Preparing your private offline space…", uiLanguage)}</p>` : ""}
        <label class="floating-field"><input name="title" type="text" maxlength="160" placeholder=" " required ${offlineDraftsClearing ? "disabled" : ""} /><span>Note title</span></label>
        <label class="floating-field floating-textarea"><textarea name="content" rows="5" maxlength="12000" placeholder=" " required ${offlineDraftsClearing ? "disabled" : ""}></textarea><span>Write your idea, teaching reminder or plan…</span></label>
        <div class="generate-footer"><span class="privacy-inline">${icon("lock",15)} Stays on this device</span><button class="button button-primary" type="submit" ${offlineDraftsClearing ? "disabled" : ""}>${icon("save",16)} Save offline note</button></div>
      </form>
    </section>
    <section class="section-block">
      <div class="section-heading"><div><span class="eyebrow">YOUR LOCAL WORK</span><h2>Saved for later</h2><p class="field-help">${translateUiText("Task recovery saves task settings only; pasted source text is not included. Completed documents belong in My Library.",uiLanguage)}</p></div><span class="result-count">${offlineDrafts.length} saved</span></div>
      ${offlineDrafts.length ? `<div class="offline-draft-list">${visibleOfflineDrafts.map((draft) => `
        <article class="offline-draft-card">
          <div class="offline-draft-icon">${icon(draft.kind === "task" ? "sparkles" : "file",19)}</div>
          <div class="offline-draft-main"><strong>${escapeHtml(draft.title)}</strong><small>${draft.kind === "task" ? "Unsent academic task" : "Personal note"} · ${dateLabel(draft.savedAt)}</small><p>${escapeHtml(draft.content.slice(0,150))}${draft.content.length > 150 ? "…" : ""}</p></div>
          <div class="offline-draft-actions">
            ${draft.kind === "task" && draft.taskPayload ? `<button type="button" class="button button-secondary small" data-action="resume-offline-task" data-id="${draft.id}">Resume task</button>` : ""}
            <button type="button" class="icon-button small" data-action="download-offline" data-id="${draft.id}" title="Download saved item" aria-label="Download ${escapeHtml(draft.title)}">${icon("download",16)}</button>
            <button type="button" class="icon-button small" data-action="delete-offline" data-id="${draft.id}" title="Delete saved item" aria-label="Delete ${escapeHtml(draft.title)}">${icon("close",16)}</button>
          </div>
        </article>`).join("")}</div>` : emptyState("file","Nothing saved offline yet","Use the note box above to keep ideas on this device. You can download them later.",undefined)}
      ${offlineDrafts.length > OFFLINE_DRAFT_PAGE_SIZE ? `<nav class="library-pagination" aria-label="Offline draft pages"><span>${translateUiText("Page",uiLanguage)} ${offlineDraftPage+1} ${translateUiText("of",uiLanguage)} ${offlinePages}</span><div><button class="button button-secondary" type="button" data-action="offline-page-prev" ${offlineDraftPage<=0?"disabled":""}>Previous</button><button class="button button-secondary" type="button" data-action="offline-page-next" ${offlineDraftPage+1>=offlinePages?"disabled":""}>Next</button></div></nav>` : ""}
    </section>`;
}

function settingsView() {
  const name = profile?.preferred_name || profile?.full_name || "";
  const secondary = (profile?.secondary_disciplines || []).join(", ");
  const levels = profile?.teaching_levels || [];
  const uses = profile?.primary_use_cases || [];
  const settingsInfo: Record<Exclude<SettingsSection, "overview">, { title: string; description: string }> = {
    profile: { title: "Academic profile", description: "Your identity, institution and teaching context." },
    appearance: { title: "Appearance and accessibility", description: "Choose a comfortable visual style and readable text size." },
    privacy: { title: "Account and privacy", description: "Review your account, privacy information and sign-in controls." },
    offline: { title: "Offline and device storage", description: "Understand what remains available when your connection is interrupted." },
    support: { title: "Support and feedback", description: "Share feedback with the LECTURENEX team or get help using your academic workspace." },
    notifications: { title: "Notifications", description: "Choose which LECTURENEX updates you receive and where they appear." },
  };
  if (settingsSection === "overview") return `
    <section class="settings-home">
      <div class="settings-overview-intro"><h2>Settings</h2></div>
      <div class="settings-navigation-grid">
        <button type="button" class="settings-nav-card" data-settings-page="profile"><span class="settings-nav-icon">${icon("user", 21)}</span><span><strong>Academic profile</strong><small>Your name, institution, discipline and teaching context</small></span>${icon("chevron", 17)}</button>
        <button type="button" class="settings-nav-card" data-page="usage"><span class="settings-nav-icon">${icon("sparkles", 21)}</span><span><strong>Plans and AI usage</strong><small>Credit balance, current plan and feature limits</small></span>${icon("chevron", 17)}</button>
        <button type="button" class="settings-nav-card" data-settings-page="appearance"><span class="settings-nav-icon">${icon("monitor", 21)}</span><span><strong>Appearance and accessibility</strong><small>Theme, ten accent colours and readable text sizes</small></span>${icon("chevron", 17)}</button>
        <button type="button" class="settings-nav-card" data-settings-page="privacy"><span class="settings-nav-icon">${icon("shield", 21)}</span><span><strong>Account and privacy</strong><small>Privacy notice, terms and account access</small></span>${icon("chevron", 17)}</button>
        <button type="button" class="settings-nav-card" data-settings-page="offline"><span class="settings-nav-icon">${icon("wifi-off", 21)}</span><span><strong>Offline and device storage</strong><small>Last-synced profile, courses, library and offline notes</small></span>${icon("chevron", 17)}</button>
        <button type="button" class="settings-nav-card" data-settings-page="support"><span class="settings-nav-icon">${icon("mail", 21)}</span><span><strong>Support and feedback</strong><small>Send feedback or get help with LECTURENEX</small></span>${icon("chevron", 17)}</button>
        <button type="button" class="settings-nav-card" data-settings-page="notifications"><span class="settings-nav-icon">${icon("bell", 21)}</span><span><strong>Notifications</strong><small>In-app alerts, browser push and notification preferences</small></span>${icon("chevron", 17)}</button>
        <a class="settings-nav-card settings-external-card" href="https://www.lecturenex.davoniumtech.com/" target="_blank" rel="noopener noreferrer"><span class="settings-nav-icon">${icon("globe", 21)}</span><span><strong>LECTURENEX website</strong><small>Explore the official product website and updates</small></span>${icon("external-link", 17)}</a>
        ${currentUser?.email?.toLowerCase() === "davoniumtech@gmail.com" ? `<button type="button" class="settings-nav-card settings-owner-card" data-page="admin"><span class="settings-nav-icon">${icon("shield-check", 21)}</span><span><strong>Davonium Technologies owner workspace</strong><small>Private platform overview and lecturer feedback</small></span>${icon("chevron", 17)}</button>` : ""}
      </div>
      <div class="settings-account-summary"><div class="avatar">${initials(name || "Lecturer")}</div><div><strong>${escapeHtml(name || "Lecturer")}</strong><small>${escapeHtml(currentUser?.email || "")}</small></div><span class="account-tag">${offlineAccess ? "Offline access" : "Account active"}</span></div>
      <button type="button" class="settings-guidance-card" data-page="guide"><span class="settings-guidance-icon">${icon("graduation",23)}</span><span class="settings-guidance-copy"><strong>Guidance &amp; insights</strong><small>Explore practical tips, workspace guidance, AI allowance and storage insights.</small><em>Open guidance centre ${icon("arrow",15)}</em></span><span class="settings-guidance-arrow">${icon("chevron",19)}</span></button>
    </section>`;
  const meta = settingsInfo[settingsSection];
  return `
    <div class="settings-subpage-heading"><button type="button" class="icon-button back-icon-button settings-back-link" data-settings-page="overview" aria-label="Back to settings" title="Back to settings">${icon("arrow-left", 18)}</button><h2>${meta.title}</h2></div>
    <section class="settings-layout settings-subpage" data-settings-section="${settingsSection}">
      <div class="settings-main">
        <div class="settings-section" data-settings-panel="profile">
          <form id="profile-form" class="form-stack">
            <div class="profile-step-progress"><div class="onboarding-progress-track"><span id="profile-step-progress-fill" style="width:25%"></span></div><div class="onboarding-step-caption"><span id="profile-step-label">STEP 1 OF 4</span><strong id="profile-step-title">About you</strong></div></div><section class="profile-step" data-profile-step="1"><div class="field-row">
              <div class="field-grow"><label class="field-label" for="full_name">Full name</label><input class="form-control" name="full_name" id="full_name" required value="${escapeHtml(profile?.full_name || "")}" /></div>
              <div class="field-grow"><label class="field-label" for="preferred_name">Preferred name</label><input class="form-control" name="preferred_name" id="preferred_name" value="${escapeHtml(profile?.preferred_name || "")}" /></div>
            </div>
            <div class="field-row">
              <div class="field-grow"><label class="field-label" for="settings-greeting-title">How should we address you?</label><select class="form-control" id="settings-greeting-title" name="greeting_title">${GREETING_TITLES.map((item) => `<option value="${escapeHtml(item.value)}" ${(profile?.greeting_title || "") === item.value ? "selected" : ""}>${escapeHtml(item.label)}</option>`).join("")}</select></div>
              <div class="field-grow"><label class="field-label" for="settings-qualification">Highest qualification</label><select class="form-control" id="settings-qualification" name="highest_qualification"><option value="">Choose qualification</option>${QUALIFICATIONS.map((item) => `<option ${profile?.highest_qualification === item ? "selected" : ""}>${escapeHtml(item)}</option>`).join("")}</select></div>
            </div>
            <div class="field-row">
              <div class="field-grow"><label class="field-label" for="academic_rank">Academic position / rank</label><select class="form-control" id="academic_rank" name="academic_rank"><option value="">Choose position</option>${ACADEMIC_RANKS.map((item) => `<option ${profile?.academic_rank === item ? "selected" : ""}>${escapeHtml(item)}</option>`).join("")}</select></div>
              <div class="field-grow"><label class="field-label" for="primary_discipline">Main discipline</label><input class="form-control" name="primary_discipline" id="primary_discipline" list="settings-disciplines" value="${escapeHtml(profile?.primary_discipline || "")}" placeholder="Your main academic field" /><datalist id="settings-disciplines">${DISCIPLINES.map((item) => `<option value="${escapeHtml(item)}"></option>`).join("")}</datalist></div>
            </div>
            </section><section class="profile-step" data-profile-step="2" hidden><h3 class="profile-step-title">Institution and department</h3><label class="field-label" for="institution_name">Institution</label><input class="form-control" name="institution_name" id="institution_name" value="${escapeHtml(profile?.institution_name || "")}" placeholder="University or college" />
            <div class="field-row">
              <div class="field-grow"><label class="field-label" for="faculty_name">Faculty / school</label><input class="form-control" name="faculty_name" id="faculty_name" value="${escapeHtml(profile?.faculty_name || "")}" placeholder="Faculty or school" /></div>
              <div class="field-grow"><label class="field-label" for="department_name">Department</label><input class="form-control" name="department_name" id="department_name" value="${escapeHtml(profile?.department_name || "")}" placeholder="Department" /></div>
            </div>
            <label class="field-label" for="secondary_disciplines">Other disciplines <span class="optional">Optional, comma separated</span></label><input class="form-control" id="secondary_disciplines" name="secondary_disciplines" value="${escapeHtml(secondary)}" placeholder="e.g. Public Policy, International Relations" />
            </section><section class="profile-step" data-profile-step="3" hidden><h3 class="profile-step-title">Teaching context</h3><fieldset class="onboarding-choice-set">
              <legend>Student levels you teach</legend>
              <div class="selection-grid">${ACADEMIC_LEVELS.map((level) => `<label class="selection-chip"><input type="checkbox" name="teaching_levels" value="${escapeHtml(level)}" ${levels.includes(level) ? "checked" : ""}/><span>${escapeHtml(level)}</span></label>`).join("")}</div>
            </fieldset>
            <fieldset class="onboarding-choice-set">
              <legend>Academic work you want help with</legend>
              <div class="selection-list">${USE_CASE_OPTIONS.map((item) => `<label class="selection-row"><input type="checkbox" name="primary_use_cases" value="${item.value}" ${uses.includes(item.value) ? "checked" : ""}/><span>${escapeHtml(item.label)}</span></label>`).join("")}</div>
            </fieldset>
            </section><section class="profile-step" data-profile-step="4" hidden><h3 class="profile-step-title">Regional preferences</h3><div class="field-row">
              <div class="field-grow"><label class="field-label" for="country">Country</label>${countrySelect("country", "country", profile?.country || "")}</div>
              <div class="field-grow"><label class="field-label" for="preferred_language">AI generation language</label>${aiLanguageSelect("preferred_language", "preferred_language", profile?.preferred_language || "en")}</div>
            </div>
            <label class="field-label" for="time_zone">Time zone</label><input class="form-control" id="time_zone" name="time_zone" value="${escapeHtml(profile?.time_zone || Intl.DateTimeFormat().resolvedOptions().timeZone)}" placeholder="e.g. Africa/Lagos" />
            <label class="field-label" for="biography">About your academic work <span class="optional">Optional</span></label><textarea class="form-control textarea" id="biography" name="biography" rows="3" maxlength="1200" placeholder="Your teaching interests and academic focus">${escapeHtml(profile?.biography || "")}</textarea>
            </section><div class="profile-step-actions"><button class="button button-secondary" type="button" id="profile-step-back" data-action="profile-step-back" hidden>Previous</button><button class="button button-primary" type="button" id="profile-step-next" data-action="profile-step-next">Continue</button><button class="button button-primary align-start" type="submit" id="profile-step-save" hidden>Save academic profile</button></div>
          </form>
        </div>

        <div class="settings-section" data-settings-panel="notifications">
          <div class="settings-title"><span class="settings-symbol">${icon("bell", 20)}</span><div><h2>Notification preferences</h2><p>Choose the updates that matter to your academic work.</p></div></div>
          <div class="notification-preference-list">
            <label class="notification-preference"><span><strong>In-app notifications</strong><small>Keep a notification history inside your Lecturenex workspace.</small></span><input id="pref-in-app" type="checkbox" ${notificationPreferences.in_app_enabled ? "checked" : ""}></label>
            <label class="notification-preference"><span><strong>Outside-app push notifications</strong><small>Receive browser notifications on this device after you grant permission.</small></span><input id="pref-push" type="checkbox" ${notificationPreferences.push_enabled ? "checked" : ""}></label>
            <label class="notification-preference"><span><strong>Billing and subscription</strong><small>Receipts, payment updates and renewal reminders.</small></span><input id="pref-billing" type="checkbox" ${notificationPreferences.billing_enabled ? "checked" : ""}></label>
            <label class="notification-preference"><span><strong>Account and security</strong><small>Important sign-in, account and security updates.</small></span><input id="pref-security" type="checkbox" ${notificationPreferences.security_enabled ? "checked" : ""}></label>
            <label class="notification-preference"><span><strong>Academic work</strong><small>Important updates about generated or processed academic work.</small></span><input id="pref-academic" type="checkbox" ${notificationPreferences.academic_enabled ? "checked" : ""}></label>
            <label class="notification-preference"><span><strong>Academic engagement reminders</strong><small>Occasional helpful reminders to continue your academic work.</small></span><input id="pref-engagement" type="checkbox" ${notificationPreferences.engagement_enabled ? "checked" : ""}></label>
            <label class="notification-preference"><span><strong>Product announcements</strong><small>Occasional important product changes. On by default. You can switch it off anytime.</small></span><input id="pref-product" type="checkbox" ${notificationPreferences.product_updates_enabled ? "checked" : ""}></label>
            <label class="notification-preference"><span><strong>Weekly digest</strong><small>A useful weekly summary. On by default. You can switch it off anytime.</small></span><input id="pref-weekly" type="checkbox" ${notificationPreferences.weekly_digest_enabled ? "checked" : ""}></label>
          </div>
          <div class="generate-actions notification-actions">
            <button type="button" class="button button-primary" data-action="save-notification-preferences">Save preferences</button>
            <button type="button" class="button button-secondary" data-action="enable-push">${notificationPreferences.push_enabled && typeof Notification !== "undefined" && Notification.permission === "granted" ? "Refresh this device" : "Enable notifications on this device"}</button>
          </div>
          ${notificationPreferences.push_enabled && typeof Notification !== "undefined" && Notification.permission === "granted" && !localStorage.getItem(`lecturenex:notification-welcome-tested:${currentUser?.id || ""}`) ? `
          <div class="notification-first-test">
            <p class="field-help"><strong>Try your notifications</strong> — send a one-time welcome notification to this device and see how LECTURENEX keeps you informed.</p>
            <button type="button" class="button button-secondary" data-action="test-notification">Send a welcome notification</button>
          </div>` : ""}
          <p class="field-help">Your browser asks for permission once on this device. Lecturers do not need to share tokens or contact the Lecturenex team to register devices. They can turn push notifications off here or in their browser settings.</p>
          <p class="field-help" id="notification-device-status">${typeof Notification !== "undefined" && Notification.permission === "granted" ? "This browser has granted notification permission." : typeof Notification !== "undefined" && Notification.permission === "denied" ? "Notifications are blocked in this browser. Change the site permission in your browser settings." : "Notifications have not been enabled in this browser yet."}</p>
        </div>
        <div class="settings-section" data-settings-panel="appearance">
          <label class="field-label">Colour theme</label>${themeChoices()}
          <label class="field-label settings-sub-label">Accent colour</label>${accentChoices()}
          <label class="field-label settings-sub-label">Text size</label>${fontScaleChoices()}
          <p class="field-help">Device + follows your browser's default text size. Comfortable and Large increase the interface text while keeping controls readable.</p>
        </div>

                <div class="settings-section" data-settings-panel="offline">
          <div class="offline-settings-row"><span class="offline-settings-dot ${navigator.onLine ? "online" : "offline"}"></span><div><strong>${navigator.onLine ? "You are connected" : "You are currently offline"}</strong><small>${offlineAccess ? "Read-only offline access is active. Sign in again when connected to sync changes." : "Your latest successful sync is stored on this device for offline reading."}</small></div></div>
          <div class="offline-settings-stats"><div><strong>${courses.length}</strong><span>Cached courses</span></div><div><strong>${documents.length}</strong><span>Cached library items</span></div><div><strong>${getOfflineDrafts().length}</strong><span>Offline drafts</span></div></div>
          <p class="field-help">Offline access supports reading your last-synced profile, courses and library, plus offline drafts. AI generation, cloud edits and account changes still require an internet connection.</p>
          <div class="offline-storage-card">
            <div><strong>Last successful workspace sync</strong><p>${escapeHtml(lastWorkspaceSyncLabel())}</p></div>
            <div><strong>Device storage</strong><p>${escapeHtml(offlineStorageUsageLabel)}</p><small>${escapeHtml(offlineStoragePersistenceLabel)}</small></div>
            <div class="offline-storage-actions">
              <button type="button" class="button button-secondary" data-action="check-offline-storage">Check storage</button>
              <button type="button" class="button button-primary" data-action="protect-offline-storage">Protect offline data</button>
            </div>
            <p class="field-help">Persistent storage can reduce automatic browser cleanup. It does not encrypt your offline data or guarantee that the device will never remove it.</p>
          </div>
          <p class="field-help">Your cached profile, courses and library are kept in this browser on this device and are not encrypted by LECTURENEX. Sign out on shared devices; signing out clears those cached workspace items. Signing out also clears the offline drafts stored in this browser, so another person using the device cannot see them.</p>
        </div>
<div class="settings-section" data-settings-panel="privacy">
          <div class="settings-links"><button type="button" data-page="privacy">Read privacy notice ${icon("chevron", 16)}</button><button type="button" data-page="terms">Read terms of service ${icon("chevron", 16)}</button><button type="button" data-action="manage-cookies">Cookies and browser storage ${icon("chevron", 16)}</button><a href="https://www.lecturenex.davoniumtech.com/" target="_blank" rel="noopener noreferrer">Visit the official LECTURENEX website ${icon("external-link", 16)}</a></div>
        </div>

        <div class="settings-section" data-settings-panel="support">
          <section class="feedback-priority" aria-labelledby="feedback-priority-title">
            <div class="feedback-priority-heading"><div><h3 id="feedback-priority-title">Send feedback</h3></div></div>
          <form id="feedback-form" class="form-stack feedback-form">
            <div class="field-row">
              <div class="field-grow"><label class="field-label" for="feedback-type">Feedback type</label><select class="form-control" id="feedback-type" name="feedback_type" required><option value="suggestion">Product feedback</option><option value="problem">Report a problem</option><option value="experience">Share your experience</option><option value="billing">Plans or billing question</option><option value="other">Other</option></select></div>
              <div class="field-grow"><label class="field-label" for="feedback-rating">How useful is LECTURENEX?</label><select class="form-control" id="feedback-rating" name="rating"><option value="">Choose a rating</option><option value="1">1 — Not useful yet</option><option value="2">2 — Needs improvement</option><option value="3">3 — Fair</option><option value="4">4 — Very useful</option><option value="5">5 — Excellent</option></select></div>
            </div>
            <label class="field-label" for="feedback-subject">Subject</label><input class="form-control" id="feedback-subject" name="subject" maxlength="160" placeholder="A short description" required/>
            <label class="field-label" for="feedback-message">Your feedback</label><textarea class="form-control textarea" id="feedback-message" name="message" rows="3" minlength="20" maxlength="4000" placeholder="What happened? What were you trying to do? What should we improve?" required></textarea>
            <p class="form-hint">Please do not include student names, confidential records, passwords or private examination material.</p>
            <div class="generate-actions"><button class="button button-primary" type="submit">${icon("send", 16)} Send feedback</button></div>
          </form>
          </section>
          <div class="settings-links settings-help-link"><button type="button" data-page="guide">Open the full LECTURENEX guidance centre ${icon("chevron", 16)}</button></div>
          <div class="help-guide">
            <div class="help-guide-heading"><span class="settings-symbol">${icon("graduation", 20)}</span><div><h3>How to use LECTURENEX</h3><p>A simple guide to your academic workspace.</p></div></div>
            <ol class="help-guide-steps">
              <li><strong>Complete your academic profile.</strong><span>Add your institution, discipline, teaching levels and preferred AI output language. You can update these details in Settings → Academic profile.</span></li>
              <li><strong>Create or open a course.</strong><span>Courses keep research, lesson plans, lecture notes and assessments organised in one place.</span></li>
              <li><strong>Choose a task in Create.</strong><span>Select research analysis, lesson plan, lecture notes, exam questions, marking guide or course outline. Add a topic and the context needed.</span></li>
              <li><strong>Select your generation language.</strong><span>This is independent of the language used by the application interface.</span></li>
              <li><strong>Review every AI draft.</strong><span>Check accuracy, references, learning outcomes and assessment marks before using or sharing academic material.</span></li>
              <li><strong>Continue an academic workflow.</strong><span>After a research brief, use the suggested next step to turn it into a lesson plan, then lecture notes and assessments. Approve each step before continuing.</span></li>
              <li><strong>Manage your library.</strong><span>Open saved documents to edit, download or delete them. Your documents remain private to your account.</span></li>
              <li><strong>Work offline when needed.</strong><span>Previously synced materials and offline drafts can be read on this device. AI generation and cloud changes require an internet connection.</span></li>
            </ol>
            <section class="help-guide-export" aria-label="Exporting PDF and PowerPoint">
              <div class="help-guide-export-heading">
                <h4>${translateUiText("Exporting PDF and PowerPoint", uiLanguage)}</h4>
                <p>${translateUiText("Choose PDF for a page-by-page handout, or PowerPoint for editable teaching slides.", uiLanguage)}</p>
              </div>
              <div class="help-guide-device-grid">
                <article class="help-guide-device">
                  <h5>${translateUiText("Android phones and tablets", uiLanguage)}</h5>
                  <p><strong>PDF:</strong> ${translateUiText("Open Files or Downloads and tap the .pdf file. It should open in your PDF viewer.", uiLanguage)}</p>
                  <p><strong>PowerPoint:</strong> ${translateUiText("Open Downloads and tap the .pptx file, then choose Microsoft PowerPoint or WPS Office.", uiLanguage)}</p>
                </article>
                <article class="help-guide-device">
                  <h5>${translateUiText("iPhone and iPad", uiLanguage)}</h5>
                  <p><strong>PDF:</strong> ${translateUiText("Open Files, choose Downloads and tap the PDF to read its pages.", uiLanguage)}</p>
                  <p><strong>PowerPoint:</strong> ${translateUiText("Open the .pptx file from Files with Microsoft PowerPoint or Keynote.", uiLanguage)}</p>
                </article>
                <article class="help-guide-device">
                  <h5>${translateUiText("Windows PCs", uiLanguage)}</h5>
                  <p><strong>PDF:</strong> ${translateUiText("Open Downloads and double-click the PDF. Microsoft Edge or Adobe Acrobat can display it.", uiLanguage)}</p>
                  <p><strong>PowerPoint:</strong> ${translateUiText("Open Downloads and double-click the .pptx file to launch PowerPoint.", uiLanguage)}</p>
                </article>
                <article class="help-guide-device">
                  <h5>${translateUiText("Mac computers", uiLanguage)}</h5>
                  <p><strong>PDF:</strong> ${translateUiText("Open Downloads and double-click the PDF to view it in Preview.", uiLanguage)}</p>
                  <p><strong>PowerPoint:</strong> ${translateUiText("Open the .pptx file with Microsoft PowerPoint or Keynote.", uiLanguage)}</p>
                </article>
              </div>
              <div class="help-guide-share">
                <strong>${translateUiText("Share directly from LECTURENEX", uiLanguage)}</strong>
                <p>${translateUiText("After export, tap the share icon in the success message and select WhatsApp, email or another app on your device.", uiLanguage)}</p>
                <p class="help-guide-warning">${translateUiText("If a PDF has no pages or looks blank, do not send it. Return to LECTURENEX and export it again.", uiLanguage)}</p>
              </div>
            </section>
          </div>

          
        </div>
      </div>
      <aside class="account-card" data-settings-panel="privacy"><div class="avatar account-avatar">${initials(name)}</div><h3>${escapeHtml(name || "Lecturer")}</h3><p>${escapeHtml(currentUser?.email || "")}</p><span class="account-tag">${escapeHtml(profile?.academic_rank || "Lecturer account")}</span><button type="button" class="button button-secondary full-width" data-action="signout">${icon("logout", 16)} Sign out</button></aside>
    </section>`;
}

function privacyView() {
  return `
    <section class="legal-page legal-page-expanded">
      <button class="icon-button back-icon-button" data-action="back-from-legal" aria-label="Back" title="Back">${icon("arrow-left",18)}</button>
      <span class="eyebrow">LECTURENEX · PRIVACY NOTICE</span>
      <h2>How we look after your information</h2>
      <p class="legal-updated">Last updated: 20 December 2026 · Applies to the LECTURENEX web and installable app</p>
      <p class="legal-links"><a href="${APP_URL}" target="_blank" rel="noopener noreferrer">Open LECTURENEX</a> · <a href="${PRODUCT_WEBSITE_URL}" target="_blank" rel="noopener noreferrer">LECTURENEX website</a> · <a href="mailto:${PRIVACY_EMAIL}">${PRIVACY_EMAIL}</a></p>

      <p><strong>Who operates the service.</strong> LECTURENEX is operated by Davonium Technologies. For privacy questions or requests about your information, contact <a href="mailto:${PRIVACY_EMAIL}">${PRIVACY_EMAIL}</a>.</p>

      <h3>1. Information we collect</h3>
      <p>Depending on how you use the service, we may process account details such as your email address; profile information such as your name, preferred form of address, qualification, academic position, institution, faculty, department, disciplines, teaching levels and language; information about courses and research projects you create; and the academic documents and instructions you choose to save or submit.</p>
      <p>We also process technical and security information needed to operate the service, such as authentication/session information, request timestamps, service usage, error events and basic device/browser information. We do not ask you to provide student health information, identity documents or other sensitive personal information for ordinary use.</p>

      <h3>2. Why we use information</h3>
      <ul>
        <li>To create and protect your account and provide access to your workspace.</li>
        <li>To remember the academic profile, courses, preferences and documents you choose to save.</li>
        <li>To prepare requested academic drafts using the instructions and context you provide.</li>
        <li>To apply service limits, prevent abuse, troubleshoot errors and maintain service security.</li>
        <li>To respond to support requests and meet applicable legal obligations.</li>
      </ul>
      <p>We aim to collect information that is relevant to these purposes and not more than is reasonably needed.</p>

      <h3>3. Lawful bases for processing</h3>
      <p>Depending on the purpose and the applicable law, core account and workspace processing is used to provide the service you request and perform our service agreement; security, abuse prevention and service reliability may rely on legitimate interests where permitted; legal and regulatory records may be processed to meet legal obligations; and optional non-essential communications or technologies will rely on consent where required. You may withdraw consent for processing that relies on consent, without affecting processing carried out before withdrawal or on another lawful basis.</p>

      <h3>4. Academic content and AI-assisted features</h3>
      <p>When you use an AI-assisted feature, the task instructions and relevant context you submit may be sent to an external AI processing provider so that the requested draft can be produced. The resulting document may be saved in your private LECTURENEX library. The AI provider is a service recipient for the purpose of processing your request; its processing is also subject to its own applicable terms and privacy commitments.</p>
      <p>Do not submit confidential student records, identifiable student work, unpublished examination papers, institutional secrets or unpublished research unless you have the necessary authority and have confirmed that the relevant institutional and data-protection requirements are met. Review all generated material before using it for teaching, assessment, supervision or publication.</p>
      <p>The academic service may route an individual request to a configured model provider, which can include Groq, Google, OpenRouter, NVIDIA or Cloudflare. Provider choice depends on server-side availability and fallback. The provider receiving a request processes the prompt and context needed for that generation under its own applicable service terms. We do not send your entire library to a provider merely because you use the AI feature; only the context selected for the request should be included.</p>

      <h3>5. Service providers and transfers</h3>
      <p>We use specialist service providers for application hosting, account authentication, database and file infrastructure, security/operational monitoring and AI-assisted processing. These providers may process information on our behalf or as separate recipients when delivering their services. Some infrastructure or service operations may take place outside your country. Where cross-border processing applies, appropriate transfer safeguards and contractual arrangements must be maintained as required by applicable law.</p>
      <p>We do not sell your personal information. We do not display your private courses or saved documents to other lecturers through the ordinary workspace.</p>

      <h3>6. Cookies, essential browser storage and preferences</h3>
      <p>LECTURENEX uses essential browser storage for sign-in, security, your settings, the installable app shell and your last-synced offline workspace. This includes local storage, IndexedDB and service-worker Cache Storage. These technologies support the core service and are not advertising trackers.</p>
      <p>This release does not load optional analytics or advertising trackers. The privacy panel lets you record whether you accept or reject optional analytics if that category is introduced later; no analytics script is activated by choosing either option today. You can change or withdraw an optional choice at any time through Settings → Account and privacy → Cookies and browser storage. Essential app storage remains necessary for sign-in, security and offline operation.</p>
      <p>Where cookie or tracking-tool consent is required by applicable law, optional tools will only be used after a clear, affirmative choice. The banner identifies Davonium Technologies, explains the purposes and provides a way to change your choice.</p>

      <h3>7. Storage and retention</h3>
      <p>Your profile, course information, research records and saved documents are associated with your account and are intended to remain available while your account is active. Information may be retained for a limited period in backups, security logs or records needed to resolve disputes and meet legal obligations.</p>
      <p>For offline access, LECTURENEX stores a last-synced copy of your profile, courses, saved library documents and active workflow summaries in browser storage on the device you use. This on-device copy is not encrypted by LECTURENEX. Anyone who can use your browser profile or unlock your device may be able to read it. Signing out clears that account's cached profile, courses, library and offline drafts from this browser. Clearing the browser's site data also removes these local copies. Offline drafts are stored locally and are not automatically synchronised to your account.</p>
      <p>You can request access, correction or deletion by emailing <a href="mailto:${PRIVACY_EMAIL}">${PRIVACY_EMAIL}</a>. We may need to verify that a request comes from the account holder and may retain information where the law permits or requires it.</p>

      <h3>8. Your privacy rights</h3>
      <p>Subject to applicable law, you may have rights to be informed about processing, request access to personal information, correct inaccurate information, request deletion, object to or restrict certain processing, request a portable copy, and withdraw consent where processing relies on consent. You may also lodge a complaint with the relevant data-protection authority, including the Nigeria Data Protection Commission where applicable.</p>

      <h3>9. Security</h3>
      <p>We use account authentication, access controls and service-provider security measures intended to protect information. No internet service can guarantee absolute security. Keep your password private, sign out on shared devices and avoid placing confidential academic material in offline notes on a shared or unmanaged device.</p>

      <h3>10. Children and student information</h3>
      <p>LECTURENEX is designed for adult academic staff and educators, not as an account service for children. Lecturers should not upload identifiable student information or student submissions unless they have an appropriate lawful basis, institutional approval where required and suitable safeguards.</p>

      <h3>11. Changes and contact</h3>
      <p>We may update this notice when the service or its processing arrangements change. The latest version will be shown in the application. For questions or privacy requests, contact <a href="mailto:${PRIVACY_EMAIL}">${PRIVACY_EMAIL}</a> or visit the <a href="${PRODUCT_WEBSITE_URL}" target="_blank" rel="noopener noreferrer">LECTURENEX website</a>.</p>

      <p class="legal-note"><strong>Privacy governance:</strong> This notice describes the current product and its disclosed processing. It does not replace rights or remedies available under applicable data-protection law. Before a wider commercial or institutional rollout, Davonium Technologies will review the final controller details, lawful bases, retention periods, processor arrangements, international transfers and any assessment or registration duties with appropriately qualified privacy professionals.</p>
    </section>`;
}

function termsView() {
  return `
    <section class="legal-page legal-page-expanded">
      <button class="icon-button back-icon-button" data-action="back-from-legal" aria-label="Back" title="Back">${icon("arrow-left",18)}</button>
      <span class="eyebrow">LECTURENEX · TERMS OF SERVICE</span>
      <h2>Terms for using LECTURENEX</h2>
      <p class="legal-updated">Last updated: 20 December 2026</p>
      <p class="legal-links"><a href="${APP_URL}" target="_blank" rel="noopener noreferrer">Open LECTURENEX</a> · <a href="${PRODUCT_WEBSITE_URL}" target="_blank" rel="noopener noreferrer">LECTURENEX website</a> · <a href="mailto:${PRIVACY_EMAIL}">${PRIVACY_EMAIL}</a></p>

      <p>These terms explain the conditions for accessing and using LECTURENEX, an academic workspace operated by Davonium Technologies. By creating an account or using the service, you agree to these terms. If you do not agree, do not use the service.</p>

      <h3>1. Eligibility and accounts</h3>
      <p>LECTURENEX is intended for lecturers, educators, academic researchers and other adult users who are authorised to use the service. You must provide accurate account information, keep your sign-in credentials confidential and promptly report suspected unauthorised access. You are responsible for activity carried out through your account unless caused by our breach of applicable obligations.</p>

      <h3>2. Permitted use</h3>
      <p>You may use LECTURENEX to organise your academic profile and courses, prepare teaching materials, draft assessments and marking guidance, organise research material and manage documents for legitimate educational and academic work. You must comply with applicable laws, institutional rules, academic integrity policies and any rights belonging to other people.</p>

      <h3>3. Your content and permissions</h3>
      <p>You retain the rights you have in material you submit and in the documents you create, subject to any third-party rights and institutional policies that apply. You confirm that you have the necessary permission to submit, store and process the material you provide. You grant the service the limited permission needed to host, process, secure and return that content for the purpose of delivering the features you request.</p>

      <h3>4. AI-assisted material</h3>
      <p>AI-assisted output is a draft, not an authoritative academic source. It may be inaccurate, incomplete, biased, outdated, non-original or contain unsupported references. You must independently verify factual claims, quotations, calculations, references, assessment answers and marking guidance. You remain responsible for deciding whether and how to use, edit, distribute or publish generated material.</p>
      <p>Do not present generated work as verified research or as work completed without assistance where your institution's rules require disclosure. LECTURENEX does not guarantee originality, acceptance by a journal or institution, examination suitability, or a particular academic outcome.</p>

      <h3>5. Prohibited use and protected information</h3>
      <p>You must not use the service to violate privacy, intellectual-property or confidentiality rights; upload material you are not authorised to use; attempt to access another person's account or data; interfere with service security; distribute malware; abuse usage limits; or use generated material to facilitate unlawful discrimination, harassment, fraud or other unlawful activity.</p>
      <p>Do not submit confidential student records, identifiable student assignments, unpublished examination papers, sensitive personal data or institutional secrets unless you have the necessary authority and safeguards. Do not use LECTURENEX as the sole basis for grading, admissions, disciplinary action or other decisions with significant effects on a student.</p>

      <h3>6. Third-party services</h3>
      <p>Some features rely on external infrastructure and processing services. Their availability and processing are subject to their applicable terms. The LECTURENEX privacy notice explains the categories of information processed and the purposes for which service providers are involved. We may change service providers where needed to operate or improve the service, while updating relevant disclosures.</p>

      <h3>7. Availability, limits and changes</h3>
      <p>We work to keep LECTURENEX available and reliable, but do not promise uninterrupted access or that every feature will always be available on every device. Reading the last-synced profile, courses and library, and writing offline drafts, may work without an internet connection after the app and relevant data have been cached. AI generation, account verification, cloud edits and synchronisation require a connection. AI features may have usage limits, cooldowns or temporary restrictions to protect service quality and control operating costs. Limits and plan features may change; any chargeable feature must be presented with its applicable price before purchase.</p>

      <h3>8. Intellectual property</h3>
      <p>LECTURENEX, its software, visual identity, branding and related service materials are owned by or licensed to Davonium Technologies, except for content supplied by users or third parties. These terms do not transfer ownership of the service to you. You may not copy, resell, reverse engineer or misuse service components except where applicable law permits.</p>

      <h3>9. Suspension and account closure</h3>
      <p>We may restrict or suspend access where reasonably necessary to protect users, investigate abuse, comply with law, address a security risk or enforce these terms. You may stop using the service at any time and may request account closure or data deletion through the support contact in the privacy notice. Certain records may be retained where required or permitted by law.</p>

      <h3>10. Disclaimers and liability</h3>
      <p>To the extent permitted by applicable law, the service is provided without a guarantee that AI output will be accurate, suitable for a particular purpose or free from errors. Nothing in these terms excludes a right or liability that cannot lawfully be excluded. Subject to those mandatory rights, Davonium Technologies is not responsible for academic decisions made without independent review of generated material, or for losses caused by unauthorised content supplied by a user.</p>

      <h3>11. Changes to these terms</h3>
      <p>We may update these terms as the service evolves or legal requirements change. Material updates will be made available in the application. Continued use after an updated version takes effect constitutes acceptance where permitted by applicable law; otherwise we will request any additional acceptance required.</p>

      <h3>12. Governing law and contact</h3>
      <p>These terms are intended to operate subject to the laws applicable to the service and the user's location. For questions, complaints or support, email <a href="mailto:${PRIVACY_EMAIL}">${PRIVACY_EMAIL}</a> or visit the <a href="${PRODUCT_WEBSITE_URL}" target="_blank" rel="noopener noreferrer">LECTURENEX website</a>.</p>

      <p class="legal-note"><strong>Service and statutory rights:</strong> These terms describe the current LECTURENEX service. They do not remove consumer, education or data-protection rights that cannot lawfully be limited. Before paid subscriptions, enterprise contracts or institutional deployments are offered, the commercial schedule, refund process, governing-law provisions, liability terms and supporting data-processing agreements will be reviewed and finalised for the relevant market.</p>
    </section>`;
}

function onboardingView() {
  if (!onboardingIntroAccepted) {
    return `
      <div class="onboarding-screen">
        <section class="onboarding-card onboarding-wizard onboarding-intro" aria-labelledby="onboarding-intro-title">
          <div class="onboarding-brand-row">${brandMark()}<div><strong>LECTURENEX</strong><small>Academic workspace</small></div></div>
          <span class="eyebrow">A QUICK PERSONAL SETUP</span>
          <h1 id="onboarding-intro-title">Let's make your workspace yours.</h1>
          <p>Before you begin, we’ll ask a few short questions about your academic work, teaching context and preferences.</p>
          <div class="onboarding-intro-points">
            <div>${icon("user",18)} <span>Tell us about your academic background.</span></div>
            <div>${icon("book",18)} <span>Choose the teaching and academic tasks you want help with.</span></div>
            <div>${icon("settings",18)} <span>Set your language and regional preferences.</span></div>
          </div>
          <p class="field-help">Each topic has its own page. Your answers are saved to your private profile and can be changed later in Settings.</p>
          <button type="button" class="button button-primary full-width" data-action="onboarding-intro-continue">Continue ${icon("arrow",16)}</button>
        </section>
      </div>`;
  }
  const currentLevels = profile?.teaching_levels || [];
  const currentUses = profile?.primary_use_cases || [];
  const currentDisciplines = (profile?.secondary_disciplines || []).join(", ");
  const titleValue = profile?.greeting_title || "";
  const steps = [
    { number: 1, title: "About you", caption: "Your name and how we should address you" },
    { number: 2, title: "Academic background", caption: "Your qualification and institution" },
    { number: 3, title: "Teaching context", caption: "Your disciplines and student levels" },
    { number: 4, title: "Academic work", caption: "Choose the work you want help with" },
    { number: 5, title: "Your preferences", caption: "Language and workspace defaults" }
  ];
  return `
    <div class="onboarding-screen">
      <div class="onboarding-card onboarding-wizard">
        <div class="onboarding-brand-row">${brandMark()}<div><strong>LECTURENEX</strong><small>Academic workspace</small></div></div>
        ${uiLanguageControl("onboarding-ui-language")}
        <div class="onboarding-progress" aria-label="Onboarding progress">
          <div class="onboarding-progress-track"><span id="onboarding-progress-fill" style="width:20%"></span></div>
          <div class="onboarding-step-caption"><span id="onboarding-step-label">STEP 1 OF 5</span><strong id="onboarding-step-title">About you</strong></div>
        </div>
        <form id="onboarding-form" class="form-stack onboarding-form" novalidate>
          <section class="onboarding-step" data-onboarding-step="1">
            <span class="eyebrow">WELCOME TO YOUR ACADEMIC SPACE</span>
            <h1>Let's get to know you.</h1>
            <p>These details personalise your workspace and the way LECTURENEX addresses you.</p>
            <label class="field-label" for="on-name">Full name</label>
            <input class="form-control" id="on-name" name="full_name" required maxlength="120" autocomplete="name" value="${escapeHtml(profile?.full_name || "")}" placeholder="Your full name" />
            <label class="field-label" for="on-preferred-name">Name you prefer</label>
            <input class="form-control" id="on-preferred-name" name="preferred_name" maxlength="80" value="${escapeHtml(profile?.preferred_name || "")}" placeholder="What should we call you?" />
            <label class="field-label" for="on-greeting-title">How should we address you?</label>
            <select class="form-control" id="on-greeting-title" name="greeting_title">
              ${GREETING_TITLES.map((item) => `<option value="${escapeHtml(item.value)}" ${titleValue === item.value ? "selected" : ""}>${escapeHtml(item.label)}</option>`).join("")}
            </select>
            <p class="field-help">Choose the title you use professionally. We will not guess it from your name or gender.</p>
          </section>

          <section class="onboarding-step" data-onboarding-step="2" hidden>
            <span class="eyebrow">YOUR ACADEMIC BACKGROUND</span>
            <h1>Tell us about your work.</h1>
            <p>This helps us adapt teaching and research materials to your role.</p>
            <label class="field-label" for="on-qualification">Highest qualification</label>
            <select class="form-control" id="on-qualification" name="highest_qualification">
              <option value="">Choose your qualification</option>
              ${QUALIFICATIONS.map((item) => `<option ${profile?.highest_qualification === item ? "selected" : ""}>${escapeHtml(item)}</option>`).join("")}
            </select>
            <label class="field-label" for="on-rank">Academic position / rank</label>
            <select class="form-control" id="on-rank" name="academic_rank">
              <option value="">Choose your position</option>
              ${ACADEMIC_RANKS.map((item) => `<option ${profile?.academic_rank === item ? "selected" : ""}>${escapeHtml(item)}</option>`).join("")}
            </select>
            <label class="field-label" for="on-institution">Institution</label>
            <input class="form-control" id="on-institution" name="institution_name" value="${escapeHtml(profile?.institution_name || "")}" placeholder="University, college or institution" />
            <div class="field-row">
              <div class="field-grow"><label class="field-label" for="on-faculty">Faculty / school</label><input class="form-control" id="on-faculty" name="faculty_name" value="${escapeHtml(profile?.faculty_name || "")}" placeholder="Faculty or school" /></div>
              <div class="field-grow"><label class="field-label" for="on-dept">Department</label><input class="form-control" id="on-dept" name="department_name" value="${escapeHtml(profile?.department_name || "")}" placeholder="Department" /></div>
            </div>
          </section>

          <section class="onboarding-step" data-onboarding-step="3" hidden>
            <span class="eyebrow">YOUR TEACHING AND ACADEMIC WORK</span>
            <h1>What do you teach?</h1>
            <p>Select your main field and the levels you teach. Your academic tasks have a separate page.</p>
            <label class="field-label" for="on-discipline">Primary discipline</label>
            <input class="form-control" id="on-discipline" name="primary_discipline" list="discipline-options" value="${escapeHtml(profile?.primary_discipline || "")}" placeholder="e.g. Political Science" />
            <datalist id="discipline-options">${DISCIPLINES.map((item) => `<option value="${escapeHtml(item)}"></option>`).join("")}</datalist>
            <label class="field-label" for="on-secondary-disciplines">Other disciplines <span class="optional">Optional, separated by commas</span></label>
            <input class="form-control" id="on-secondary-disciplines" name="secondary_disciplines" value="${escapeHtml(currentDisciplines)}" placeholder="e.g. Public Policy, International Relations" />
            <fieldset class="onboarding-choice-set">
              <legend>Student levels you teach</legend>
              <div class="selection-grid">${ACADEMIC_LEVELS.map((level) => `<label class="selection-chip"><input type="checkbox" name="teaching_levels" value="${escapeHtml(level)}" ${currentLevels.includes(level) ? "checked" : ""}/><span>${escapeHtml(level)}</span></label>`).join("")}</div>
            </fieldset>
          </section>

          <section class="onboarding-step" data-onboarding-step="4" hidden>
            <span class="eyebrow">YOUR ACADEMIC WORK</span>
            <h1>What would you like help with?</h1>
            <p>Choose the tasks that would save you time. You can select more than one.</p>
            <fieldset class="onboarding-choice-set">
              <div class="selection-list">${USE_CASE_OPTIONS.map((item) => `<label class="selection-row"><input type="checkbox" name="primary_use_cases" value="${item.value}" ${currentUses.includes(item.value) ? "checked" : ""}/><span>${escapeHtml(item.label)}</span></label>`).join("")}</div>
            </fieldset>
          </section>

          <section class="onboarding-step" data-onboarding-step="5" hidden>
            <span class="eyebrow">MAKE YOUR WORKSPACE YOURS</span>
            <h1>Almost ready.</h1>
            <p>Set your language and regional preferences. You can change appearance and accessibility any time in Settings.</p>
            <label class="field-label" for="on-language">Preferred language</label>
            ${aiLanguageSelect("on-language", "preferred_language", profile?.preferred_language || "en")}
            <label class="field-label" for="on-country">Country</label>
            ${countrySelect("on-country", "country", profile?.country || "")}
            <label class="field-label" for="on-time-zone">Time zone</label>
            <input class="form-control" id="on-time-zone" name="time_zone" value="${escapeHtml(profile?.time_zone || Intl.DateTimeFormat().resolvedOptions().timeZone || "Africa/Lagos")}" placeholder="e.g. Africa/Lagos" />
            <label class="field-label" for="on-biography">A little about your teaching <span class="optional">Optional</span></label>
            <textarea class="form-control textarea" id="on-biography" name="biography" rows="3" maxlength="1200" placeholder="Your teaching interests, approach or academic focus">${escapeHtml(profile?.biography || "")}</textarea>
            <div class="onboarding-summary"><span>${icon("shield", 17)}</span><p>Your profile is private to your account. You can edit it later, and you remain responsible for reviewing AI-generated academic work.</p></div>
          </section>

          <div class="onboarding-actions">
            <button type="button" class="button button-secondary" id="onboarding-back" data-action="onboarding-back" hidden>Back</button>
            <button type="button" class="button button-primary" id="onboarding-next" data-action="onboarding-next">Continue ${icon("arrow", 16)}</button>
            <button type="submit" class="button button-primary" id="onboarding-finish" hidden ${busy ? "disabled" : ""}>${busy ? "Saving…" : "Finish setup " + icon("check", 16)}</button>
          </div>
        </form>
        <p class="onboarding-foot">You can update your academic profile and preferences at any time in Settings.</p>
      </div>
    </div>`;
}

function authView() {
  const signup = authMode === "signup";
  return `
    <div class="auth-screen auth-screen-v2">
      <section class="auth-visual">
        <div class="auth-brand">${brandMark()}<span>LECTURENEX</span></div>
        <div class="auth-visual-content">
          <span class="auth-kicker">YOUR ACADEMIC WORKSPACE</span>
          <h1>Make more room<br/>for <em>great teaching.</em></h1>
          <p>One thoughtful workspace for your courses, teaching materials, assessments and research.</p>
          <div class="auth-feature-list">
            <div>${icon("book", 18)} <span>Keep your courses organised</span></div>
            <div>${icon("sparkles", 18)} <span>Prepare academic work with AI</span></div>
            <div>${icon("library", 18)} <span>Find your saved work when you need it</span></div>
          </div>
        </div>
        <div class="auth-visual-footer">A clearer space for academic work.</div>
      </section>
      <section class="auth-panel auth-panel-v2">
        <div class="auth-form-wrap auth-form-wrap-v2">
          <div class="auth-mobile-brand">${brandMark()}<strong>LECTURENEX</strong></div>
          ${uiLanguageControl("auth-ui-language")}
          <div class="auth-mode-switch" role="group" aria-label="Choose sign-in or account creation">
            <button type="button" data-action="set-auth-mode" data-mode="signin" class="${signup ? "" : "active"}">Sign in</button>
            <button type="button" data-action="set-auth-mode" data-mode="signup" class="${signup ? "active" : ""}">Create account</button>
          </div>
          <span class="eyebrow">${signup ? "CREATE YOUR ACCOUNT" : "WELCOME BACK"}</span>
          <h2>${signup ? "Create your account" : "Sign in to your workspace"}</h2>
          <p class="auth-subtitle">${signup ? "Start organising your academic work in one place." : "Your courses and saved work are waiting for you."}</p>
          ${flashNotice()}
          <form id="auth-form" class="form-stack auth-form auth-form-v2" novalidate>
            ${signup ? `
              <div class="floating-field">
                <input id="auth-name" name="name" type="text" required maxlength="120" autocomplete="name" placeholder=" " />
                <label for="auth-name">Full name</label>
              </div>` : ""}
            <div class="floating-field">
              <input id="auth-email" name="email" type="email" required autocomplete="email" placeholder=" " />
              <label for="auth-email">Email address</label>
            </div>
            <div class="password-label">
              ${!signup ? '<button type="button" class="text-action small-text" data-action="forgot-password">Forgot password?</button>' : ""}
            </div>
            <div class="floating-field password-field">
              <input id="auth-password" name="password" type="password" required minlength="8" autocomplete="${signup ? "new-password" : "current-password"}" placeholder=" " />
              <label for="auth-password">${signup ? "Create password" : "Password"}</label>
              <button type="button" class="password-toggle" data-action="toggle-password" aria-label="Show password">${icon("eye", 18)}</button>
            </div>
            ${signup ? `
              <div class="terms-consent">
                <label for="accept-terms"><input id="accept-terms" type="checkbox" name="accept" required /><span>I agree to the terms of use.</span></label>
                <a href="#terms" data-page="terms">Read terms</a>
              </div>` : ""}
            <div class="auth-form-error" id="auth-form-error" aria-live="polite"></div>
            <button class="button button-primary full-width auth-submit" type="submit">
              ${signup ? "Create account " + icon("arrow", 16) : "Sign in " + icon("arrow", 16)}
            </button>
          </form>
          <p class="auth-switch">${signup ? "Already have an account?" : "New to LECTURENEX?"}
            <button type="button" data-action="toggle-auth">${signup ? "Sign in" : "Create an account"}</button>
          </p>
          <p class="auth-legal">By continuing, you agree to use AI-generated work responsibly. <a href="#privacy" data-page="privacy">Privacy</a> · <a href="#terms" data-page="terms">Terms</a></p>
        </div>
        <div class="auth-company">by <a href="${PRODUCT_WEBSITE_URL}" target="_blank" rel="noopener noreferrer">LECTURENEX website</a> · <a href="mailto:${PRIVACY_EMAIL}">Support</a></div>
      </section>
    </div>`;
}

function passwordResetView() {
  return `
    <div class="auth-screen">
      <div class="auth-visual">
        <div class="auth-brand">${brandMark()}<span>LECTURENEX</span></div>
        <div class="auth-visual-content"><span class="auth-kicker">SECURE ACCOUNT ACCESS</span><h1>Choose a new<br/><em>password.</em></h1><p>Set a strong password to protect your academic workspace.</p></div>
        <div class="auth-visual-footer">by Davonium Technologies</div>
      </div>
      <div class="auth-panel"><div class="auth-form-wrap"><div class="auth-mobile-brand">${brandMark()}<strong>LECTURENEX</strong></div><span class="eyebrow">PASSWORD RECOVERY</span><h2>Set a new password</h2><p class="auth-subtitle">Choose at least 8 characters. Use a password you do not use on another website.</p>
        ${flashNotice()}
        <form id="password-reset-form" class="form-stack"><label class="field-label" for="new-password">New password</label><input class="form-control" id="new-password" name="password" type="password" minlength="8" required autocomplete="new-password" placeholder="At least 8 characters"/><label class="field-label" for="confirm-password">Confirm new password</label><input class="form-control" id="confirm-password" name="confirm_password" type="password" minlength="8" required autocomplete="new-password" placeholder="Enter it again"/><button class="button button-primary full-width auth-submit" type="submit" ${busy ? "disabled" : ""}>${busy ? "Updating…" : "Update password"}</button></form>
      </div><div class="auth-company">by <a href="${PRODUCT_WEBSITE_URL}" target="_blank" rel="noopener noreferrer">LECTURENEX website</a> · <a href="mailto:${PRIVACY_EMAIL}">Support</a></div></div>
    </div>`;
}

function courseModal() {
  if (modal !== "course") return "";
  const editingCourse = editingCourseId ? courses.find((course) => course.id === editingCourseId) : null;
  const isEditing = !!editingCourse;
  const hasExtraDetails = !!(editingCourse && (editingCourse.academic_year || editingCourse.semester || editingCourse.credit_units !== null || editingCourse.course_outline));
  return `
    <div class="modal-backdrop" data-action="close-modal">
      <section class="modal-card course-modal-card" role="dialog" aria-modal="true" aria-labelledby="course-modal-title">
        <div class="modal-heading">
          <div><span class="eyebrow">YOUR TEACHING</span><h2 id="course-modal-title">${isEditing ? "Edit course" : "Add a course"}</h2><p>${isEditing ? "Update the information that organises this course." : "Start with the course name and student level. More details are optional."}</p></div>
          <button class="icon-button" type="button" data-action="close-modal" aria-label="Close">${icon("close")}</button>
        </div>
        <form id="course-form" class="form-stack">
          <label class="field-label" for="course-title">Course name <span class="required">Required</span></label>
          <input class="form-control" id="course-title" name="title" required maxlength="180" value="${escapeHtml(editingCourse?.title || modalCourseTitle)}" placeholder="e.g. Introduction to Political Science" />
          <div class="field-row">
            <div class="field-grow"><label class="field-label" for="course-code">Course code <span class="optional">Optional</span></label><input class="form-control" id="course-code" name="course_code" value="${escapeHtml(editingCourse?.course_code || "")}" placeholder="e.g. POL 101" /></div>
            <div class="field-grow"><label class="field-label" for="course-level">Student level <span class="required">Required</span></label><select class="form-control" id="course-level" name="academic_level" required><option value="">Choose student level</option>${ACADEMIC_LEVELS.map((level) => `<option value="${escapeHtml(level)}" ${editingCourse?.academic_level === level ? "selected" : ""}>${escapeHtml(level)}</option>`).join("")}</select></div>
          </div>
          <label class="field-label" for="course-description">What is this course about? <span class="optional">Optional</span></label>
          <textarea class="form-control textarea" id="course-description" name="description" rows="3" placeholder="A short description to help organise your teaching work.">${escapeHtml(editingCourse?.description || "")}</textarea>
          <details class="course-extra-fields" ${hasExtraDetails ? "open" : ""}>
            <summary>More course details <span class="optional">Optional</span></summary>
            <div class="field-row">
              <div class="field-grow"><label class="field-label" for="course-year">Academic year</label><input class="form-control" id="course-year" name="academic_year" value="${escapeHtml(editingCourse?.academic_year || "")}" placeholder="e.g. 2026/2027" /></div>
              <div class="field-grow"><label class="field-label" for="course-semester">Semester</label><select class="form-control" id="course-semester" name="semester"><option value="">Choose semester</option>${["First Semester", "Second Semester", "Third Semester", "Full Session", "Other"].map((value) => `<option value="${value}" ${editingCourse?.semester === value ? "selected" : ""}>${value}</option>`).join("")}</select></div>
            </div>
            <label class="field-label" for="course-credit-units">Credit units</label><input class="form-control" id="course-credit-units" name="credit_units" type="number" min="0" max="30" step="1" value="${editingCourse?.credit_units ?? ""}" placeholder="e.g. 3" />
            <label class="field-label" for="course-outline">Course outline and learning outcomes</label><textarea class="form-control textarea" id="course-outline" name="course_outline" rows="5" placeholder="Add topics, course outline or learning outcomes.">${escapeHtml(editingCourse?.course_outline || "")}</textarea>
          </details>
          <div class="modal-actions"><button type="button" class="button button-secondary" data-action="close-modal">Cancel</button><button type="submit" class="button button-primary">${isEditing ? "Save course changes" : "Create course"}</button></div>
        </form>
      </section>
    </div>`;
}

function workflowDecisionSheet(): string {
  if (!workflowPromptOpen || !generatedDocument || !generatedTask) return "";
  const next = ({
    research_summary: { task: "lesson_plan", label: "lesson plan", detail: "Turn the approved research into a structured, outcome-led lesson plan." },
    lesson_plan: { task: "lecture_notes", label: "lecture notes", detail: "Build teachable notes from the lesson plan you just approved." },
    lecture_notes: { task: "exam_questions", label: "exam questions", detail: "Create an assessment that follows the concepts covered in your lecture notes." },
    exam_questions: { task: "marking_guide", label: "marking guide", detail: "Prepare a transparent marking guide for the assessment you just created." },
  } as Record<string,{task:string;label:string;detail:string}>)[generatedTask];
  if (!next) return "";
  return `
    <div class="workflow-prompt-backdrop" data-action="dismiss-workflow-prompt">
      <section class="workflow-prompt" role="dialog" aria-modal="true" aria-labelledby="workflow-prompt-title" aria-describedby="workflow-prompt-description">
        <div class="workflow-prompt-mark">${icon("sparkles",24)}</div>
        <span class="eyebrow">YOUR NEXT ACADEMIC STEP</span>
        <h2 id="workflow-prompt-title">Continue building your teaching materials?</h2>
        <p id="workflow-prompt-description">${escapeHtml(next.detail)}</p>
        <div class="workflow-prompt-source"><span>${icon("file-check",16)}</span><div><small>APPROVED SOURCE</small><strong>${escapeHtml(generatedDocument.title)}</strong></div></div>
        <div class="workflow-prompt-actions">
          <button type="button" class="button button-primary" data-action="workflow-next" data-task="${next.task}" id="workflow-prompt-continue">Continue to ${next.label} ${icon("arrow",16)}</button>
          <button type="button" class="workflow-prompt-later" data-action="dismiss-workflow-prompt">Not now, review my document first</button>
        </div>
        <p class="workflow-prompt-foot">${icon("shield-check",14)} Nothing else is generated until you approve the next step.</p>
      </section>
    </div>`;
}

function exportDialogView(): string {
  if (!exportTarget) return "";
  return `
    <div class="export-dialog-backdrop" role="presentation" data-action="close-export">
      <section class="export-dialog" role="dialog" aria-modal="true" aria-labelledby="export-dialog-title">
        <div class="export-dialog-top"><span class="export-dialog-icon">${icon("presentation",22)}</span><button type="button" class="icon-button small" data-action="close-export" aria-label="Close export options">${icon("close",17)}</button></div>
        <span class="eyebrow">LECTURENEX PUBLISHING</span>
        <h2 id="export-dialog-title">Export your academic work</h2>
        <p class="export-dialog-copy">Choose the edition that matches the people who will use this material.</p>
        <div class="export-target-preview"><span>${icon("file-text",17)}</span><div><strong>${escapeHtml(exportTarget.title)}</strong><small>${escapeHtml((exportTarget.documentType || "Academic material").replaceAll("_"," "))}</small></div></div>
        <div class="export-audience-choice" role="group" aria-label="Choose document edition">
          <button type="button" class="export-audience-option ${exportAudience === "student" ? "is-selected" : ""}" data-action="select-export-audience" data-audience="student" aria-pressed="${exportAudience === "student"}"><strong>Student Edition</strong><small>Student-facing learning material; excludes lecturer-only notes and answer keys.</small></button>
          <button type="button" class="export-audience-option ${exportAudience === "lecturer" ? "is-selected" : ""}" data-action="select-export-audience" data-audience="lecturer" aria-pressed="${exportAudience === "lecturer"}"><strong>Lecturer Edition</strong><small>Teaching notes, presenter guidance and assessment support where present in the source.</small></button>
        </div>
        <button type="button" class="export-identity-choice" data-action="toggle-export-identity" aria-pressed="${exportIncludeLecturerIdentity}">
          <span class="export-identity-check">${exportIncludeLecturerIdentity ? icon("check",14) : ""}</span>
          <span><strong>Include my lecturer name and institution</strong><small>Optional. Off by default, especially for student-facing handouts.</small></span>
          <span class="export-identity-state">${exportIncludeLecturerIdentity ? "Included" : "Not included"}</span>
        </button>
        <div class="export-brand-choice"><span><strong>LECTURENEX publishing mark</strong><small>A discreet LECTURENEX mark remains on the exported file.</small></span></div>
        <div class="export-format-list">
          <button type="button" class="export-format-option" data-action="export-slides"><span class="export-format-icon pptx">${icon("presentation",21)}</span><span><strong>PowerPoint slide deck</strong><small>Editable .pptx · 16:9 teaching slides</small></span><span class="export-format-arrow">${icon("arrow",17)}</span></button>
          <button type="button" class="export-format-option" data-action="export-pdf"><span class="export-format-icon pdf">${icon("file-text",21)}</span><span><strong>PDF handout</strong><small>${translateUiText("Multi-page A4 handout · Ready to print or share", uiLanguage)}</small></span><span class="export-format-arrow">${icon("arrow",17)}</span></button>
          <button type="button" class="export-format-option" data-action="export-word"><span class="export-format-icon docx">${icon("file-text",21)}</span><span><strong>${translateUiText("Word document",uiLanguage)}</strong><small>${translateUiText("Editable DOCX document with headings and tables",uiLanguage)}</small></span><span class="export-format-arrow">${icon("arrow",17)}</span></button>
          <button type="button" class="export-format-option" data-action="export-workbook"><span class="export-format-icon xlsx">${icon("table",21)}</span><span><strong>${translateUiText("Excel workbook",uiLanguage)}</strong><small>${translateUiText("XLSX workbook with an overview and structured tables",uiLanguage)}</small></span><span class="export-format-arrow">${icon("arrow",17)}</span></button>
          <button type="button" class="export-format-option" data-action="export-csv"><span class="export-format-icon csv">${icon("file-spreadsheet",21)}</span><span><strong>${translateUiText("CSV data",uiLanguage)}</strong><small>${translateUiText("Portable CSV data for spreadsheet tools",uiLanguage)}</small></span><span class="export-format-arrow">${icon("arrow",17)}</span></button>
        </div>
        <p class="export-dialog-footnote">Your file is prepared on this device. Review academic content before sharing.</p>
      </section>
    </div>`;
}
function guideView(): string {
  const t = (value: string) => translateUiText(value, uiLanguage);
  const formatLibraryBytes = (bytes: number) => bytes <= 0 ? "0 KB" : bytes < 1024 * 1024 ? Math.max(1, Math.round(bytes / 1024)) + " KB" : (bytes / (1024 * 1024)).toFixed(1) + " MB";
  const libraryDocumentPercent = accountUsage.available ? Math.min(100, Math.round(accountUsage.libraryDocumentsUsed / Math.max(1, accountUsage.maxLibraryDocuments) * 100)) : 0;
  const libraryStoragePercent = accountUsage.available ? Math.min(100, Math.round(accountUsage.libraryBytesUsed / Math.max(1, accountUsage.maxLibraryBytes) * 100)) : 0;
  const nextCreditLabel = !accountUsage.available
    ? t("Usage has not synced")
    : accountUsage.remaining >= accountUsage.dailyLimit
      ? t("Your full allowance is available")
      : accountUsage.nextCreditAt
        ? formatCreditCountdown(accountUsage.nextCreditAt)
        : t("Checking next unlock…");
  const nextCreditMarkup = accountUsage.nextCreditAt && accountUsage.remaining < accountUsage.dailyLimit
    ? `<strong data-usage-countdown data-next-credit-at="${escapeHtml(accountUsage.nextCreditAt)}">${escapeHtml(nextCreditLabel)}</strong>`
    : `<strong>${escapeHtml(nextCreditLabel)}</strong>`;
  return `
    <section class="guide-page">
      <header class="guide-hero">
        <div><span class="eyebrow">${t("LECTURENEX LEARNING CENTRE")}</span><h2>${t("Guidance & insights")}</h2><p>${t("A simple, step-by-step guide to creating, saving, exporting and sharing your academic work.")}</p></div>
        <button type="button" class="button button-primary" data-page="create">${icon("sparkles",16)} ${t("Start creating")}</button>
      </header>
      <div class="guide-replay-actions"><button type="button" class="button button-secondary" data-action="replay-welcome">${icon("sparkles",15)} Show welcome card</button><button type="button" class="button button-secondary" data-action="reset-context-help">${icon("info",15)} Show page tips again</button></div>
      <div class="guide-step-grid">
        <article class="guide-step-card"><span class="guide-step-number">01</span><div><h3>${t("Set up your workspace")}</h3><p>${t("Complete your academic profile and add the courses you teach. This helps LECTURENEX keep your work organised around your teaching.")}</p></div></article>
        <article class="guide-step-card"><span class="guide-step-number">02</span><div><h3>${t("Create academic work")}</h3><p>${t("Open Create, choose a task such as a lesson plan, lecture notes or assessment, then provide the course, topic and instructions.")}</p></div></article>
        <article class="guide-step-card"><span class="guide-step-number">03</span><div><h3>${t("Review and save")}</h3><p>${t("Read the generated material, make any corrections, and save it. Your saved documents are kept in My Library so you can return to them.")}</p></div></article>
        <article class="guide-step-card"><span class="guide-step-number">04</span><div><h3>${t("Export and share")}</h3><p>${t("Open Export and choose PowerPoint for editable teaching slides or PDF for a print-ready handout. After the file is prepared, tap the share icon to open your device's app chooser.")}</p></div></article>
      </div>
      <section class="guide-insights-grid" aria-label="${t("Your account limits and usage")}">
        <article class="guide-insight-card guide-ai-insight">
          <div class="guide-insight-heading"><span class="guide-insight-icon">${icon("sparkles",19)}</span><div><span class="eyebrow">${t("YOUR AI ALLOWANCE")}</span><h3>${t("Credits and next unlock")}</h3></div></div>
          <div class="guide-insight-balance"><strong>${accountUsage.available ? accountUsage.remaining : "—"}</strong><span>${t("credits remaining")}</span><small>${t("of")} ${accountUsage.dailyLimit} ${t("per rolling 24 hours")}</small></div>
          <div class="guide-insight-progress" role="progressbar" aria-label="${t("AI credits used")}" aria-valuemin="0" aria-valuemax="${accountUsage.dailyLimit}" aria-valuenow="${accountUsage.used}"><span style="width:${accountUsage.available ? Math.min(100, Math.round(accountUsage.used / Math.max(1, accountUsage.dailyLimit) * 100)) : 0}%"></span></div>
          <div class="guide-insight-row"><span>${t("Successful generations used")}</span><strong>${accountUsage.available ? accountUsage.used + " / " + accountUsage.dailyLimit : "—"}</strong></div>
          <div class="guide-next-credit"><span>${t("Next credit unlocks in")}</span>${nextCreditMarkup}</div>
          <p>${t("Each successful generation returns one credit when it reaches 24 hours old. This is a rolling window, not a midnight reset.")}</p>
          <button type="button" class="button button-secondary" data-page="usage">${icon("refresh-cw",15)} ${t("View all usage and plan limits")}</button>
        </article>
        <article class="guide-insight-card guide-library-insight">
          <div class="guide-insight-heading"><span class="guide-insight-icon">${icon("library",19)}</span><div><span class="eyebrow">${t("YOUR PRIVATE LIBRARY")}</span><h3>${t("Saved work and storage")}</h3></div></div>
          <div class="guide-insight-metric"><div class="guide-insight-row"><span>${t("Saved documents")}</span><strong>${accountUsage.available ? accountUsage.libraryDocumentsUsed + " / " + accountUsage.maxLibraryDocuments : t("Awaiting sync")}</strong></div><div class="guide-insight-progress" role="progressbar" aria-label="${t("Saved document capacity")}" aria-valuemin="0" aria-valuemax="${accountUsage.maxLibraryDocuments}" aria-valuenow="${accountUsage.available ? accountUsage.libraryDocumentsUsed : 0}"><span style="width:${libraryDocumentPercent}%"></span></div></div>
          <div class="guide-insight-metric"><div class="guide-insight-row"><span>${t("Saved content storage")}</span><strong>${accountUsage.available ? formatLibraryBytes(accountUsage.libraryBytesUsed) + " / " + formatLibraryBytes(accountUsage.maxLibraryBytes) : t("Awaiting sync")}</strong></div><div class="guide-insight-progress guide-storage-progress" role="progressbar" aria-label="${t("Saved content storage capacity")}" aria-valuemin="0" aria-valuemax="${accountUsage.maxLibraryBytes}" aria-valuenow="${accountUsage.available ? accountUsage.libraryBytesUsed : 0}"><span style="width:${libraryStoragePercent}%"></span></div></div>
          <p>${t("These are account capacity limits, not daily or monthly counters. Saved work remains until you delete it or your plan changes. Storage measures saved titles, text and structured content; it is not PDF or PowerPoint file storage.")}</p>
          <button type="button" class="button button-secondary" data-page="usage">${icon("settings",15)} ${t("View all workspace limits")}</button>
        </article>
        <article class="guide-insight-card guide-workspace-insight">
          <div class="guide-insight-heading"><span class="guide-insight-icon">${icon("graduation-cap",19)}</span><div><span class="eyebrow">${t("YOUR TEACHING WORKSPACE")}</span><h3>${t("Courses and creation limits")}</h3></div></div>
          <div class="guide-insight-metric"><div class="guide-insight-row"><span>${t("Courses")}</span><strong>${accountUsage.available ? accountUsage.coursesUsed + " / " + accountUsage.maxCourses : t("Awaiting sync")}</strong></div><div class="guide-insight-progress" role="progressbar" aria-label="${t("Course capacity")}" aria-valuemin="0" aria-valuemax="${accountUsage.maxCourses}" aria-valuenow="${accountUsage.available ? accountUsage.coursesUsed : 0}"><span style="width:${accountUsage.available ? Math.min(100,Math.round(accountUsage.coursesUsed/Math.max(1,accountUsage.maxCourses)*100)) : 0}%"></span></div></div>
          <div class="guide-insight-row"><span>${t("Active AI workflows")}</span><strong>${accountUsage.available ? accountUsage.activeWorkflowsUsed + " / " + accountUsage.maxActiveWorkflows : "—"}</strong></div>
          <div class="guide-insight-row"><span>${t("Questions per exam")}</span><strong>${accountUsage.available ? accountUsage.maxExamQuestions : "—"}</strong></div>
          <div class="guide-insight-row"><span>${t("Slides per presentation")}</span><strong>${accountUsage.available ? accountUsage.maxPresentationSlides : "—"}</strong></div>
          <p>${t("Your plan controls these creation limits. Larger options remain visible in the forms and are marked when they require a higher plan.")}</p>
          <button type="button" class="button button-secondary" data-page="usage">${icon("settings",15)} ${t("View complete plan limits")}</button>
        </article>
      </section>
      <section class="guide-phone-panel">
        <div class="guide-panel-icon">${icon("smartphone",22)}</div>
        <div><span class="eyebrow">${t("ON YOUR PHONE")}</span><h3>${t("Opening and sharing PowerPoint")}</h3><p>${t("Android may download a .pptx file instead of opening it automatically. This is normal. Install Microsoft PowerPoint or WPS Office to open and edit the presentation on your phone.")}</p><p>${t("To send it to someone, export the presentation, tap the share icon on the notification, then choose WhatsApp, Gmail or another app. Send it as a document attachment.")}</p><p>${t("If the share chooser does not appear, open LECTURENEX in Chrome and try again. Some in-app browsers do not support sharing files.")}</p></div>
      </section>
      <div class="guide-tip-grid">
        <article class="guide-tip-card"><span class="guide-tip-icon">${icon("file-text",19)}</span><h3>${t("PDF handouts")}</h3><p>${t("PDF is best for printing and sharing a consistent handout. It may open in your browser or a PDF reader; both are normal.")}</p></article>
        <article class="guide-tip-card"><span class="guide-tip-icon">${icon("presentation",19)}</span><h3>${t("PowerPoint presentations")}</h3><p>${t("PowerPoint is editable. If your phone's file manager cannot open it, choose Open with PowerPoint or WPS Office, or share the file to one of those apps.")}</p></article>
        <article class="guide-tip-card"><span class="guide-tip-icon">${icon("library",19)}</span><h3>${t("Your library and offline work")}</h3><p>${t("Use My Library for saved academic documents. Offline drafts remain on your device; AI generation and cloud synchronisation need an internet connection.")}</p></article>
      </div>
      <div class="guide-bottom-actions"><button type="button" class="button button-secondary" data-page="home">${icon("arrow-left",16)} ${t("Back to home")}</button><button type="button" class="button button-primary" data-page="library">${icon("library",16)} ${t("Open my library")}</button></div>
    </section>`;
}

async function refreshNotificationBadge(): Promise<void> {
  const requestedUserId = currentUser?.id;
  if (!requestedUserId || !navigator.onLine) { unreadNotifications = 0; updateNotificationBell(); return; }
  try {
    const latestCount = await unreadNotificationCount();
    // A request started for a previous session must never paint its badge on the next account.
    if (currentUser?.id !== requestedUserId) return;
    unreadNotifications = latestCount;
  } catch (error) {
    if (currentUser?.id === requestedUserId) console.warn("Notification badge could not refresh:", error);
  }
  if (currentUser?.id === requestedUserId) updateNotificationBell();
}
function updateNotificationBell(): void {
  const bell = document.querySelector<HTMLButtonElement>(".notification-bell");
  if (!bell) return;
  const count = bell.querySelector<HTMLElement>(".notification-count");
  if (unreadNotifications > 0) {
    if (count) count.textContent = unreadNotifications > 99 ? "99+" : String(unreadNotifications);
    else bell.insertAdjacentHTML("beforeend", `<span class="notification-count">${unreadNotifications > 99 ? "99+" : unreadNotifications}</span>`);
    bell.setAttribute("aria-label", `Notifications, ${unreadNotifications} unread`);
  } else {
    count?.remove();
    bell.setAttribute("aria-label", "Notifications");
  }
}
async function loadNotificationPreferencesForUser(userId: string): Promise<void> {
  try {
    const preferences = await loadNotificationPreferences(userId);
    // Preference reads can finish after an account switch; discard stale results.
    if (currentUser?.id !== userId) return;
    notificationPreferences = preferences;
    notificationPreferencesLoadedFor = userId;
    if (preferences.push_enabled && typeof Notification !== "undefined" &&
        Notification.permission === "granted" && navigator.onLine) {
      void enablePushNotifications(userId).catch((error) => console.warn("Push device token refresh failed:", error));
    }
    render();
  } catch (error) {
    if (currentUser?.id === userId) console.warn("Notification preferences could not load:", error);
  }
}
async function loadNotificationPage(): Promise<void> {
  const requestedUserId = currentUser?.id;
  if (!requestedUserId) return;
  localStorage.setItem(`lecturenex:notification-invite-eligible:${requestedUserId}`, "1");
  notificationsLoading = true; notificationsError = "";
  render();
  try {
    const rows = await listNotifications(50);
    // RLS protects the database, while this identity check protects the UI from
    // a late response belonging to the account that was signed in previously.
    if (currentUser?.id !== requestedUserId) return;
    notificationRows = rows;
    await refreshNotificationBadge();
  } catch (error) {
    if (currentUser?.id === requestedUserId) {
      notificationsError = error instanceof Error ? error.message : "Could not load notifications.";
    }
  } finally {
    if (currentUser?.id === requestedUserId) {
      notificationsLoading = false;
      if (page === "notifications") render();
    }
  }
}
function localizeNotificationTitle(title: string): string {
  return translateUiText(title, uiLanguage);
}

function localizeNotificationBody(body: string): string {
  const generated = body.match(/^(.+) has been generated and saved to My Library\.$/);
  if (generated) {
    return translateUiText("{document} has been generated and saved to My Library.", uiLanguage)
      .replace("{document}", generated[1]);
  }
  const paymentConfirmed = body.match(/^Your (.+) payment has been confirmed\.$/);
  if (paymentConfirmed) {
    return translateUiText("Your {plan} payment has been confirmed.", uiLanguage)
      .replace("{plan}", paymentConfirmed[1]);
  }
  const paymentFailed = body.match(/^We could not confirm your (.+) payment\. Please review your billing details\.$/);
  if (paymentFailed) {
    return translateUiText("We could not confirm your {plan} payment. Please review your billing details.", uiLanguage)
      .replace("{plan}", paymentFailed[1]);
  }
  const renewed = body.match(/^Your (.+) subscription has been renewed successfully\.$/);
  if (renewed) {
    return translateUiText("Your {plan} subscription has been renewed successfully.", uiLanguage)
      .replace("{plan}", renewed[1]);
  }
  const expired = body.match(/^Your (.+) subscription has expired\. Review Plans & Usage to choose what works for you\.$/);
  if (expired) {
    return translateUiText("Your {plan} subscription has expired. Review Plans & Usage to choose what works for you.", uiLanguage)
      .replace("{plan}", expired[1]);
  }
  return translateUiText(body, uiLanguage);
}

function notificationsView(): string {
  const selectedNotification = notificationRows.find((item) => item.id === selectedNotificationId);
  if (selectedNotification) {
    return `<section class="notifications-page notification-detail-page"><div class="notifications-heading"><div><span class="eyebrow">${translateUiText("NOTIFICATION DETAILS", uiLanguage)}</span><h2>${escapeHtml(localizeNotificationTitle(selectedNotification.title))}</h2><p>${escapeHtml(new Intl.DateTimeFormat(undefined,{dateStyle:"full",timeStyle:"short"}).format(new Date(selectedNotification.created_at)))}</p></div></div><article class="notification-release-card"><div class="notification-release-success"><span class="notification-release-icon">${icon("check-circle",30)}</span><span class="eyebrow">${translateUiText("LECTURENEX UPDATE", uiLanguage)}</span><h1>${escapeHtml(localizeNotificationTitle(selectedNotification.title))}</h1><p>${escapeHtml(localizeNotificationBody(selectedNotification.body))}</p></div><div class="notification-release-actions"><a class="button button-primary" href="${escapeHtml(selectedNotification.action_url || APP_URL)}">${icon("external-link",17)} ${translateUiText("Open LECTURENEX", uiLanguage)}</a><button type="button" class="button button-secondary" data-action="back-notification-list">${translateUiText("Back to notifications", uiLanguage)}</button></div></article></section>`;
  }
  return `
    <section class="notifications-page">
      <div class="notification-page-banner">
        <div class="notification-banner-stars" aria-hidden="true"><span>✦</span><span>✧</span><span>✦</span><span>✧</span></div>
        <div class="notifications-heading">
          <div><span class="eyebrow">YOUR WORKSPACE UPDATES</span><h2>Notifications</h2><p>Important academic, account and service updates in one place.</p></div>
          ${unreadNotifications > 0 ? '<button type="button" class="button button-secondary" data-action="mark-all-notifications-read">Mark all as read</button>' : ""}
        </div>
        <div class="notification-banner-foot"><span class="notification-live-dot"></span><span>Private to your signed-in account</span><span class="notification-banner-sparkle" aria-hidden="true">✧</span></div>
      </div>
      ${notificationsError ? `<div class="notice notice-error" role="alert">${escapeHtml(notificationsError)}</div>` : ""}
      ${notificationsLoading && !notificationRows.length ? '<div class="loading-line">Loading notifications…</div>' : ""}
      ${!notificationsLoading && !notificationsError && !notificationRows.length ? `<div class="notifications-empty"><span class="settings-symbol">${icon("bell",24)}</span><h3>You are all caught up</h3><p>When something important happens in your Lecturenex workspace, it will appear here.</p><button type="button" class="button button-secondary" data-page="settings">Notification settings</button></div>` : ""}
      <div class="notification-list" aria-live="polite" aria-relevant="additions removals">
        ${notificationRows.map((item) => { const category = ["billing","academic","security","product","system"].includes(item.category) ? item.category : "system"; const categoryIcon = category === "billing" ? "credit-card" : category === "academic" ? "graduation" : category === "security" ? "shield-check" : category === "product" ? "sparkles" : "bell"; return `<article class="notification-item notification-item-${category} ${item.read_at ? "is-read" : "is-unread"}">
          <span class="notification-category-icon notification-category-${category}" aria-hidden="true">${icon(categoryIcon,18)}</span>
          <button type="button" class="notification-item-open" data-action="open-notification" data-id="${escapeHtml(item.id)}">
            <span class="notification-item-copy"><span class="notification-item-meta"><span class="notification-category-label">${escapeHtml(translateUiText(item.category,uiLanguage))}</span><span class="notification-item-date">${escapeHtml(new Intl.DateTimeFormat(undefined,{dateStyle:"medium",timeStyle:"short"}).format(new Date(item.created_at)))}</span></span><strong>${escapeHtml(localizeNotificationTitle(item.title))}</strong><span>${escapeHtml(localizeNotificationBody(item.body))}</span></span>
            ${icon("chevron",17)}
          </button>
          <button type="button" class="icon-button notification-delete" data-action="delete-notification" data-id="${escapeHtml(item.id)}" aria-label="Delete notification" title="Delete notification">${icon("trash",17)}</button>
        </article>`; }).join("")}
      </div>
      <div class="notifications-footer"><button type="button" class="button button-secondary" data-page="settings">Manage notification preferences</button></div>
    </section>`;
}
window.addEventListener("lecturenex:notification", () => {
  void refreshNotificationBadge();
  if (page === "notifications") void loadNotificationPage();
});
window.addEventListener("focus", () => { if (currentUser) { touchAccountActivity(); void refreshNotificationBadge(); } });
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && currentUser) { touchAccountActivity(); void refreshNotificationBadge(); }
});
window.setInterval(() => {
  if (currentUser && navigator.onLine && document.visibilityState === "visible") {
    touchAccountActivity();
    void refreshNotificationBadge();
  }
}, 60_000);

function notificationOptInPrompt(): string {
  if (!currentUser || !notificationPreferencesLoadedFor || notificationPreferencesLoadedFor !== currentUser.id) return "";
  if (typeof Notification === "undefined" || !("serviceWorker" in navigator)) return "";
  if (notificationPreferences.push_enabled && Notification.permission === "granted") return "";
  if (typeof Notification !== "undefined" && Notification.permission === "denied") return "";
  const eligibleKey = `lecturenex:notification-invite-eligible:${currentUser.id}`;
  if (localStorage.getItem(eligibleKey) !== "1") return "";
  const key = `lecturenex:push-prompt-dismissed:${currentUser.id}`;
  if (localStorage.getItem(key)) return "";
  return `<aside class="push-optin-toast" role="status" aria-label="Enable notifications">
    <span class="push-optin-icon">${icon("bell",20)}</span>
    <span class="push-optin-copy"><strong>Stay updated with LECTURENEX</strong><small>Get important updates about your academic work and account, even when this tab is closed.</small></span>
    <button type="button" class="button button-primary push-optin-enable" data-action="prompt-enable-push">Enable</button>
    <button type="button" class="icon-button push-optin-dismiss" data-action="dismiss-push-prompt" aria-label="Not now">${icon("close",16)}</button>
  </aside>`;
}

function welcomeCard(): string {
  if (!currentUser || !profile?.onboarding_completed) return "";
  const key = `lecturenex:welcome-card-v2:${currentUser.id}`;
  if (localStorage.getItem(key) === "1") return "";
  if (page !== "home") return "";
  return `<section class="first-visit-welcome" aria-labelledby="first-visit-welcome-title">
    <span class="welcome-decoration welcome-decoration-one" aria-hidden="true">✦</span><span class="welcome-decoration welcome-decoration-two" aria-hidden="true">✧</span><span class="welcome-decoration welcome-decoration-three" aria-hidden="true">✦</span>
    <div class="welcome-orbit welcome-orbit-one" aria-hidden="true"></div><div class="welcome-orbit welcome-orbit-two" aria-hidden="true"></div>
    <div class="first-visit-welcome-heading"><span class="first-visit-welcome-icon">${icon("sparkles",22)}</span><div><span class="eyebrow">YOUR ACADEMIC WORKSPACE</span><h2 id="first-visit-welcome-title">A more confident way to teach starts here.</h2><p>Welcome to LECTURENEX — one focused workspace to prepare teaching, organise courses and keep your academic work moving.</p></div></div>
    <div class="first-visit-actions">
      <button type="button" class="first-visit-action" data-page="create" data-welcome-dismiss="1"><span>${icon("sparkles",19)}</span><strong>Create teaching materials</strong><small>Build lecture notes, lesson plans and assessments.</small></button>
      <button type="button" class="first-visit-action" data-page="courses" data-welcome-dismiss="1"><span>${icon("graduation",19)}</span><strong>Organise your courses</strong><small>Keep each course and its teaching work together.</small></button>
      <button type="button" class="first-visit-action" data-page="library" data-welcome-dismiss="1"><span>${icon("library",19)}</span><strong>Return to your work</strong><small>Find and continue your saved academic documents.</small></button>
      <button type="button" class="first-visit-action" data-page="offline" data-welcome-dismiss="1"><span>${icon("wifi-off",19)}</span><strong>Work with confidence offline</strong><small>Keep on-device notes and synced work close.</small></button>
    </div>
    <div class="first-visit-welcome-footer"><span>Short introduction · Closes automatically in 10 seconds</span><button type="button" class="button button-secondary" data-action="dismiss-welcome">Continue to workspace</button></div>
    <div class="welcome-countdown" aria-hidden="true"><span></span></div>
  </section>`;
}

function contextualHelpMarkup(): string {
  if (!currentUser || page !== "home") return "";
  if (localStorage.getItem(`lecturenex:welcome-card-v2:${currentUser.id}`) !== "1") return "";
  const key = `lecturenex:welcome-tour-v3:${currentUser.id}`;
  if (localStorage.getItem(key) === "1" || !contextHelpReady) return "";
  const steps = [
    { title:"Your dashboard", body:"See your courses, recent work and shortcuts here.", position:"tour-step-top-right", number:"01" },
    { title:"Create teaching materials", body:"Open Create to prepare notes, lesson plans and assessments.", position:"tour-step-bottom-right", number:"02" },
    { title:"Find your work", body:"Use Courses and Library to return to saved work. Settings has your preferences and help.", position:"tour-step-center", number:"03" },
  ];
  const step = steps[Math.min(contextHelpStep, steps.length - 1)];
  const progress = steps.map((item, index) => `<span class="${index === contextHelpStep ? "is-active" : ""}"></span>`).join("");
  return `<aside class="context-help-card ${step.position}" data-help-key="home" role="status" aria-live="polite" aria-label="Homepage guidance">
    <span class="context-help-icon">${icon("sparkles",19)}</span>
    <div class="context-help-copy"><span class="context-tour-count">${translateUiText("A QUICK TOUR",uiLanguage)} · ${step.number} ${translateUiText("OF 03",uiLanguage)}</span><strong>${translateUiText(step.title,uiLanguage)}</strong><p>${translateUiText(step.body,uiLanguage)}</p><div class="context-tour-progress" aria-hidden="true">${progress}</div></div>
    <button type="button" class="context-help-dismiss" data-action="next-context-help" data-help-key="home" aria-label="${contextHelpStep === 2 ? "Finish guide" : "Next tip"}" title="${contextHelpStep === 2 ? "Finish guide" : "Next tip"}">${contextHelpStep === 2 ? "Done" : "Next"} <span aria-hidden="true">→</span></button>
  </aside>`;
}

function installInvitation(): string {
  if (!currentUser || !installPrompt || window.matchMedia("(display-mode: standalone)").matches) return "";
  const dismissedKey = `lecturenex:install-invite-dismissed:${currentUser.id}`;
  const installedKey = `lecturenex:installed:${currentUser.id}`;
  const eligibleKey = `lecturenex:install-invite-eligible:${currentUser.id}`;
  if (localStorage.getItem(dismissedKey) || localStorage.getItem(installedKey)) return "";
  if (localStorage.getItem(eligibleKey) !== "1" || notificationOptInPrompt()) return "";
  return `<aside class="install-invite-card" role="status" aria-label="Install LECTURENEX">
    <span class="install-invite-icon">${icon("download",20)}</span>
    <span class="install-invite-copy"><strong>Keep LECTURENEX close at hand</strong><small>Install the workspace on this device for a convenient app-like experience. You can keep using the browser either way.</small></span>
    <button type="button" class="button button-primary" data-action="install">Install</button>
    <button type="button" class="icon-button install-invite-dismiss" data-action="dismiss-install-invite" aria-label="Not now">${icon("close",16)}</button>
  </aside>`;
}

function proUpgradeNudgeMarkup(): string {
  if (!currentUser || !accountUsage.available || accountUsage.planKey !== "free" || page !== "home") return "";
  const userId = currentUser.id;
  try {
    if (localStorage.getItem("lecturenex:welcome-card-v2:" + userId) !== "1") return "";
    if (localStorage.getItem("lecturenex:welcome-tour-v3:" + userId) !== "1") return "";
    
  } catch {
    return "";
  }
  if (proUpgradeNudgeUserId !== userId) {
    if (proUpgradeNudgeTimer !== null) window.clearTimeout(proUpgradeNudgeTimer);
    proUpgradeNudgeTimer = null;
    proUpgradeNudgeVisible = false;
    proUpgradeNudgeUserId = userId;
  }
  const storageKey = `lecturenex:pro-upgrade-nudge-v1:${userId}`;
  if (!proUpgradeNudgeVisible) {
    let lastShown = 0;
    try { lastShown = Number(localStorage.getItem(storageKey) || 0); } catch { /* Continue with a session-only nudge. */ }
    if (Number.isFinite(lastShown) && Date.now() - lastShown < 48 * 60 * 60 * 1000) return "";
    proUpgradeNudgeVisible = true;
    try { localStorage.setItem(storageKey, String(Date.now())); } catch { /* The two-day reminder still works for this session. */ }
    proUpgradeNudgeTimer = window.setTimeout(() => {
      proUpgradeNudgeTimer = null;
      if (currentUser?.id !== userId) return;
      proUpgradeNudgeVisible = false;
      render();
    }, 15000);
  }
  return `<div class="pro-upgrade-nudge-overlay" role="presentation">
    <aside class="pro-upgrade-nudge" role="dialog" aria-modal="true" aria-label="Discover LECTURENEX Premium">
      <div class="pro-upgrade-nudge-orb pro-upgrade-nudge-orb-one"></div><div class="pro-upgrade-nudge-orb pro-upgrade-nudge-orb-two"></div>
      <div class="pro-upgrade-nudge-copy"><span class="pro-upgrade-nudge-kicker">${translateUiText("A MORE POWERFUL ACADEMIC WORKSPACE", uiLanguage)}</span><h3>${translateUiText("Make room for more meaningful teaching.", uiLanguage)}</h3><p>${translateUiText("Explore rubric-based marking, course alignment reviews and connected teaching workflows with Premium.", uiLanguage)}</p></div>
      <div class="pro-upgrade-nudge-actions"><button type="button" class="button pro-upgrade-nudge-cta" data-action="upgrade-pro-nudge">${icon("sparkles",15)} ${translateUiText("Unlock Premium", uiLanguage)}</button><button type="button" class="pro-upgrade-nudge-dismiss" data-action="dismiss-pro-nudge">${translateUiText("Dismiss", uiLanguage)}</button></div>
      <span class="pro-upgrade-nudge-timer" aria-hidden="true"></span>
    </aside>
  </div>`;
}

function renderApp(): string {
  const content: Record<Page, () => string> = {
    home: homeView,
    courses: coursesView,
    create: createView,
    library: libraryView,
    offline: offlineView,
    usage: () => renderUsagePage(accountUsage, icon, planComparisonPage, usageSection, usageFaqIndex, usageFaqPage, uiLanguage, billingOptionsExpanded, selectedBillingInterval, selectedBillingCurrency),
    guide: guideView,
    settings: settingsView,
    notifications: notificationsView,
    privacy: privacyView,
    terms: termsView,
    admin: adminView,
  };

  // A stale or malformed route must never break the workspace render.
  if (typeof content[page] !== "function") {
    page = "home";
    selectedCourseId = null;
    createTaskPreset = null;
    createToolPreset = null;
    createCoursePresetId = null;
    selectedDocument = null;
    editingDocument = false;
    notice = "We couldn't open that screen, so we returned you to your workspace.";
    noticeType = "info";
    writeNavigationHistory("replace");
  }

  return `
    <div class="application-shell">
      ${sidebar()}
      <div class="main-column">
        ${header()}
        <main class="page-content">
          ${contextualHelpMarkup()}
          ${content[page]()}
        </main>
        ${page === "settings" ? `<footer class="app-footer">
          <span>© ${new Date().getFullYear()} LECTURENEX</span>
          <span>by <a href="${COMPANY_URL}" target="_blank" rel="noopener noreferrer">Davonium Technologies</a></span>
          <span><a href="https://www.lecturenex.davoniumtech.com/" target="_blank" rel="noopener noreferrer">LECTURENEX website</a><button type="button" data-page="privacy">Privacy</button><button type="button" data-page="terms">Terms</button></span>
        </footer>` : ""}
      </div>
      ${mobileNav()}
      ${courseModal()}
      ${workflowDecisionSheet()}
      ${exportDialogView()}
    </div>
    ${page === "home" ? proUpgradeNudgeMarkup() : ""}
    ${flashNotice()}
    ${notificationOptInPrompt()}
    ${installInvitation()}`;
}

function readCookieConsent(): CookieConsentChoice | null {
  try {
    const value = JSON.parse(localStorage.getItem(COOKIE_CONSENT_KEY) || "null") as Partial<CookieConsentChoice> | null;
    if (!value || value.necessary !== true || typeof value.analytics !== "boolean") return null;
    return { necessary: true, analytics: value.analytics, savedAt: typeof value.savedAt === "string" ? value.savedAt : "" };
  } catch {
    return null;
  }
}

function saveCookieConsent(analytics: boolean): void {
  cookieConsentChoice = { necessary: true, analytics, savedAt: new Date().toISOString() };
  try { localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(cookieConsentChoice)); } catch { /* Keep the choice for this visit if storage is unavailable. */ }
  cookiePreferencesOpen = false;
  render();
}

function cookieConsentView(): string {
  if (cookiePreferencesOpen) {
    return `<div class="cookie-consent-overlay" role="presentation">
      <section class="cookie-preferences-sheet" role="dialog" aria-modal="true" aria-labelledby="cookie-preferences-title">
        <button type="button" class="cookie-close" data-action="close-cookie-preferences" aria-label="Close privacy preferences">${icon("close", 18)}</button>
        <span class="eyebrow">PRIVACY CONTROLS</span>
        <h2 id="cookie-preferences-title">Cookies and browser storage</h2>
        <p>LECTURENEX uses essential browser storage for sign-in, security, your settings and your saved offline workspace. These functions are required for the app to work.</p>
        <div class="cookie-category-row"><div><strong>Essential app storage</strong><small>Always active · Authentication, security and offline workspace</small></div><span class="cookie-always-on">Always on</span></div>
        <label class="cookie-category-row cookie-optional-row"><span><strong>Optional analytics</strong><small>Not currently enabled. This release does not load analytics or advertising trackers.</small></span><input id="analytics-consent" type="checkbox" ${cookieConsentChoice?.analytics ? "checked" : ""}/></label>
        <p class="cookie-disclosure">Your choice is stored in this browser. You can return here from Settings to change or withdraw optional consent. Davonium Technologies is responsible for these preferences.</p>
        <div class="cookie-actions"><button type="button" class="button button-secondary" data-action="reject-optional-cookies">Reject optional</button><button type="button" class="button button-primary" data-action="save-cookie-preferences">Save my choices</button></div>
      </section>
    </div>`;
  }
  if (cookieConsentChoice) return "";
  return `<aside class="cookie-consent-banner" aria-label="Cookies and browser storage notice">
    <div class="cookie-consent-copy"><strong>Cookies and browser storage</strong><p>We use essential browser storage for sign-in, security and offline access. Optional analytics are not currently active. You can accept or reject optional analytics.</p><small>Davonium Technologies · <button type="button" data-page="privacy">Privacy notice</button></small></div>
    <div class="cookie-actions"><button type="button" class="button button-secondary" data-action="reject-optional-cookies">Reject optional</button><button type="button" class="button button-secondary" data-action="manage-cookies">Manage</button><button type="button" class="button button-primary" data-action="accept-optional-cookies">Accept optional</button></div>
  </aside>`;
}

window.setInterval(updateUsageCountdownDisplays, 15_000);

type GenerateFormFieldSnapshot = {
  id: string;
  name: string;
  type: string;
  value: string;
  checked?: boolean;
  selectedValues?: string[];
  index: number;
};

type GenerateFormSnapshot = {
  fields: GenerateFormFieldSnapshot[];
  focusedId: string;
  selectionStart: number | null;
  selectionEnd: number | null;
  scrollTop: number;
};

function captureGenerateFormSnapshot(): GenerateFormSnapshot | null {
  const form = app?.querySelector<HTMLFormElement>("#generate-form");
  if (!form) return null;
  const fields = Array.from(form.elements).filter((field): field is HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement =>
    field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement
  );
  const active = document.activeElement;
  const focused = active && form.contains(active) ? active as HTMLElement : null;
  const selectionControl = focused instanceof HTMLInputElement || focused instanceof HTMLTextAreaElement ? focused : null;
  return {
    fields: fields.map((field, index) => ({
      id: field.id,
      name: field.name,
      type: field instanceof HTMLInputElement ? field.type : field instanceof HTMLSelectElement ? "select" : "textarea",
      value: field.value,
      ...(field instanceof HTMLInputElement && (field.type === "checkbox" || field.type === "radio") ? { checked: field.checked } : {}),
      ...(field instanceof HTMLSelectElement && field.multiple ? { selectedValues: Array.from(field.selectedOptions).map((option) => option.value) } : {}),
      index,
    })),
    focusedId: focused?.id || "",
    selectionStart: selectionControl?.selectionStart ?? null,
    selectionEnd: selectionControl?.selectionEnd ?? null,
    scrollTop: app?.querySelector<HTMLElement>(".page-content")?.scrollTop ?? 0,
  };
}

function restoreGenerateFormSnapshot(snapshot: GenerateFormSnapshot | null): void {
  if (!snapshot) return;
  const form = app?.querySelector<HTMLFormElement>("#generate-form");
  if (!form) return;
  const controls = (): Array<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement> =>
    Array.from(form.elements).filter((field): field is HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement =>
      field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement
    );

  // Restore task/course first: their change handlers recreate conditional fields
  // and the document picker before all remaining input values are restored.
  for (const id of ["taskType", "courseId"]) {
    const saved = snapshot.fields.find((field) => field.id === id);
    const control = controls().find((field) => field.id === id);
    if (saved && control) {
      control.value = saved.value;
      control.dispatchEvent(new Event("change", { bubbles: true }));
    }
  }

  controls().forEach((control, index) => {
    const type = control instanceof HTMLInputElement ? control.type : control instanceof HTMLSelectElement ? "select" : "textarea";
    const saved = snapshot.fields.find((field) => !!field.id && field.id === control.id) ||
      snapshot.fields.find((field) => field.name === control.name && field.type === type &&
        (!(control instanceof HTMLInputElement) || (control.type !== "checkbox" && control.type !== "radio") || field.value === control.value)) ||
      snapshot.fields.find((field) => field.index === index);
    if (!saved) return;
    if (control instanceof HTMLInputElement && (control.type === "checkbox" || control.type === "radio")) {
      control.checked = saved.checked === true;
    } else if (control instanceof HTMLSelectElement && control.multiple) {
      const selected = new Set(saved.selectedValues || []);
      Array.from(control.options).forEach((option) => { option.selected = selected.has(option.value); });
    } else {
      control.value = saved.value;
    }
  });

  const pageContent = app?.querySelector<HTMLElement>(".page-content");
  if (pageContent) pageContent.scrollTop = snapshot.scrollTop;
  if (snapshot.focusedId) {
    const focused = controls().find((field) => field.id === snapshot.focusedId);
    if (focused) {
      focused.focus({ preventScroll: true });
      if ((focused instanceof HTMLInputElement || focused instanceof HTMLTextAreaElement) &&
          snapshot.selectionStart !== null && snapshot.selectionEnd !== null) {
        try { focused.setSelectionRange(snapshot.selectionStart, snapshot.selectionEnd); } catch { /* Some input types do not support text selection. */ }
      }
    }
  }
}

let discardGenerateFormSnapshotOnNextRender = false;

function render() {
  const generateFormSnapshot = discardGenerateFormSnapshotOnNextRender ? null : captureGenerateFormSnapshot();
  discardGenerateFormSnapshotOnNextRender = false;
  applyTheme();
  let view: string;
  if (appBootstrapping) {
    view = `<div class="boot-screen" role="status" aria-live="polite"><div class="boot-mark">${brandMark()}</div><div class="boot-name">LECTURENEX</div><span class="spinner boot-spinner" aria-hidden="true"></span><div class="boot-caption">Loading LECTURENEX…</div></div>`;
  } else if (currentUser && recoveryMode) {
    view = passwordResetView();
  } else if (page === "admin") {
    view = currentUser ? adminView() : authView();
  } else if (!currentUser) {
    view = page === "privacy" || page === "terms"
      ? `<div class="auth-legal-shell">${page === "privacy" ? privacyView() : termsView()}<div class="auth-company">by <a href="${PRODUCT_WEBSITE_URL}" target="_blank" rel="noopener noreferrer">LECTURENEX website</a></div></div>`
      : authView();
  } else if (!profile || !profile.onboarding_completed) {
    view = onboardingView();
  } else {
    view = renderApp();
  }
  document.querySelector<HTMLElement>("body > .notice")?.remove();
  app!.innerHTML = view + (appBootstrapping ? "" : cookieConsentView());
  positionSpecialistTour();
  if (!appBootstrapping) {
    const welcomeCard = app!.querySelector<HTMLElement>(".first-visit-welcome");
    if (welcomeCard && welcomeDismissTimer === null) {
      welcomeDismissTimer = window.setTimeout(() => {
        welcomeDismissTimer = null;
        if (currentUser) localStorage.setItem(`lecturenex:welcome-card-v2:${currentUser.id}`, "1");
        welcomeCard.classList.add("is-leaving");
        window.setTimeout(() => { welcomeCard.remove(); render(); }, 260);
      }, 10000);
    }
    if (!welcomeCard && currentUser && page === "home" && profile?.onboarding_completed &&
        localStorage.getItem(`lecturenex:welcome-card-v2:${currentUser.id}`) === "1" &&
        localStorage.getItem(`lecturenex:welcome-tour-v3:${currentUser.id}`) !== "1" &&
        !contextHelpReady && contextHelpStartTimer === null) {
      contextHelpStartTimer = window.setTimeout(() => {
        contextHelpStartTimer = null;
        if (page !== "home" || !currentUser) return;
        contextHelpReady = true;
        render();
      }, 2000);
    }
    const contextCard = app!.querySelector<HTMLElement>(".context-help-card");
    if (contextCard && contextHelpDismissTimer === null && page === "home") {
      contextHelpDismissTimer = window.setTimeout(() => {
        contextHelpDismissTimer = null;
        if (page !== "home" || !currentUser) return;
        contextCard.classList.add("is-leaving");
        window.setTimeout(() => {
          if (page !== "home" || !currentUser) return;
          if (contextHelpStep < 2) {
            contextHelpStep += 1;
            contextHelpReady = false;
            render();
            contextHelpStartTimer = window.setTimeout(() => {
              contextHelpStartTimer = null;
              if (page !== "home" || !currentUser) return;
              contextHelpReady = true;
              render();
            }, 2000);
          } else {
            localStorage.setItem(`lecturenex:welcome-tour-v3:${currentUser.id}`, "1");
            contextHelpStep = 0;
            contextHelpReady = false;
            render();
          }
        }, 260);
      }, 10000);
    }
  }
  applyUiLanguage();
  syncLanguageControlSize();
  const viewportToast = app!.querySelector<HTMLElement>(".notice");
  if (viewportToast) document.body.appendChild(viewportToast);
  updateUsageCountdownDisplays();
  restoreGenerateFormSnapshot(generateFormSnapshot);
  document.body.classList.toggle("workflow-dialog-open", workflowPromptOpen);
  if (workflowPromptOpen) window.requestAnimationFrame(() => document.querySelector<HTMLButtonElement>("#workflow-prompt-continue")?.focus());
}
function showLaunchSplashOnce(): void {
  try {
    if (localStorage.getItem("lecturnex-launch-seen") === "1") return;
    localStorage.setItem("lecturnex-launch-seen", "1");
  } catch {
    // The splash is optional if browser storage is unavailable.
  }

  const overlay = document.createElement("div");
  overlay.className = "launch-splash";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-label", "Welcome to LECTURENEX");
  overlay.innerHTML = `
    <div class="launch-splash-content">
      <div class="launch-splash-mark">${brandMark()}</div>
      <div class="launch-splash-name">LECTURENEX</div>
      <div class="launch-splash-line">Academic Workspace</div>
      <div class="launch-splash-loader"><span></span></div>
      <button type="button" class="launch-splash-skip">Skip intro</button>
    </div>`;
  document.body.append(overlay);

  let dismissed = false;
  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    overlay.classList.add("is-leaving");
    window.setTimeout(() => overlay.remove(), 320);
  };
  overlay.querySelector("button")?.addEventListener("click", dismiss);
  window.setTimeout(dismiss, 6000);
}

function updateMobileKeyboardState(): void {
  const mobile = window.matchMedia("(max-width: 820px)").matches;
  const active = document.activeElement;
  const editable = active instanceof HTMLElement && (
    active.matches("input, textarea, select") ||
    active.isContentEditable
  );
  const viewport = window.visualViewport;
  const keyboardVisible = mobile && editable && !!viewport &&
    (window.innerHeight - viewport.height) > 130;

  document.body.classList.toggle("keyboard-open", keyboardVisible);

  if (keyboardVisible && viewport) {
    document.documentElement.style.setProperty(
      "--lecturnex-keyboard-viewport-height",
      `${Math.max(240, Math.round(viewport.height))}px`,
    );
  } else {
    document.documentElement.style.removeProperty("--lecturnex-keyboard-viewport-height");
  }

  // The authentication page intentionally locks the document when idle.
  // When the mobile keyboard opens, scroll its own panel to keep the focused
  // field visible without moving or redesigning the surrounding layout.
  const authPanel = document.querySelector<HTMLElement>(".auth-panel-v2");
  if (keyboardVisible && authPanel && active instanceof HTMLElement) {
    const focusedField = active.closest<HTMLElement>(".floating-field") || active;
    requestAnimationFrame(() => {
      if (!document.body.classList.contains("keyboard-open") || !focusedField.isConnected) return;
      const rect = focusedField.getBoundingClientRect();
      const visibleTop = Math.max(0, viewport?.offsetTop ?? 0) + 12;
      const visibleBottom = (viewport?.offsetTop ?? 0) + (viewport?.height ?? window.innerHeight) - 16;
      if (rect.bottom > visibleBottom) {
        authPanel.scrollBy({ top: rect.bottom - visibleBottom, behavior: "smooth" });
      } else if (rect.top < visibleTop) {
        authPanel.scrollBy({ top: rect.top - visibleTop, behavior: "smooth" });
      }
    });
  }
}

const LAST_SIGNED_IN_USER_KEY = "lecturnex-last-signed-in-user";

function formatStorageSize(bytes: number): string {
  if (bytes < 1024) return bytes + " bytes";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  return (bytes / (1024 * 1024 * 1024)).toFixed(2) + " GB";
}

async function inspectOfflineStorage(): Promise<void> {
  if (!navigator.storage?.estimate) {
    offlineStorageUsageLabel = "This browser does not report storage estimates.";
    offlineStoragePersistenceLabel = "Persistent storage status unavailable.";
    return;
  }
  try {
    const persistentPromise = navigator.storage.persisted
      ? navigator.storage.persisted().catch(() => false)
      : Promise.resolve(false);
    const [estimate, isPersistent] = await Promise.all([navigator.storage.estimate(), persistentPromise]);
    offlineStorageUsageLabel = typeof estimate.usage === "number" && typeof estimate.quota === "number"
      ? formatStorageSize(estimate.usage) + " used of " + formatStorageSize(estimate.quota) + " available to this browser"
      : "Storage usage could not be measured.";
    offlineStoragePersistenceLabel = isPersistent
      ? "This browser has granted persistent storage."
      : "Browser-managed storage; it may be cleared when device space is low.";
  } catch {
    offlineStorageUsageLabel = "Storage usage could not be measured.";
    offlineStoragePersistenceLabel = "Persistent storage status could not be checked.";
  }
}

async function requestPersistentWorkspaceStorage(): Promise<boolean | null> {
  if (!navigator.storage?.persist) return null;
  try { return await navigator.storage.persist(); } catch { return false; }
}

function lastWorkspaceSyncLabel(): string {
  if (!currentUser) return "No signed-in account";
  try {
    const raw = localStorage.getItem("lecturnex-last-workspace-sync:" + currentUser.id);
    if (!raw) return "No completed workspace sync recorded on this device";
    const value = new Date(raw);
    if (Number.isNaN(value.getTime())) return "Last sync time unavailable";
    return new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }).format(value);
  } catch { return "Last sync time unavailable"; }
}

function rememberSignedInUser(user: { id: string; email?: string }): void {
  try {
    localStorage.setItem(LAST_SIGNED_IN_USER_KEY, JSON.stringify({ id: user.id, email: user.email || "" }));
  } catch {
    // Supabase session persistence remains the primary sign-in mechanism.
  }
}

function readRememberedUser(): { id: string; email?: string } | null {
  try {
    const value = JSON.parse(localStorage.getItem(LAST_SIGNED_IN_USER_KEY) || "null") as { id?: unknown; email?: unknown } | null;
    if (!value || typeof value.id !== "string" || !/^[0-9a-f-]{36}$/i.test(value.id)) return null;
    return { id: value.id, email: typeof value.email === "string" ? value.email : "" };
  } catch {
    return null;
  }
}

function profileCacheKey(userId: string): string {
  return `lecturnex-profile-${userId}`;
}

function coursesCacheKey(userId: string): string {
  return `lecturnex-courses-${userId}`;
}

function readCachedProfile(userId: string): LecturerProfile | null {
  try {
    const raw = localStorage.getItem(profileCacheKey(userId));
    return raw ? JSON.parse(raw) as LecturerProfile : null;
  } catch {
    return null;
  }
}

async function getProfileWithCache(userId: string): Promise<LecturerProfile | null> {
  const value = await getProfile(userId);
  if (value) {
    localStorage.setItem(profileCacheKey(userId), JSON.stringify(value));
    void saveWorkspaceSnapshot(userId, "profile", value).catch(() => undefined);
    hydrateAppearanceFromProfile(value);
  }
  return value;
}

async function restoreCachedWorkspace(userId: string): Promise<void> {
  const [cachedProfile, cachedCourses, cachedDocuments] = await Promise.all([
    readWorkspaceSnapshot<LecturerProfile>(userId, "profile"),
    readWorkspaceSnapshot<Course[]>(userId, "courses"),
    readWorkspaceSnapshot<AcademicDocument[]>(userId, "documents"),
  ]);
  if (cachedProfile) {
    profile = cachedProfile;
    hydrateAppearanceFromProfile(cachedProfile);
  } else if (!profile) {
    profile = readCachedProfile(userId);
  }
  if (cachedCourses) courses = cachedCourses;
  else {
    try {
      const raw = localStorage.getItem(coursesCacheKey(userId));
      if (raw) courses = JSON.parse(raw) as Course[];
    } catch {
      // Retain in-memory values if the compatibility cache is unavailable.
    }
  }
  if (cachedDocuments) documents = cachedDocuments;
}

function restoreLocalWorkspace(userId: string): void {
  const cachedProfile = readCachedProfile(userId);
  if (cachedProfile) {
    profile = cachedProfile;
    hydrateAppearanceFromProfile(cachedProfile);
  }
  try {
    const rawCourses = localStorage.getItem(coursesCacheKey(userId));
    if (rawCourses) courses = JSON.parse(rawCourses) as Course[];
  } catch {
    // Keep any in-memory courses if the compatibility cache is unavailable.
  }
  activeWorkflows = readCachedWorkflows(userId);
}

function restoreOfflineAccount(): boolean {
  const remembered = readRememberedUser();
  if (!remembered) return false;
  const cachedProfile = readCachedProfile(remembered.id);
  if (!cachedProfile?.onboarding_completed) return false;
  currentUser = remembered;
  restoreLocalWorkspace(remembered.id);
  offlineAccess = true;
  appBootstrapping = false;
  notice = "You are offline. Your last-synced workspace is available on this device.";
  noticeType = "info";
  render();
  // IndexedDB may be slow or unavailable. Never make the first screen wait for it.
  void restoreCachedWorkspace(remembered.id).then(() => render()).catch(() => undefined);
  return true;
}

function readCachedWorkflows(ownerUserId: string): AcademicWorkflowSummary[] {
  try {
    const value = JSON.parse(localStorage.getItem("lecturnex-workflows:" + ownerUserId) || "[]") as unknown;
    if (!Array.isArray(value)) return [];
    return value.filter((item): item is AcademicWorkflowSummary =>
      !!item && typeof item === "object" &&
      typeof (item as Record<string, unknown>).id === "string" &&
      typeof (item as Record<string, unknown>).title === "string" &&
      ["active", "paused"].includes(String((item as Record<string, unknown>).status)) &&
      typeof (item as Record<string, unknown>).current_stage === "string"
    ).slice(0, 5);
  } catch {
    return [];
  }
}

function cacheWorkflows(ownerUserId: string, workflows: AcademicWorkflowSummary[]): void {
  try { localStorage.setItem("lecturnex-workflows:" + ownerUserId, JSON.stringify(workflows)); } catch { /* Cloud data remains authoritative. */ }
}

async function refreshWorkspace() {
  if (!currentUser) return;
  // Refresh data in the background without replacing the current page.
  try {
    if (offlineAccess || !navigator.onLine) {
      await restoreCachedWorkspace(currentUser.id);
      activeWorkflows = readCachedWorkflows(currentUser.id);
      notice = "Offline mode: showing your last-synced profile, courses and library. AI and cloud changes need a connection.";
      noticeType = "info";
      return;
    }
    const [profileData, dashboard, allDocs, workflows] = await Promise.all([
      getProfileWithCache(currentUser.id),
      getDashboardData(),
      listDocuments(100),
      listAcademicWorkflows(currentUser.id).catch((error) => {
        console.warn("Academic workflow history could not be refreshed:", error);
        return currentUser ? readCachedWorkflows(currentUser.id) : [];
      }),
    ]);
    profile = profileData;
    courses = dashboard.courses;
    localStorage.setItem(coursesCacheKey(currentUser.id), JSON.stringify(courses));
    documents = allDocs;
    activeWorkflows = workflows;
    cacheWorkflows(currentUser.id, activeWorkflows);
    const snapshotResults = await Promise.allSettled([
      saveWorkspaceSnapshot(currentUser.id, "profile", profileData),
      saveWorkspaceSnapshot(currentUser.id, "courses", courses),
      saveWorkspaceSnapshot(currentUser.id, "documents", documents),
    ]);
    if (snapshotResults.every((result) => result.status === "fulfilled")) {
      try {
        localStorage.setItem("lecturnex-last-workspace-sync:" + currentUser.id, new Date().toISOString());
      } catch {
        // Cached workspace records remain available if the timestamp cannot be stored.
      }
    }
  } catch (error) {
    if (currentUser) await restoreCachedWorkspace(currentUser.id);
    if (!navigator.onLine || offlineAccess) {
      offlineAccess = true;
      notice = "Offline mode: showing your last-synced academic workspace. AI generation and cloud changes need a connection.";
      noticeType = "info";
    } else {
      notice = friendlyError(error);
      noticeType = "error";
    }
  } finally {
    loadingData = false;
    render();
  }
}

function touchAccountActivity(): void {
  if (!currentUser || !navigator.onLine || offlineAccess) return;
  if (lastActivityTouchUserId !== currentUser.id) {
    lastActivityTouchUserId = currentUser.id;
    lastActivityTouchAt = 0;
  }
  if (Date.now() - lastActivityTouchAt < 15 * 60 * 1000) return;
  lastActivityTouchAt = Date.now();
  const userId = currentUser.id;
  void supabase.from("profiles")
    .update({ updated_at: new Date().toISOString() })
    .eq("id", userId)
    .then(({ error }) => {
      if (error) {
        lastActivityTouchAt = 0;
        console.info("Account activity timestamp could not be refreshed:", error.message);
      }
    });
}

async function loadProfile() {
  if (!currentUser) return;
  if (offlineAccess || !navigator.onLine) {
    await restoreCachedWorkspace(currentUser.id);
    render();
    if (profile?.onboarding_completed) void refreshWorkspace();
    return;
  }
  try {
    profile = await getProfileWithCache(currentUser.id);
    touchAccountActivity();
  } catch (error) {
    profile = readCachedProfile(currentUser.id) || await readWorkspaceSnapshot<LecturerProfile>(currentUser.id, "profile");
    if (profile) {
      offlineAccess = true;
      hydrateAppearanceFromProfile(profile);
      notice = "Your saved workspace is available on this device. Sign in again to verify the account and sync cloud changes.";
      noticeType = "info";
    } else {
      notice = friendlyError(error);
      noticeType = "error";
    }
  }
  if (profile?.onboarding_completed && navigator.onLine && !offlineAccess) await refreshAccountUsage(true);
  render();
  if (profile?.onboarding_completed) void refreshWorkspace();
}

function navigationUrl(targetPage: Page, targetSection: SettingsSection): string {
  const route = targetPage === "home"
    ? ""
    : targetPage === "settings"
      ? `#settings${targetSection === "overview" ? "" : "/" + targetSection}`
      : targetPage === "courses" && selectedCourseId
        ? `#courses/${selectedCourseId}`
        : targetPage === "create" && (createTaskPreset || createCoursePresetId)
          ? `#create?${new URLSearchParams({ ...(createTaskPreset ? { task: createTaskPreset } : {}), ...(createCoursePresetId ? { course: createCoursePresetId } : {}) }).toString()}`
          : "#" + targetPage;
  const basePath = location.pathname.replace(/\/admin\/?$/, "") || "/";
  return targetPage === "admin" ? "/admin" : basePath + location.search + route;
}

function writeNavigationHistory(mode: "push" | "replace" = "push"): void {
  const state: LecturnexHistoryState = {
    app: "lecturnex",
    page,
    settingsSection,
    legalReturnPage,
    selectedCourseId,
    createTaskPreset,
    createToolPreset,
    createCoursePresetId,
    usageSection,
    usageFaqIndex,
    usageFaqPage,
  };
  const url = navigationUrl(page, settingsSection);
  if (mode === "replace") history.replaceState(state, "", url);
  else history.pushState(state, "", url);
}

function navigate(next: Page) {
  const validPages: Page[] = ["home", "courses", "create", "library", "offline", "usage", "guide", "settings", "notifications", "privacy", "terms", "admin"];
  if (!validPages.includes(next)) {
    page = "home";
    selectedCourseId = null;
    createTaskPreset = null;
    createCoursePresetId = null;
    selectedDocument = null;
    editingDocument = false;
    notice = "That screen link is not available. Your workspace is still here.";
    noticeType = "info";
    writeNavigationHistory("replace");
    render();
    return;
  }
  if (next === "settings" && page === "settings" && settingsSection !== "overview") {
    history.back();
    return;
  }
  if (contextHelpDismissTimer !== null && next !== "home") window.clearTimeout(contextHelpDismissTimer);
  if (contextHelpStartTimer !== null && next !== "home") window.clearTimeout(contextHelpStartTimer);
  if (next !== "home") {
    contextHelpDismissTimer = null;
    contextHelpStartTimer = null;
    contextHelpReady = false;
    contextHelpStep = 0;
  }
  if (next === "privacy" || next === "terms") legalReturnPage = page;
  if (next === "settings") settingsSection = "overview";
  if (next === "usage") { usageSection = "overview"; usageFaqIndex = 0; usageFaqPage = 0; planComparisonPage = 0; }
  if (next === "library") { libraryPage = 0; librarySearchQuery = ""; libraryTotal = 0; libraryCachedTotal = 0; }
  page = next;
  selectedCourseId = null;
  createTaskPreset = null;
  createToolPreset = null;
  createCoursePresetId = null;
  selectedDocument = null;
  editingDocument = false;
  if (!pendingShareFile && !exportInProgress) {
    notice = "";
    if (noticeTimer !== null) window.clearTimeout(noticeTimer);
    noticeTimer = null;
    noticeTimerKey = "";
  }
  writeNavigationHistory("push");
  if (next === "courses") { void loadCourses(); void loadLibrary(); }
  if (next === "library") void loadLibrary();
  if (next === "notifications") void loadNotificationPage();
  if (next === "offline") {
    offlineDrafts = getOfflineDrafts();
    void hydrateOfflineDrafts().then((drafts) => {
      offlineDrafts = drafts;
      if (page === "offline") render();
    }).catch(() => undefined);
  }
  render();
}

async function loadCourses() {
  if (currentUser && (offlineAccess || !navigator.onLine)) {
    await restoreCachedWorkspace(currentUser.id);
    if (page === "courses" || page === "create") render();
    return;
  }
  try {
    courses = await listCourses();
    if (currentUser) {
      localStorage.setItem(coursesCacheKey(currentUser.id), JSON.stringify(courses));
      void saveWorkspaceSnapshot(currentUser.id, "courses", courses).catch(() => undefined);
    }
    if (page === "courses" || page === "create") render();
  } catch (error) {
    if (currentUser) await restoreCachedWorkspace(currentUser.id);
    setNotice(friendlyError(error), "error");
  }
}

async function loadLibrary() {
  const preserveSearchFocus = page === "library" && document.activeElement?.id === "library-search";
  const searchCaret = preserveSearchFocus ? (document.activeElement as HTMLInputElement).selectionStart : null;
  const requestedUserId = currentUser?.id;
  if (currentUser && (offlineAccess || !navigator.onLine)) {
    await restoreCachedWorkspace(currentUser.id);
    const cachedDocuments = documents;
    libraryCachedTotal = cachedDocuments.length;
    if (page === "library") {
      const query = librarySearchQuery.trim().toLocaleLowerCase();
      const filtered = cachedDocuments.filter((doc) =>
        doc.title.toLocaleLowerCase().includes(query) ||
        doc.document_type.replaceAll("_", " ").toLocaleLowerCase().includes(query) ||
        (doc.input_summary || "").toLocaleLowerCase().includes(query),
      );
      libraryTotal = filtered.length;
      documents = filtered.slice(libraryPage * LIBRARY_PAGE_SIZE, (libraryPage + 1) * LIBRARY_PAGE_SIZE);
    } else {
      libraryTotal = cachedDocuments.length;
    }
    if (page === "library" || page === "courses" || page === "create") render();
    if (preserveSearchFocus && page === "library") {
      const searchInput = document.getElementById("library-search") as HTMLInputElement | null;
      searchInput?.focus();
      if (searchInput && searchCaret !== null) searchInput.setSelectionRange(searchCaret, searchCaret);
    }
    return;
  }
  if (!requestedUserId) return;
  try {
    if (page === "library") {
      const requestedPage = libraryPage;
      const requestedSearch = librarySearchQuery;
      const [pageResult] = await Promise.all([
        listLibraryDocuments(requestedUserId, requestedPage, requestedSearch, LIBRARY_PAGE_SIZE),
        refreshAccountUsage(),
      ]);
      if (currentUser?.id !== requestedUserId || page !== "library" || requestedPage !== libraryPage || requestedSearch !== librarySearchQuery) return;
      documents = pageResult.documents;
      libraryTotal = pageResult.count;
      libraryCachedTotal = accountUsage.available ? accountUsage.libraryDocumentsUsed : Math.max(libraryCachedTotal, pageResult.count);
      if (!documents.length && libraryTotal > 0 && libraryPage > 0) {
        libraryPage = Math.max(0, Math.ceil(libraryTotal / LIBRARY_PAGE_SIZE) - 1);
        await loadLibrary();
        return;
      }
    } else {
      documents = await listDocuments(100);
      libraryTotal = documents.length;
      libraryCachedTotal = documents.length;
    }
    if (currentUser?.id !== requestedUserId) return;
    if (page !== "library") void saveWorkspaceSnapshot(requestedUserId, "documents", documents).catch(() => undefined);
    if (page === "library" || page === "courses" || page === "create") render();
    if (preserveSearchFocus && page === "library") {
      const searchInput = document.getElementById("library-search") as HTMLInputElement | null;
      searchInput?.focus();
      if (searchInput && searchCaret !== null) searchInput.setSelectionRange(searchCaret, searchCaret);
    }
  } catch (error) {
    if (currentUser?.id === requestedUserId) await restoreCachedWorkspace(requestedUserId);
    setNotice(friendlyError(error), "error");
  }
}

function showAuthError(error: unknown) {
  notice = friendlyError(error);
  noticeType = "error";
  render();
}

function preserveAuthFormDraft(): void {
  const form = document.querySelector<HTMLFormElement>("#auth-form");
  if (!form) return;
  const data = new FormData(form);
  authFormDraft = {
    name: String(data.get("name") || ""),
    email: String(data.get("email") || ""),
    password: String(data.get("password") || ""),
    accept: Boolean(data.get("accept")),
  };
}

function restoreAuthFormDraft(): void {
  if (!authFormDraft) return;
  const form = document.querySelector<HTMLFormElement>("#auth-form");
  if (!form) return;
  const name = form.querySelector<HTMLInputElement>("#auth-name");
  const email = form.querySelector<HTMLInputElement>("#auth-email");
  const password = form.querySelector<HTMLInputElement>("#auth-password");
  const accept = form.querySelector<HTMLInputElement>("#accept-terms");
  if (name) name.value = authFormDraft.name;
  if (email) email.value = authFormDraft.email;
  if (password) password.value = authFormDraft.password;
  if (accept) accept.checked = authFormDraft.accept;
  // This draft only lives in memory while the user opens the legal page.
  // It is never written to localStorage, cookies or the server.
  authFormDraft = null;
}

function setProfileSettingsStep(nextStep: number, validateCurrent = false): void {
  const form = document.querySelector<HTMLFormElement>("#profile-form");
  const current = form?.querySelector<HTMLElement>(`[data-profile-step="${profileSettingsStep}"]`);
  if (validateCurrent && current) {
    const required = Array.from(current.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input,select,textarea"))
      .filter((field) => field.required);
    for (const field of required) if (!field.reportValidity()) return;
  }
  profileSettingsStep = Math.max(1, Math.min(4, nextStep));
  form?.querySelectorAll<HTMLElement>("[data-profile-step]").forEach((section) => {
    section.hidden = Number(section.dataset.profileStep) !== profileSettingsStep;
  });
  const titles = ["About you", "Institution and department", "Teaching context", "Regional preferences"];
  const fill = document.querySelector<HTMLElement>("#profile-step-progress-fill");
  const label = document.querySelector<HTMLElement>("#profile-step-label");
  const title = document.querySelector<HTMLElement>("#profile-step-title");
  const back = document.querySelector<HTMLButtonElement>("#profile-step-back");
  const next = document.querySelector<HTMLButtonElement>("#profile-step-next");
  const save = document.querySelector<HTMLButtonElement>("#profile-step-save");
  if (fill) fill.style.width = (profileSettingsStep * 25) + "%";
  if (label) label.textContent = translateUiText(`STEP ${profileSettingsStep} OF 4`, uiLanguage);
  if (title) title.textContent = titles[profileSettingsStep - 1];
  if (back) back.hidden = profileSettingsStep === 1;
  if (next) next.hidden = profileSettingsStep === 4;
  if (save) save.hidden = profileSettingsStep !== 4;
}

function setOnboardingStep(nextStep: number, validateCurrent = false): void {
  const form = document.querySelector<HTMLFormElement>("#onboarding-form");
  const current = form?.querySelector<HTMLElement>(`[data-onboarding-step="${onboardingStep}"]`);
  if (validateCurrent && current) {
    const fields = Array.from(current.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input,select,textarea"))
      .filter((field) => field.required);
    for (const field of fields) {
      if (!field.reportValidity()) return;
    }
  }
  onboardingStep = Math.max(1, Math.min(5, nextStep));
  form?.querySelectorAll<HTMLElement>("[data-onboarding-step]").forEach((section) => {
    section.hidden = Number(section.dataset.onboardingStep) !== onboardingStep;
  });
  const progress = document.querySelector<HTMLElement>("#onboarding-progress-fill");
  if (progress) progress.style.width = (onboardingStep * 20) + "%";
  const label = document.querySelector<HTMLElement>("#onboarding-step-label");
  const title = document.querySelector<HTMLElement>("#onboarding-step-title");
  const back = document.querySelector<HTMLButtonElement>("#onboarding-back");
  const next = document.querySelector<HTMLButtonElement>("#onboarding-next");
  const finish = document.querySelector<HTMLButtonElement>("#onboarding-finish");
  const titles = ["About you", "Academic background", "Teaching context", "Academic work", "Your preferences"];
  if (label) label.textContent = translateUiText(`STEP ${onboardingStep} OF 5`, uiLanguage);
  if (title) title.textContent = titles[onboardingStep - 1];
  if (back) back.hidden = onboardingStep === 1;
  if (next) next.hidden = onboardingStep === 5;
  if (finish) finish.hidden = onboardingStep !== 5;
  if (onboardingStep === 5) {
    const focusTarget = document.querySelector<HTMLElement>("#on-language");
    focusTarget?.focus({ preventScroll: true });
  }
}

window.addEventListener("popstate", (event: PopStateEvent) => {
  const state = event.state as Partial<LecturnexHistoryState> | null;
  const validPages: Page[] = ["home", "courses", "create", "library", "offline", "usage", "guide", "settings", "privacy", "terms", "admin"];
  const validSections: SettingsSection[] = ["overview", "profile", "appearance", "privacy", "offline", "support"];
  if (state?.app !== "lecturnex" || !state.page || !validPages.includes(state.page)) return;

  const wasOnLegalPage = page === "privacy" || page === "terms";
  page = state.page;
  settingsSection = state.settingsSection && validSections.includes(state.settingsSection)
    ? state.settingsSection
    : "overview";
  legalReturnPage = state.legalReturnPage && validPages.includes(state.legalReturnPage)
    ? state.legalReturnPage
    : "settings";
  selectedCourseId = typeof state.selectedCourseId === "string" ? state.selectedCourseId : null;
  createTaskPreset = typeof state.createTaskPreset === "string" ? state.createTaskPreset : null;
  createToolPreset = state.createToolPreset === "assessment_marking_studio" || state.createToolPreset === "course_alignment_checker" ? state.createToolPreset : null;
  createCoursePresetId = typeof state.createCoursePresetId === "string" ? state.createCoursePresetId : null;
  usageSection = state.usageSection && ["overview","allowance","workspace","my-plan","plans","faq-list","faq-answer"].includes(state.usageSection) ? state.usageSection : "overview";
  usageFaqIndex = Number.isInteger(state.usageFaqIndex) ? Math.max(0, Number(state.usageFaqIndex)) : 0;
  usageFaqPage = Number.isInteger(state.usageFaqPage) ? Math.max(0, Number(state.usageFaqPage)) : 0;
  selectedDocument = null;
  editingDocument = false;
  if (!pendingShareFile && !exportInProgress) {
    notice = "";
    if (noticeTimer !== null) window.clearTimeout(noticeTimer);
    noticeTimer = null;
    noticeTimerKey = "";
  }

  if (page === "admin") { adminAccessStatus = "idle"; adminFeedbackRows = []; }
  if (page === "courses") { void loadCourses(); void loadLibrary(); }
  if (page === "library") void loadLibrary();
  if (page === "offline") offlineDrafts = getOfflineDrafts();
  render();
  if (wasOnLegalPage && page !== "privacy" && page !== "terms") restoreAuthFormDraft();
});

// Register this document as the first LECTURENEX history entry. Subsequent
// in-app navigation adds entries so Android and browser Back return to the
// previous workspace screen instead of leaving the app from Settings.
writeNavigationHistory("replace");

document.addEventListener("keydown", (event) => {
  const focusedMenu = document.activeElement instanceof Element
    ? document.activeElement.closest<HTMLDetailsElement>(".document-actions-menu")
    : null;
  const menu = document.querySelector<HTMLDetailsElement>(".document-actions-menu[open]") ||
    (focusedMenu?.querySelector("summary") === document.activeElement ? focusedMenu : null);
  if (!menu) return;
  const summary = menu.querySelector<HTMLElement>("summary");
  if (event.key === "Escape") {
    if (!menu.open) return;
    event.preventDefault();
    menu.removeAttribute("open");
    // Explicitly restore keyboard focus after the native details toggle settles.
    window.setTimeout(() => {
      if (summary?.isConnected) summary.focus({ preventScroll: true });
    }, 0);
    return;
  }
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp" && event.key !== "Home" && event.key !== "End") return;
  const items = Array.from(menu.querySelectorAll<HTMLButtonElement>('[role="menuitem"]:not(:disabled)'));
  if (!items.length) return;
  event.preventDefault();
  if (!menu.open) menu.open = true;
  const current = items.indexOf(document.activeElement as HTMLButtonElement);
  const next = event.key === "Home" ? 0
    : event.key === "End" ? items.length - 1
    : event.key === "ArrowDown" ? (current + 1 + items.length) % items.length
    : current <= 0 ? items.length - 1 : current - 1;
  items[next].focus();
}, true);

document.addEventListener("keydown", (event) => {
  if (!workflowPromptOpen) return;
  const dialog = document.querySelector<HTMLElement>(".workflow-prompt");
  if (!dialog) return;
  if (event.key === "Escape") {
    event.preventDefault();
    workflowPromptOpen = false;
    render();
    return;
  }
  if (event.key !== "Tab") return;
  const focusable = Array.from(dialog.querySelectorAll<HTMLElement>('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'));
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

app.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const target = event.target instanceof Element ? event.target : null;
  const slide = target?.closest<HTMLElement>(".premium-feature-slide[role='button']");
  if (!slide || target?.closest("button")) return;
  event.preventDefault();
  slide.click();
});

app.addEventListener("click", async (event) => {
  const target = event.target instanceof Element ? event.target : null;
  if (target?.closest(".export-dialog") && !target.closest("button[data-action]")) return;
  const button = target?.closest<HTMLElement>("[data-page], [data-settings-page], button[data-action], button[data-country-choice], article[data-action], .export-dialog-backdrop, button[data-theme], button[data-accent], button[data-font-scale]");
  if (!target?.closest(".document-actions-menu")) {
    document.querySelectorAll<HTMLDetailsElement>(".document-actions-menu[open]").forEach((menu) => menu.removeAttribute("open"));
  }
  if (!button) return;

  if (button.dataset.welcomeDismiss === "1" && currentUser) {
    localStorage.setItem(`lecturenex:welcome-card-v2:${currentUser.id}`, "1");
    if (welcomeDismissTimer !== null) window.clearTimeout(welcomeDismissTimer);
    welcomeDismissTimer = null;
  }
  if (button.dataset.settingsPage) {
    event.preventDefault();
    const nextSection = button.dataset.settingsPage as SettingsSection;
    if (nextSection === "overview" && page === "settings" && settingsSection !== "overview") {
      // Settings subpages are pushed from the overview, so Back returns there.
      history.back();
      return;
    }
      if (nextSection !== settingsSection) {
      settingsSection = nextSection;
      writeNavigationHistory("push");
    }
    if (nextSection === "notifications" && currentUser) void loadNotificationPreferencesForUser(currentUser.id);
    render();
    return;
  }

  if (button.dataset.page) {
    event.preventDefault();
    if (!currentUser && (button.dataset.page === "terms" || button.dataset.page === "privacy")) {
      preserveAuthFormDraft();
    }
    navigate(button.dataset.page as Page);
    return;
  }

  if (button.dataset.theme) {
    localStorage.setItem(THEME_USER_CHOICE_KEY, "1");
    themeMode = button.dataset.theme as ThemeMode;
    void persistAppearance();
    render();
    return;
  }

  if (button.dataset.accent) {
    accentColor = button.dataset.accent as AccentColor;
    void persistAppearance();
    render();
    return;
  }

  if (button.dataset.fontScale) {
    fontScale = button.dataset.fontScale as FontScale;
    void persistAppearance();
    render();
    return;
  }

  if (button.dataset.countryChoice) {
    const selectId = button.dataset.countrySelect;
    const select = selectId ? document.getElementById(selectId) as HTMLSelectElement | null : null;
    const search = selectId ? document.querySelector<HTMLInputElement>(`[data-country-filter-for="${selectId}"]`) : null;
    const option = select ? Array.from(select.options).find((item) => item.value === button.dataset.countryChoice) : null;
    if (select && option) {
      select.value = option.value;
      if (search) search.value = option.textContent?.replace(/^\S+\s+/, "").trim() || option.value;
      select.dispatchEvent(new Event("change", { bubbles: true }));
      const results = document.getElementById(`${selectId}-results`);
      if (results) results.innerHTML = "";
    }
    return;
  }
  const action = button.dataset.action;
  if (action === "dismiss-welcome") {
    if (currentUser) localStorage.setItem(`lecturenex:welcome-card-v2:${currentUser.id}`, "1");
    if (welcomeDismissTimer !== null) window.clearTimeout(welcomeDismissTimer);
    welcomeDismissTimer = null;
    render(); return;
  } else if (action === "replay-welcome") {
    if (!currentUser) return;
    localStorage.removeItem(`lecturenex:welcome-card-v2:${currentUser.id}`);
    localStorage.removeItem(`lecturenex:welcome-tour-v3:${currentUser.id}`);
    if (contextHelpStartTimer !== null) window.clearTimeout(contextHelpStartTimer);
    if (contextHelpDismissTimer !== null) window.clearTimeout(contextHelpDismissTimer);
    contextHelpStartTimer = null; contextHelpDismissTimer = null; contextHelpReady = false;
    contextHelpStep = 0;
    page = "home"; selectedCourseId = null; selectedDocument = null;
    writeNavigationHistory("push"); render(); return;
  } else if (action === "reset-context-help") {
    if (!currentUser) return;
    localStorage.removeItem(`lecturenex:welcome-tour-v3:${currentUser.id}`);
    if (contextHelpStartTimer !== null) window.clearTimeout(contextHelpStartTimer);
    if (contextHelpDismissTimer !== null) window.clearTimeout(contextHelpDismissTimer);
    contextHelpStartTimer = null; contextHelpDismissTimer = null; contextHelpReady = false;
    contextHelpStep = 0;
    page = "home"; selectedCourseId = null; selectedDocument = null;
    writeNavigationHistory("push"); render(); return;
  } else if (action === "next-context-help") {
    if (!currentUser) return;
    if (contextHelpDismissTimer !== null) window.clearTimeout(contextHelpDismissTimer);
    contextHelpDismissTimer = null;
    if (contextHelpStep < 2) {
      contextHelpStep += 1;
      contextHelpReady = true;
    } else {
      localStorage.setItem(`lecturenex:welcome-tour-v3:${currentUser.id}`, "1");
      contextHelpStep = 0;
      contextHelpReady = false;
    }
    render(); return;
  } else if (action === "dismiss-context-help") {
    if (currentUser) {
      const helpKey = button.dataset.helpKey || page;
      localStorage.setItem(`lecturenex:welcome-tour-v3:${currentUser.id}`, "1");
    }
    if (contextHelpDismissTimer !== null) window.clearTimeout(contextHelpDismissTimer);
    if (contextHelpStartTimer !== null) window.clearTimeout(contextHelpStartTimer);
    contextHelpDismissTimer = null;
    contextHelpStartTimer = null;
    contextHelpReady = false;
    contextHelpStep = 0;
    render(); return;
  } else if (action === "dismiss-install-invite") {
    if (currentUser) localStorage.setItem(`lecturenex:install-invite-dismissed:${currentUser.id}`, "1");
    render(); return;
  }
  if (action === "select-export-audience") {
    exportAudience = button.dataset.audience === "lecturer" ? "lecturer" : "student";
    render();
    return;
  }
  if (action === "toggle-export-identity") {
    exportIncludeLecturerIdentity = !exportIncludeLecturerIdentity;
    render();
    return;
  }
  if (action === "dismiss-push-prompt") {
    if (currentUser) localStorage.setItem(`lecturenex:push-prompt-dismissed:${currentUser.id}`, "1");
    button.closest(".push-optin-toast")?.remove();
    return;
  } else if (action === "prompt-enable-push") {
    if (!currentUser) return;
    try {
      await enablePushNotifications(currentUser.id);
      notificationPreferences = await loadNotificationPreferences(currentUser.id);
      notificationPreferencesLoadedFor = currentUser.id;
      localStorage.setItem(`lecturenex:push-prompt-dismissed:${currentUser.id}`, "1");
      button.closest(".push-optin-toast")?.remove();
      await refreshNotificationBadge();
      render();
      setNotice("Notifications are now enabled on this device.", "success");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "We could not enable notifications on this device.", "error");
    }
    return;
  } else if (action === "enable-push") {
    if (!currentUser) return;
    button.setAttribute("disabled", "true");
    try {
      await enablePushNotifications(currentUser.id);
      notificationPreferences = await loadNotificationPreferences(currentUser.id);
      notificationPreferencesLoadedFor = currentUser.id;
      await refreshNotificationBadge();
      render();
      setNotice("You’re all set. LECTURENEX will keep you informed about important academic and account updates.", "success");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "We could not enable notifications on this device.", "error");
      button.removeAttribute("disabled");
    }
    return;
  } else if (action === "test-notification") {
    if (!currentUser) return;
    button.setAttribute("disabled", "true");
    try {
      const result = await sendTestNotification();
      if (!result.inAppCreated || result.sent < 1) {
        throw new Error(result.failed > 0 ? "The in-app welcome was created, but the outside-app notification could not be delivered. Please check browser permission and try again." : "No registered device received the welcome notification. Please enable notifications on this device first.");
      }
      localStorage.setItem(`lecturenex:notification-welcome-tested:${currentUser.id}`, "1");
      await loadNotificationPage();
      render();
      setNotice("Welcome to LECTURENEX notifications. You’re ready to receive important academic and account updates.", "success");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "We could not send your welcome notification. Please try again.", "error");
      button.removeAttribute("disabled");
    }
    return;
  } else if (action === "disable-push") {
    if (!currentUser) return;
    try {
      await disablePushNotifications(currentUser.id);
      notificationPreferences = await loadNotificationPreferences(currentUser.id);
      render();
      setNotice("Push notifications are turned off for this device.", "success");
    } catch (error) { setNotice(error instanceof Error ? error.message : "Could not turn off push notifications.", "error"); }
    return;
  } else if (action === "save-notification-preferences") {
    if (!currentUser) return;
    const read = (id: string) => Boolean(document.querySelector<HTMLInputElement>(id)?.checked);
    const pushRequested = read("#pref-push");
    const nextPreferences: NotificationPreferences = {
      in_app_enabled: read("#pref-in-app"),
      push_enabled: pushRequested,
      billing_enabled: read("#pref-billing"),
      academic_enabled: read("#pref-academic"),
      product_updates_enabled: read("#pref-product"),
      weekly_digest_enabled: read("#pref-weekly"),
      security_enabled: read("#pref-security"),
      engagement_enabled: read("#pref-engagement"),
    };
    try {
      if (pushRequested && !notificationPreferences.push_enabled) {
        await enablePushNotifications(currentUser.id);
      } else if (!pushRequested && notificationPreferences.push_enabled) {
        await disablePushNotifications(currentUser.id);
      }
      await saveNotificationPreferences(currentUser.id, nextPreferences);
      notificationPreferences = nextPreferences;
      render();
      setNotice("Your notification preferences have been saved.", "success");
    } catch (error) { setNotice(error instanceof Error ? error.message : "Could not save notification preferences.", "error"); }
    return;
  } else if (action === "back-notification-list") { selectedNotificationId = null; render(); return;
  } else if (action === "mark-all-notifications-read") {
    try { await markAllNotificationsRead(); await loadNotificationPage(); }
    catch (error) { setNotice(error instanceof Error ? error.message : "Could not update notifications.", "error"); }
    return;
  } else if (action === "delete-notification") {
    const id = button.dataset.id;
    if (!id) return;
    try {
      await deleteNotification(id);
      notificationRows = notificationRows.filter((row) => row.id !== id);
      await refreshNotificationBadge();
      if (page === "notifications") render();
      setNotice("Notification deleted.", "success");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Could not delete this notification.", "error");
    }
    return;
  } else if (action === "open-notification") {
    const item = notificationRows.find((row) => row.id === button.dataset.id);
    if (!item) return;
    if (!item.read_at) { try { await markNotificationRead(item.id); } catch { /* The list can still be opened. */ } }
    await refreshNotificationBadge();
    if (item.category === "product") { selectedNotificationId = item.id; page = "notifications"; writeNavigationHistory("push"); render(); return; }
    if (item.action_url) {
      try {
        const url = new URL(item.action_url, window.location.origin);
        if (url.origin === window.location.origin) { window.location.assign(url.href); return; }
      } catch { /* Ignore unsafe or malformed action links. */ }
    }
    await loadNotificationPage();
    return;
  } else if (action === "open-current-plan") {
    page = "usage";
    usageSection = "my-plan";
    writeNavigationHistory("push");
    render();
    return;
  } else if (action === "dismiss-pro-nudge") {
    proUpgradeNudgeVisible = false;
    if (proUpgradeNudgeTimer !== null) window.clearTimeout(proUpgradeNudgeTimer);
    proUpgradeNudgeTimer = null;
    render();
    return;
  } else if (action === "upgrade-pro-nudge") {
    proUpgradeNudgeVisible = false;
    if (proUpgradeNudgeTimer !== null) window.clearTimeout(proUpgradeNudgeTimer);
    proUpgradeNudgeTimer = null;
    page = "usage"; usageSection = "plans"; billingOptionsExpanded = false; selectedBillingInterval = null;
    writeNavigationHistory("push"); render(); return;
  } else if (action === "usage-select-plan") {
    page = "usage";
    usageSection = "plans";
    billingOptionsExpanded = true;
    selectedBillingInterval = null;
    writeNavigationHistory("push");
    render();
    return;
  } else if (action === "usage-checkout-back") {
    usageSection = "plans";
    billingOptionsExpanded = true;
    render();
    return;
  } else if (action === "usage-back-to-plans") {
    billingOptionsExpanded = false;
    selectedBillingInterval = null;
    render();
    return;
  } else if (action === "select-billing-currency") {
    const currency = button.dataset.currency || "";
    if (currency !== "NGN" && currency !== "USD") return;
    selectedBillingCurrency = currency;
    document.querySelectorAll<HTMLButtonElement>(".usage-currency-choice").forEach((choice) => {
      const active = choice.dataset.currency === currency;
      choice.classList.toggle("is-active", active);
      choice.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll<HTMLElement>("[data-billing-currency-price]").forEach((price) => {
      price.textContent = currency === "NGN" ? price.dataset.ngn || "" : price.dataset.usd || "";
    });
    return;
  } else if (action === "select-billing-period") {
    const interval = button.dataset.interval || "";
    if (!["month","quarter","half_year","year"].includes(interval)) return;
    selectedBillingInterval = interval;
    usageSection = "checkout";
    writeNavigationHistory("push");
    render();
    return;
  } else if (action === "specialist-tour-replay") {
    const replayTool = createToolPreset || (proCourseWorkflowMode ? "course_to_class_workflow" : null);
    if (!currentUser || !replayTool) return;
    specialistTourTool = replayTool;
    specialistTourStep = 0;
    specialistTourOpen = true;
    render(); return;
  } else if (action === "specialist-tour-prev") {
    specialistTourStep = Math.max(0, specialistTourStep - 1);
    render(); return;
  } else if (action === "specialist-tour-next") {
    if (!currentUser || !specialistTourTool) return;
    if (specialistTourStep >= specialistTourTotalSteps - 1) {
      localStorage.setItem("lecturenex:specialist-tour:v1:" + currentUser.id + ":" + specialistTourTool, "1");
      specialistTourOpen = false;
    } else specialistTourStep += 1;
    render(); return;
  } else if (action === "specialist-tour-skip") {
    if (currentUser && specialistTourTool) localStorage.setItem("lecturenex:specialist-tour:v1:" + currentUser.id + ":" + specialistTourTool, "1");
    specialistTourOpen = false;
    render(); return;
  } else if (action === "start-academic-automation") {
    const mode = document.querySelector<HTMLSelectElement>("#academic-automation-task")?.value || "exam_questions";
    const proPlan = accountUsage.plans.find((plan) => plan.planKey === accountUsage.planKey);
    if (!accountUsage.available || accountUsage.planKey !== "pro") {
      createProToolsHub = false; usageSection = "plans"; page = "usage"; writeNavigationHistory("push"); render();
      setNotice(translateUiText("Premium access required", uiLanguage), "info"); return;
    }
    createProToolsHub = false;
    specialistTourOpen = false;
    specialistTourStep = 0;
    createCoursePresetId = null;
    if (mode === "assessment_marking_studio" || mode === "course_alignment_checker") {
      const enabled = mode === "assessment_marking_studio" ? proPlan?.assessmentMarkingStudioEnabled === true : proPlan?.courseAlignmentCheckerEnabled === true;
      if (!enabled) { setNotice(translateUiText("This workflow is not enabled for the current plan.", uiLanguage), "error"); render(); return; }
      createToolPreset = mode;
      createTaskPreset = mode === "assessment_marking_studio" ? "marking_guide" : "course_outline";
      proCourseWorkflowMode = false;
      specialistTourTool = mode;
    } else if (mode === "course_to_class_workflow") {
      createToolPreset = null;
      proCourseWorkflowMode = true;
      createTaskPreset = "course_outline";
      specialistTourTool = "course_to_class_workflow";
    } else {
      const supported = ["exam_questions","lecture_notes","research_summary","course_outline","presentation_deck"];
      createToolPreset = null;
      proCourseWorkflowMode = false;
      createTaskPreset = supported.includes(mode) ? mode : "lecture_notes";
      specialistTourTool = null;
    }
    if (currentUser && specialistTourTool) {
      const tourKey = "lecturenex:specialist-tour:v1:" + currentUser.id + ":" + specialistTourTool;
      specialistTourOpen = localStorage.getItem(tourKey) !== "1";
    }
    page = "create";
    writeNavigationHistory("push");
    render();
    return;
  } else if (action === "open-pro-tools") {
    if (!accountUsage.available || accountUsage.planKey !== "pro") {
      usageSection = "plans"; page = "usage"; writeNavigationHistory("push"); render(); return;
    }
    // The same action is used from Create and from the current Premium plan card.
    // Always route to Create before opening the integrated workspace.
    page = "create";
    createProToolsHub = true;
    proCourseWorkflowMode = false;
    writeNavigationHistory("push");
    render();
    return;
  } else if (action === "close-pro-tools") {
    createProToolsHub = false; render(); return;
  } else if (action === "start-pro-course-workflow") {
    createProToolsHub = false;
    if (!accountUsage.available || accountUsage.planKey !== "pro") {
      page = "usage"; usageSection = "plans"; billingOptionsExpanded = false;
      writeNavigationHistory("push"); render();
      setNotice(translateUiText("Unlock Premium to start the guided course-to-class workflow.", uiLanguage), "info");
      return;
    }
    proCourseWorkflowMode = true;
    createToolPreset = null;
    createTaskPreset = "course_outline";
    createCoursePresetId = null;
    specialistTourTool = "course_to_class_workflow";
    specialistTourOpen = false;
    specialistTourStep = 0;
    const tourKey = "lecturenex:specialist-tour:v1:" + currentUser?.id + ":course_to_class_workflow";
    if (currentUser && localStorage.getItem(tourKey) !== "1") specialistTourOpen = true;
    page = "create";
    render();
    return;
  } else if (action === "usage-open-section") {
    const next = button.dataset.section as UsageSection;
    if (!["allowance","workspace","my-plan","plans","faq-list"].includes(next)) return;
    usageSection = next;
    if (next === "plans") { billingOptionsExpanded = false; selectedBillingInterval = null; }
    writeNavigationHistory("push"); render(); return;
  } else if (action === "usage-open-faq") {
    usageFaqIndex = Math.max(0, Number(button.dataset.index || 0)); usageSection = "faq-answer"; writeNavigationHistory("push"); render(); return;
  } else if (action === "usage-faq-page-prev") { usageFaqPage = Math.max(0,usageFaqPage-1); render(); return;
  } else if (action === "usage-faq-page-next") { usageFaqPage = Math.min(1,usageFaqPage+1); render(); return;
  } else if (action === "usage-plan-prev") { planComparisonPage = Math.max(0,planComparisonPage-1); render(); return;
  } else if (action === "usage-plan-next") { planComparisonPage = Math.min(Math.max(0,accountUsage.plans.length-1),planComparisonPage+1); render(); return;
  } else if (action === "usage-back") { if (history.state?.app === "lecturnex" && history.state.page === "usage" && history.length>1) { history.back(); return; } if (usageSection === "overview") { page = "home"; writeNavigationHistory("replace"); } else if (usageSection === "checkout") { usageSection = "plans"; billingOptionsExpanded = true; } else { usageSection = usageSection === "faq-answer" ? "faq-list" : "overview"; } render(); return;
  } else if (action === "view-plans") { usageSection="plans"; planComparisonPage=0; billingOptionsExpanded=false; selectedBillingInterval=null; page="usage"; writeNavigationHistory("push"); render(); return;
  } else if (action === "launch-pro-tool") {
    const tool = button.dataset.tool;
    if (tool !== "assessment_marking_studio" && tool !== "course_alignment_checker") return;
    const hasProAccess = accountUsage.available && accountUsage.planKey === "pro";
    if (!hasProAccess) { usageSection = "plans"; page = "usage"; writeNavigationHistory("push"); render(); setNotice(translateUiText("Upgrade to Premium to use this specialist studio.", uiLanguage), "info"); return; }
    createProToolsHub = false;
    proCourseWorkflowMode = false;
    specialistTourOpen = false;
    specialistTourStep = 0;
    createToolPreset = tool;
    createTaskPreset = tool === "assessment_marking_studio" ? "marking_guide" : "course_outline";
    createCoursePresetId = null;
    page = "create";
    writeNavigationHistory("push");
    render();
    return;
  } else if (action === "clear-pro-tool") {
    createProToolsHub = false;
    proCourseWorkflowMode = false;
    specialistTourOpen = false;
    specialistTourTool = null;
    createToolPreset = null;
    createTaskPreset = null;
    createCoursePresetId = null;
    render();
    return;
  } else if (action === "dismiss-generated") { generatedResultVisible=false; workflowPromptOpen=false; render(); return;
  }
  if (action === "library-page-prev") {
    if (libraryPage > 0) { libraryPage -= 1; void loadLibrary(); }
    return;
  } else if (action === "library-page-next") {
    const maxPage = Math.max(0, Math.ceil(libraryTotal / LIBRARY_PAGE_SIZE) - 1);
    if (libraryPage < maxPage) { libraryPage += 1; void loadLibrary(); }
    return;
  } else if (action === "course-page-prev") {
    coursePage = Math.max(0, coursePage - 1);
    render();
    return;
  } else if (action === "course-page-next") {
    coursePage = Math.min(Math.max(0, Math.ceil(courses.length / COURSE_PAGE_SIZE) - 1), coursePage + 1);
    render();
    return;
  } else if (action === "offline-page-prev") {
    offlineDraftPage = Math.max(0, offlineDraftPage - 1);
    render();
    return;
  } else if (action === "offline-page-next") {
    offlineDraftPage = Math.min(Math.max(0, Math.ceil(offlineDrafts.length / OFFLINE_DRAFT_PAGE_SIZE) - 1), offlineDraftPage + 1);
    render();
    return;
  }
  if (action === "dismiss-workflow-prompt" && button.classList.contains("workflow-prompt-backdrop") && target !== button) return;
  if (action === "dismiss-workflow-prompt") {
    workflowPromptOpen = false;
    render();
    return;
  }

  if (action === "accept-optional-cookies") {
    saveCookieConsent(true);
  } else if (action === "reject-optional-cookies") {
    saveCookieConsent(false);
  } else if (action === "manage-cookies") {
    cookiePreferencesOpen = true;
    render();
  } else if (action === "close-cookie-preferences") {
    cookiePreferencesOpen = false;
    render();
  } else if (action === "save-cookie-preferences") {
    const analytics = document.querySelector<HTMLInputElement>("#analytics-consent")?.checked || false;
    saveCookieConsent(analytics);
  } else if (action === "profile-step-next") {
    setProfileSettingsStep(profileSettingsStep + 1, true);
  } else if (action === "profile-step-back") {
    setProfileSettingsStep(profileSettingsStep - 1);
  } else if (action === "onboarding-intro-continue") {
    onboardingIntroAccepted = true;
    onboardingStep = 1;
    render();
  } else if (action === "onboarding-next") {
    setOnboardingStep(onboardingStep + 1, true);
  } else if (action === "onboarding-back") {
    setOnboardingStep(onboardingStep - 1);
  } else if (action === "back-from-legal") {
    history.back();
  } else if (action === "toggle-auth" || action === "set-auth-mode") {
    authMode = action === "set-auth-mode"
      ? (button.dataset.mode === "signup" ? "signup" : "signin")
      : (authMode === "signin" ? "signup" : "signin");
    authFormDraft = null;
    page = "home";
    settingsSection = "overview";
    writeNavigationHistory("replace");
    notice = "";
    render();
  } else if (action === "sign-in-to-sync") {
    // Preserve local snapshots while returning to the real Supabase sign-in flow.
    currentUser = null;
    profile = null;
    offlineAccess = false;
    page = "home";
    settingsSection = "overview";
    notificationRows = []; unreadNotifications = 0; notificationPreferencesLoadedFor = null;
    authMode = "signin";
    writeNavigationHistory("replace");
    notice = "Sign in to verify your account and sync your saved workspace. Your offline copy will remain on this device.";
    noticeType = "info";
    render();
  } else if (action === "admin-refresh") {
    adminAccessStatus = "idle";
    void loadAdminFeedback();
    return;
  } else if (action === "plan-page-prev") {
    planComparisonPage = Math.max(0, planComparisonPage - 1);
    render();
    return;
  } else if (action === "plan-page-next") {
    planComparisonPage = Math.min(Math.max(0, accountUsage.plans.length - 1), planComparisonPage + 1);
    render();
    return;
  } else if (action === "refresh-usage") {
    await refreshAccountUsage(true);
    planComparisonPage = 0;
    render();
    setNotice(accountUsage.available ? "Your AI allowance has been refreshed." : "We could not refresh your AI allowance. Check your connection and try again.", accountUsage.available ? "success" : "error");
  } else if (action === "signout") {
    if (button instanceof HTMLButtonElement) {
      button.disabled = true;
      button.setAttribute("aria-busy", "true");
    }
    const signedOutId = currentUser?.id;
    // Start device cleanup while the current session is available, but never block sign-out on it.
    const releaseRegistration = signedOutId
      ? releaseCurrentPushRegistration(signedOutId).catch(() => undefined)
      : Promise.resolve();
    localStorage.removeItem(LAST_SIGNED_IN_USER_KEY);
    await supabase.auth.signOut({ scope: "local" }).catch(() => undefined);
    if (signedOutId) {
      localStorage.removeItem(profileCacheKey(signedOutId));
      localStorage.removeItem(coursesCacheKey(signedOutId));
      localStorage.removeItem("lecturnex-workflows:" + signedOutId);
      void clearWorkspaceSnapshots(signedOutId).catch(() => undefined);
    }
    void clearOfflineDrafts().catch(() => undefined);
    void releaseRegistration;
    localStorage.removeItem(LAST_SIGNED_IN_USER_KEY);
    courses = [];
    documents = [];
    accountUsage = { ...DEFAULT_ACCOUNT_USAGE, remaining: 0, available: false };
    lastAccountUsageRefreshAt = 0;
    offlineAccess = false;
    currentUser = null;
    profile = null;
    page = "home";
    settingsSection = "overview";
    authMode = "signin";
    writeNavigationHistory("replace");
    render();
  } else if (action === "open-course-modal") {
    modalCourseTitle = "";
    editingCourseId = null;
    modal = "course";
    render();
  } else if (action === "edit-course") {
    editingCourseId = button.dataset.id || null;
    modalCourseTitle = "";
    modal = "course";
    render();
  } else if (action === "open-course") {
    selectedCourseId = button.dataset.id || null;
    if (!selectedCourseId) return;
    writeNavigationHistory("push");
    void loadLibrary();
    render();
  } else if (action === "back-to-courses") {
    selectedCourseId = null;
    writeNavigationHistory("push");
    render();
  } else if (action === "course-task") {
    const courseId = button.dataset.courseId || selectedCourseId || "";
    page = "create";
    selectedCourseId = null;
    createTaskPreset = button.dataset.task || "lecture_notes";
    createCoursePresetId = courseId || null;
    selectedDocument = null;
    editingDocument = false;
    writeNavigationHistory("push");
    void loadCourses();
    void loadLibrary();
    render();
  } else if (action === "suggest-course") {
    modalCourseTitle = button.dataset.courseTitle || "";
    editingCourseId = null;
    modal = "course";
    render();
    window.setTimeout(() => document.querySelector<HTMLInputElement>("#course-title")?.focus(), 30);
  } else if (action === "close-modal") {
    if (button.classList.contains("modal-backdrop") && target !== button) return;
    modal = null;
    modalCourseTitle = "";
    editingCourseId = null;
    render();
  } else if (action === "resume-workflow") {
    if (!currentUser || offlineAccess || !navigator.onLine) {
      setNotice("Reconnect to resume an academic workflow. Your last-synced workspace remains available offline.", "info");
      return;
    }
    const workflow = activeWorkflows.find((item) => item.id === button.dataset.id);
    if (!workflow) {
      setNotice("This workflow is no longer in your active list. Refresh your workspace and try again.", "error");
      return;
    }
    try {
      const resumable = await getResumableWorkflow(workflow, currentUser.id);
      activeWorkflowId = workflow.id;
      workflowPreviousDocumentId = resumable.sourceDocument.id;
      workflowSourceTitle = resumable.sourceDocument.title;
      workflowSourceText = resumable.sourceDocument.content_markdown;
      generatedDocument = {
        id: resumable.sourceDocument.id,
        title: resumable.sourceDocument.title,
        content: resumable.sourceDocument.content_markdown,
      };
      generatedTask = workflow.current_stage === "research_analysis" ? "research_summary" : workflow.current_stage;
      createTaskPreset = resumable.nextTask;
      createCoursePresetId = null;
      selectedCourseId = null;
      selectedDocument = null;
      editingDocument = false;
      workflowPromptOpen = false;
      generatedResultVisible = false;
      page = "create";
      notice = "Your workflow is restored. Review the previous approved document, then decide whether to create the next stage.";
      noticeType = "info";
      writeNavigationHistory("push");
      render();
      void loadCourses();
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "We could not restore this workflow. Try again.", "error");
    }
  } else if (action === "workflow-next") {
    const nextTask = button.dataset.task || "";
    if (!generatedDocument || !["lesson_plan","lecture_notes","exam_questions","marking_guide"].includes(nextTask)) return;
    if (!activeWorkflowId && currentUser && ["research_summary","course_outline","lesson_plan","lecture_notes","exam_questions"].includes(generatedTask || "")) {
      const stageBySource: Record<string,string> = { research_summary:"research_analysis", course_outline:"research_analysis", lesson_plan:"lesson_plan", lecture_notes:"lecture_notes", exam_questions:"exam_questions" };
      const initialStage = stageBySource[generatedTask || ""] || "research_analysis";
      const workflowType = ["lecture_notes","exam_questions"].includes(generatedTask || "") ? "teaching_to_assessment" : "research_to_teaching";
      const initialOrder = ({research_analysis:1,lesson_plan:2,lecture_notes:3,exam_questions:4} as Record<string,number>)[initialStage];
      const { data: workflow, error: workflowError } = await supabase.from("academic_workflows").insert({
        owner_user_id: currentUser.id,
        workflow_type: workflowType,
        title: generatedDocument.title.slice(0, 180),
        source_document_id: generatedDocument.id,
        current_stage: initialStage,
        status: "active",
        workflow_metadata: { source: "LECTURENEX academic workflow", created_from: "saved_document_continue", source_document_type: generatedTask },
      }).select("id").single();
      if (!workflowError && workflow?.id) {
        activeWorkflowId = workflow.id;
        workflowLocalOnly = false;
        workflowPreviousDocumentId = generatedDocument.id;
        const { error: stepError } = await supabase.from("academic_workflow_steps").insert({
          workflow_id: workflow.id,
          owner_user_id: currentUser.id,
          step_key: initialStage,
          step_order: initialOrder,
          status: "ready",
          output_document_id: generatedDocument.id,
        });
        if (stepError) {
          workflowLocalOnly = true;
          console.warn("Research workflow step could not be saved:", stepError);
        }
      } else {
        workflowLocalOnly = true;
        console.warn("Research workflow could not be saved; continuing in this session:", workflowError);
        notice = "Your saved document is ready. Workflow sync is unavailable, but you can still continue in this session.";
        noticeType = "info";
      }
    } else if (!currentUser) {
      workflowLocalOnly = true;
      notice = "Your document is ready. Sign in to save workflow progress across devices; you can still continue in this session.";
      noticeType = "info";
    }
    workflowPromptOpen = false;
    generatedResultVisible = false;
    workflowSourceText = generatedDocument.content;
    workflowSourceTitle = generatedDocument.title;
    workflowPreviousDocumentId = generatedDocument.id;
    generatedTask = null;
    createTaskPreset = nextTask;
    createCoursePresetId = null;
    page = "create";
    selectedDocument = null;
    editingDocument = false;
    writeNavigationHistory("push");
    discardGenerateFormSnapshotOnNextRender = true;
    render();
  } else if (action === "pause-workflow") {
    workflowPromptOpen = false;
    if (!currentUser || !activeWorkflowId) {
      setNotice("This workflow cannot be paused until its saved record is available.", "error");
      return;
    }
    const workflowId = activeWorkflowId;
    const { error: pauseError } = await supabase
      .from("academic_workflows")
      .update({ status: "paused" })
      .eq("id", workflowId)
      .eq("owner_user_id", currentUser.id);
    if (pauseError) {
      setNotice(friendlyError(pauseError), "error");
      return;
    }
    activeWorkflowId = null;
    workflowPreviousDocumentId = null;
    workflowSourceText = "";
    workflowSourceTitle = "";
    generatedTask = null;
    selectedDocument = null;
    editingDocument = false;
    page = "home";
    writeNavigationHistory("push");
    activeWorkflows = await listAcademicWorkflows(currentUser.id).catch(() => readCachedWorkflows(currentUser!.id));
    cacheWorkflows(currentUser.id, activeWorkflows);
    render();
    setNotice("Your academic workflow is paused. You can resume it from Home whenever you are ready.", "success");
  } else if (action === "quick-create") {
    const task = button.dataset.task || "research_summary";
    page = "create";
    selectedCourseId = null;
    createTaskPreset = task;
    createCoursePresetId = null;
    selectedDocument = null;
    writeNavigationHistory("push");
    void loadCourses();
    void loadLibrary();
    render();
  } else if (action === "toggle-course") {
    if (offlineAccess || !navigator.onLine) {
      setNotice("Course changes need an internet connection. You can still review your saved courses offline.", "info");
      return;
    }
    const course = courses.find((item) => item.id === button.dataset.id);
    if (course) {
      try {
        await setCourseActive(course.id, !course.is_active);
        courses = await listCourses();
        if (currentUser) void saveWorkspaceSnapshot(currentUser.id, "courses", courses).catch(() => undefined);
        setNotice(course.is_active ? "Course archived. Its saved materials remain in your library." : "Course restored to your active courses.", "success");
      } catch (error) {
        setNotice(friendlyError(error), "error");
      }
    }
  } else if (action === "use-course") {
    selectedCourseId = button.dataset.id || null;
    if (!selectedCourseId) return;
    writeNavigationHistory("push");
    void loadLibrary();
    render();
  } else if (action === "open-document") {
    selectedDocument = documents.find((item) => item.id === button.dataset.id) || null;
    if (selectedDocument) {
      generatedDocument = { id: selectedDocument.id, title: selectedDocument.title, content: selectedDocument.content_markdown };
      generatedTask = selectedDocument.document_type;
    } else {
      generatedDocument = null;
      generatedTask = null;
    }
    editingDocument = false;
    page = "library";
    render();
  } else if (action === "edit-document") {
    editingDocument = true;
    render();
  } else if (action === "open-generated" || action === "edit-generated") {
    selectedDocument = documents.find((item) => item.id === generatedDocument?.id) || null;
    if (selectedDocument) {
      generatedResultVisible = false;
      workflowPromptOpen = false;
      editingDocument = action === "edit-generated";
      page = "library";
      writeNavigationHistory("push");
      render();
    }
  } else if (action === "cancel-document-edit") {
    editingDocument = false;
    render();
  } else if (action === "back-library") {
    selectedDocument = null;
    editingDocument = false;
    render();
  } else if (action === "delete-document" && selectedDocument) {
    if (offlineAccess || !navigator.onLine) {
      setNotice("Deleting a library document requires an internet connection and an active account.", "info");
      return;
    }
    const documentToDelete = selectedDocument;
    const confirmed = window.confirm(`Delete "${documentToDelete.title}" from your library? This cannot be undone.`);
    if (!confirmed) return;
    busy = true;
    render();
    try {
      await deleteDocument(documentToDelete.id);
      selectedDocument = null;
      editingDocument = false;
      await loadLibrary();
      await refreshAccountUsage(true);
      if (currentUser) {
        const cachedDocuments = await listDocuments(100);
        void saveWorkspaceSnapshot(currentUser.id, "documents", cachedDocuments).catch(() => undefined);
      }
      setNotice("Document deleted from your library.", "success");
    } catch (error) {
      setNotice(friendlyError(error), "error");
    } finally {
      busy = false;
      render();
    }
  } else if (action === "print-document" && selectedDocument) {
    window.print();
  } else if (action === "download-document" && selectedDocument) {
    button.closest("details")?.removeAttribute("open");
    exportTarget = { title: selectedDocument.title, content: selectedDocument.content_markdown, documentType: selectedDocument.document_type, courseTitle: courses.find((course) => course.id === selectedDocument?.course_id)?.title };
    render();
  } else if (action === "save-offline-task") {
    const form = document.querySelector<HTMLFormElement>("#generate-form");
    if (!form) return;
    try {
      await saveTaskRecoveryDraft(form);
      offlineDraftPage = 0;
      offlineDrafts = getOfflineDrafts();
      setNotice("Your task has been saved on this device and can be resumed later. AI generation and credit use happen only when you generate online.", "success");
    } catch {
      setNotice("This browser could not save the offline task. Check available device storage.", "error");
    }
  } else if (action === "export-offline-drafts") {
    try {
      const backup = await createOfflineDraftBackup();
      const file = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      link.download = `lecturenex-offline-drafts-${new Date().toISOString().slice(0,10)}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setNotice("Your offline drafts backup has been downloaded. Keep the file somewhere private.", "success");
    } catch (error) {
      setNotice(friendlyError(error), "error");
    }
  } else if (action === "import-offline-drafts") {
    document.querySelector<HTMLInputElement>("#offline-draft-import-file")?.click();
  } else if (action === "resume-offline-task") {
    const draft = getOfflineDrafts().find((item) => item.id === button.dataset.id);
    if (!draft?.taskPayload) {
      setNotice("This older saved item contains notes only and cannot restore the task form.", "info");
      return;
    }
    const task = draft.taskPayload;
    page = "create";
    selectedCourseId = null;
    createTaskPreset = task.taskType;
    const savedToolMatch = String(task.extraContext || "").match(/^\[LECTURENEX_PRO_TOOL:(assessment_marking_studio|course_alignment_checker)\]/);
    createToolPreset = savedToolMatch?.[1] === "assessment_marking_studio" || savedToolMatch?.[1] === "course_alignment_checker" ? savedToolMatch[1] : null;
    createCoursePresetId = task.courseId && courses.some((course) => course.id === task.courseId) ? task.courseId : null;
    selectedDocument = null;
    editingDocument = false;
    notice = "Your saved task has been restored. Pasted source text is not included in offline backups.";
    noticeType = "info";
    writeNavigationHistory("push");
    render();
    // The selected task and course are already rendered from their presets.
    // Wait for two paint frames so the form is mounted before restoring its values.
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => {
      const form = document.querySelector<HTMLFormElement>("#generate-form");
      if (!form) return;
      const setValue = (selector: string, value: string) => {
        const field = form.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(selector);
        if (!field) return;
        if (field instanceof HTMLSelectElement && !Array.from(field.options).some((option) => option.value === value)) return;
        field.value = value;
        field.dispatchEvent(new Event("input", { bubbles: true }));
        field.dispatchEvent(new Event("change", { bubbles: true }));
      };
      setValue("#taskType", task.taskType);
      setValue("#preferredLanguage", task.preferredLanguage || profile?.preferred_language || "en");
      setValue("#courseId", createCoursePresetId || "");
      setValue("#topic", draft.title);
      setValue("#academicLevel", task.academicLevel);
      setValue("#depth", task.depth);
      setValue("#targetAudience", task.targetAudience);
      setValue("#questionCount", String(task.questionCount));
      setValue("#totalMarks", String(task.totalMarks || 100));
      setValue("#learningOutcomes", (task.learningOutcomes || []).join("\n"));
      setValue("#bloomFocus", task.bloomFocus || "balanced");
      setValue("#difficulty", task.difficulty);
      setValue("#durationMinutes", String(task.durationMinutes));
      setValue("#slideCount", String(task.slideCount || 8));
      setValue("#presentationStyle", task.presentationStyle || "classic");
      setValue("#extraContext", task.extraContext);
      const sourceText = form.querySelector<HTMLTextAreaElement>("#sourceText");
      if (sourceText) sourceText.value = "";
      form.querySelectorAll<HTMLInputElement>('input[name="questionTypes"]').forEach((input) => {
        input.checked = task.questionTypes.includes(input.value);
      });
      form.querySelectorAll<HTMLInputElement>('input[name="sourceDocumentIds"]').forEach((input) => {
        input.checked = task.sourceDocumentIds.includes(input.value);
      });
    }));
  } else if (action === "check-offline-storage") {
    await inspectOfflineStorage();
    render();
  } else if (action === "protect-offline-storage") {
    const granted = await requestPersistentWorkspaceStorage();
    await inspectOfflineStorage();
    setNotice(granted === true
      ? "Your browser has granted persistent storage for LECTURENEX on this device."
      : granted === false
        ? "The browser did not grant persistent storage. LECTURENEX will continue using normal device storage."
        : "Persistent storage is not supported by this browser.", granted === true ? "success" : "info");
  } else if (action === "download-offline") {
    const draft = getOfflineDrafts().find((item) => item.id === button.dataset.id);
    if (draft) {
      exportTarget = { title: draft.title, content: draft.content, documentType: draft.kind === "task" ? "saved academic task" : "personal teaching note" };
      render();
    }
  } else if (action === "delete-offline") {
    if (button.dataset.id && window.confirm("Delete this offline note from this device?")) {
      await deleteOfflineDraft(button.dataset.id);
      offlineDrafts = getOfflineDrafts();
      render();
    }
  } else if (action === "download-generated" && generatedDocument) {
    exportTarget = { title: generatedDocument.title, content: generatedDocument.content, documentType: generatedTask || "academic material" };
    render();
  } else if (action === "close-export") {
    exportTarget = null;
    render();
  } else if (action === "export-slides" && exportTarget) {
    const targetForExport = { ...exportTarget };
    pendingShareFile = null;
    exportInProgress = true;
    exportTarget = null;
    setNotice("Preparing your PowerPoint presentation…", "info", true);
    try {
      const { downloadPowerPoint } = await import("./lib/export");
      const exportedFile = await downloadPowerPoint({ ...targetForExport, audience: exportAudience, lecturerName: exportIncludeLecturerIdentity ? (profile?.preferred_name || profile?.full_name || undefined) : undefined, institutionName: exportIncludeLecturerIdentity ? (profile?.institution_name || undefined) : undefined, includeLecturerIdentity: exportIncludeLecturerIdentity, includeBranding: true });
      pendingShareFile = exportedFile;
      exportInProgress = false;
      setNotice("Your editable PowerPoint is ready. Tap the share icon to send it to WhatsApp or another app.", "success", true);
    } catch (error) {
      exportInProgress = false;
      setNotice(error instanceof Error ? error.message : "The PowerPoint file could not be created. Please try again.", "error", true);
    }
  } else if (action === "export-pdf" && exportTarget) {
    const targetForExport = { ...exportTarget };
    pendingShareFile = null;
    exportInProgress = true;
    exportTarget = null;
    setNotice("Preparing your PDF handout…", "info", true);
    try {
      const { downloadHandoutPdf } = await import("./lib/export");
      const exportedFile = await downloadHandoutPdf({ ...targetForExport, audience: exportAudience, lecturerName: exportIncludeLecturerIdentity ? (profile?.preferred_name || profile?.full_name || undefined) : undefined, institutionName: exportIncludeLecturerIdentity ? (profile?.institution_name || undefined) : undefined, includeLecturerIdentity: exportIncludeLecturerIdentity, includeBranding: true });
      pendingShareFile = exportedFile;
      exportInProgress = false;
      setNotice("Your multi-page PDF handout is ready. Tap the share icon to send it to WhatsApp or another app.", "success", true);
    } catch (error) {
      console.warn("LECTURENEX PDF export failed:", error);
      exportInProgress = false;
      setNotice("We couldn't prepare this PDF just now. Your original document is safe. Please try again.", "error", true);
    }
  } else if (action === "export-word" && exportTarget) {
    const targetForExport = { ...exportTarget };
    pendingShareFile = null; exportInProgress = true; exportTarget = null;
    setNotice(translateUiText("Preparing your Word document…", uiLanguage), "info", true);
    try {
      const { downloadWordDocument } = await import("./lib/officeExport");
      const exportedFile = downloadWordDocument({ ...targetForExport, audience: exportAudience, lecturerName: exportIncludeLecturerIdentity ? (profile?.preferred_name || profile?.full_name || undefined) : undefined, institutionName: exportIncludeLecturerIdentity ? (profile?.institution_name || undefined) : undefined, includeLecturerIdentity: exportIncludeLecturerIdentity, includeBranding: true });
      pendingShareFile = exportedFile; exportInProgress = false;
      setNotice(translateUiText("Your editable Word document is ready. You can share it or open it in an office app.", uiLanguage), "success", true);
    } catch (error) {
      exportInProgress = false;
      setNotice(error instanceof Error ? error.message : translateUiText("The Word document could not be created. Please try again.", uiLanguage), "error", true);
    }
  } else if (action === "export-workbook" && exportTarget) {
    const targetForExport = { ...exportTarget };
    pendingShareFile = null; exportInProgress = true; exportTarget = null;
    setNotice(translateUiText("Preparing your Excel workbook…", uiLanguage), "info", true);
    try {
      const { downloadAcademicWorkbook } = await import("./lib/officeExport");
      const exportedFile = downloadAcademicWorkbook({ ...targetForExport, audience: exportAudience, lecturerName: exportIncludeLecturerIdentity ? (profile?.preferred_name || profile?.full_name || undefined) : undefined, institutionName: exportIncludeLecturerIdentity ? (profile?.institution_name || undefined) : undefined, includeLecturerIdentity: exportIncludeLecturerIdentity, includeBranding: true });
      pendingShareFile = exportedFile; exportInProgress = false;
      setNotice(translateUiText("Your Excel workbook is ready to edit and share.", uiLanguage), "success", true);
    } catch (error) {
      exportInProgress = false;
      setNotice(error instanceof Error ? error.message : translateUiText("The Excel workbook could not be created. Please try again.", uiLanguage), "error", true);
    }
  } else if (action === "export-csv" && exportTarget) {
    const targetForExport = { ...exportTarget };
    pendingShareFile = null; exportInProgress = true; exportTarget = null;
    setNotice(translateUiText("Preparing your CSV file…", uiLanguage), "info", true);
    try {
      const { downloadAcademicCsv } = await import("./lib/officeExport");
      const exportedFile = downloadAcademicCsv({ ...targetForExport, audience: exportAudience, lecturerName: exportIncludeLecturerIdentity ? (profile?.preferred_name || profile?.full_name || undefined) : undefined, institutionName: exportIncludeLecturerIdentity ? (profile?.institution_name || undefined) : undefined, includeLecturerIdentity: exportIncludeLecturerIdentity, includeBranding: true });
      pendingShareFile = exportedFile; exportInProgress = false;
      setNotice(translateUiText("Your CSV file is ready to use in spreadsheet tools.", uiLanguage), "success", true);
    } catch (error) {
      exportInProgress = false;
      setNotice(error instanceof Error ? error.message : translateUiText("The CSV file could not be created. Please try again.", uiLanguage), "error", true);
    }
  } else if (action === "dismiss-notice") {
    notice = "";
    noticeTimerKey = "";
    if (noticeTimer !== null) window.clearTimeout(noticeTimer);
    noticeTimer = null;
    button.closest(".notice")?.classList.add("is-leaving");
    window.setTimeout(() => button.closest(".notice")?.remove(), 240);
  } else if (action === "forgot-password") {
    const email = document.querySelector<HTMLInputElement>("#auth-email")?.value.trim();
    if (!email) {
      showAuthError(new Error("Enter your email address first."));
      return;
    }
    const redirectTo = window.location.origin + window.location.pathname;
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });
    if (error) showAuthError(error);
    else setNotice("Password reset instructions have been sent if this email is registered.", "success");
  } else if (action === "toggle-password") {
    const field = document.querySelector<HTMLInputElement>("#auth-password");
    if (field) {
      const reveal = field.type === "password";
      field.type = reveal ? "text" : "password";
      button.setAttribute("aria-label", reveal ? "Hide password" : "Show password");
    }
  } else if (action === "install") {
    if (installPrompt) {
      const prompt = installPrompt;
      await prompt.prompt();
      const choice = await prompt.userChoice;
      installPrompt = null;
      if (currentUser && choice.outcome === "dismissed") localStorage.setItem(`lecturenex:install-invite-dismissed:${currentUser.id}`, "1");
      if (currentUser && choice.outcome === "accepted") localStorage.setItem(`lecturenex:installed:${currentUser.id}`, "1");
      render();
    }
  } else if (action === "download-generated") {
    // Handled by the generated-result action above.
  }
});


// The viewport toast is portalled outside #app to avoid transformed layout ancestors.
document.addEventListener("click", (event) => {
  const button = (event.target as Element | null)?.closest<HTMLButtonElement>(".notice [data-action]");
  if (!button) return;
  const action = button.dataset.action;
  if (action === "share-export") {
    event.preventDefault();
    const file = pendingShareFile;
    if (!file) return;
    if (typeof navigator.share !== "function") {
      setNotice("This browser cannot open the phone share menu. Your file is still saved in Downloads.", "info", true);
      return;
    }
    const shareData: ShareData = { files: [file], title: file.name, text: file.name };
    try {
      // Verify that this browser can attach this exact file type, then call
      // the native share sheet synchronously within the user's tap.
      if (typeof navigator.canShare === "function" && !navigator.canShare({ files: [file] })) {
        setNotice("This browser cannot attach this file to its share menu. Open Downloads and use Share or Open with.", "info", true);
        return;
      }
      const sharePromise = navigator.share(shareData);
      void sharePromise.then(() => {
        setNotice("Your file was shared with the app you selected.", "success", true);
      }).catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        console.warn("LECTURENEX native file sharing failed:", error);
        setNotice("The phone could not open its share menu. Your file is still saved in Downloads.", "info", true);
      });
    } catch (error) {
      console.warn("LECTURENEX native file sharing failed:", error);
      setNotice("The phone could not open its share menu. Your file is still saved in Downloads.", "info", true);
    }
  } else if (action === "dismiss-notice") {
    notice = "";
    pendingShareFile = null;
    exportInProgress = false;
    noticeTimerKey = "";
    if (noticeTimer !== null) window.clearTimeout(noticeTimer);
    noticeTimer = null;
    button.closest(".notice")?.classList.add("is-leaving");
    window.setTimeout(() => button.closest(".notice")?.remove(), 240);
  } else if (action === "sign-in-to-sync") {
    currentUser = null;
    profile = null;
    offlineAccess = false;
    page = "home";
    settingsSection = "overview";
    authMode = "signin";
    writeNavigationHistory("replace");
    notice = "Sign in to verify your account and sync your saved workspace. Your offline copy will remain on this device.";
    noticeType = "info";
    render();
  }
});

function setFormPending(form: HTMLFormElement, pending: boolean, label = "Please wait…") {
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  if (!button) return;
  if (pending) {
    button.dataset.originalLabel = button.innerHTML;
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
    button.innerHTML = '<span class="spinner"></span> ' + escapeHtml(label);
    form.setAttribute("aria-busy", "true");
  } else {
    button.disabled = false;
    button.removeAttribute("aria-busy");
    if (button.dataset.originalLabel) button.innerHTML = button.dataset.originalLabel;
    form.removeAttribute("aria-busy");
  }
}

app.addEventListener("submit", async (event) => {
  const form = event.target as HTMLFormElement;
  event.preventDefault();

  if ((offlineAccess || !navigator.onLine) && form.id !== "offline-note-form") {
    setNotice("This action needs an internet connection. Your saved library and offline notes remain available.", "info");
    return;
  }

  if (form.id === "feedback-form") {
    if (!form.reportValidity()) return;
    if (!currentUser || offlineAccess || !navigator.onLine) {
      setNotice("Sign in and connect to the internet to send feedback.", "info");
      return;
    }
    const data = new FormData(form);
    const ratingValue = String(data.get("rating") || "");
    busy = true;
    setFormPending(form, true, "Sending feedback…");
    try {
      await submitLecturerFeedback({
        ownerUserId: currentUser.id,
        feedbackType: String(data.get("feedback_type") || "other") as "suggestion" | "problem" | "experience" | "billing" | "other",
        rating: ratingValue ? Number(ratingValue) : null,
        subject: String(data.get("subject") || ""),
        message: String(data.get("message") || ""),
        pageKey: page === "settings" ? "settings_support" : page,
      });
      notice = "Thank you for your feedback.";
      noticeType = "success";
      form.reset();
    } catch (error) {
      notice = friendlyError(error);
      noticeType = "error";
    } finally {
      busy = false;
      render();
    }
    return;
  }

  if (form.id === "offline-note-form") {
    const data = new FormData(form);
    try {
      await offlineDraftCleanup;
      await saveOfflineDraft({
        title: String(data.get("title") || ""),
        content: String(data.get("content") || ""),
        kind: "note",
      });
      offlineDraftPage = 0;
      offlineDrafts = getOfflineDrafts();
      form.reset();
      setNotice("Your note is saved on this device.", "success");
      render();
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Could not save this note. Check your device storage.", "error");
      render();
    }
    return;
  }

  if (form.id === "password-reset-form") {
    const data = new FormData(form);
    const password = String(data.get("password") || "");
    const confirmation = String(data.get("confirm_password") || "");
    if (password !== confirmation) {
      showAuthError(new Error("The passwords do not match."));
      return;
    }
    busy = true;
    setFormPending(form, true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      if (currentUser) {
        const { error: notificationError } = await supabase.functions.invoke("lecturenex-push", {
          body: { action: "event", event: "account_security", idempotencyKey: `password-reset-${Date.now()}`, message: "Your LECTURENEX password was updated. If you did not make this change, secure your account immediately." },
        });
        if (notificationError) console.warn("Password update notification could not be sent:", notificationError.message);
      }
      recoveryMode = false;
      page = "home";
      notice = "Your password has been updated. You can continue to your workspace.";
      noticeType = "success";
      await loadProfile();
    } catch (error) {
      showAuthError(error);
    } finally {
      busy = false;
      render();
    }
  }

  if (form.id === "auth-form") {
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const email = String(data.get("email") || "").trim();
    const password = String(data.get("password") || "");
    const isSignup = authMode === "signup";
    if (isSignup && !Boolean(data.get("accept"))) {
      const box = form.querySelector<HTMLElement>("#auth-form-error");
      if (box) box.textContent = "Please agree to the terms before creating your account.";
      return;
    }
    busy = true;
    setFormPending(form, true);
    let authRequestSucceeded = false;
    try {
      if (authMode === "signup") {
        const fullName = String(data.get("name") || "").trim();
        const redirectTo = window.location.origin + window.location.pathname;
        const { data: result, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName, preferred_name: fullName },
            emailRedirectTo: redirectTo,
          },
        });
        if (error) throw error;
        if (result.session) {
          currentUser = { id: result.user!.id, email };
          offlineAccess = false;
          rememberSignedInUser(currentUser);
          profile = await getProfileWithCache(currentUser.id);
        } else {
          authMode = "signin";
          notice = "Your account has been created. You can now sign in.";
          noticeType = "success";
        }
        authRequestSucceeded = true;
      } else {
        const { data: result, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        currentUser = { id: result.user.id, email: result.user.email };
        offlineAccess = false;
        rememberSignedInUser(currentUser);
        profile = await getProfileWithCache(currentUser.id);
        authRequestSucceeded = true;
      }
    } catch (error) {
      notice = friendlyError(error);
      noticeType = "error";
      const box = form.querySelector<HTMLElement>("#auth-form-error");
      if (box) box.textContent = notice;
    } finally {
      busy = false;
      if (authRequestSucceeded) {
        render();
        if (currentUser && profile?.onboarding_completed) void refreshWorkspace();
      } else {
        // Keep the live form in place after an error so the lecturer's
        // email/name are not wiped and the message remains beside the fields.
        setFormPending(form, false);
      }
    }
  }

  if (form.id === "onboarding-form") {
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    busy = true;
    setFormPending(form, true, "Setting up your workspace…");
    try {
      if (!currentUser) throw new Error("Please sign in again.");
      const fullName = String(data.get("full_name") || "").trim();
      const preferredName = String(data.get("preferred_name") || "").trim() || fullName.split(/\s+/)[0] || fullName;
      const title = String(data.get("greeting_title") || "").trim();
      const previousPreferences = profile?.preferences || {};
      const nextPreferences = {
        ...previousPreferences,
        theme: themeMode,
        accentColor,
        fontScale,
        uiLanguage,
      };
      profile = await saveProfile(currentUser.id, {
        full_name: fullName,
        preferred_name: preferredName,
        greeting_title: title || null,
        highest_qualification: String(data.get("highest_qualification") || "").trim() || null,
        academic_rank: String(data.get("academic_rank") || "").trim() || null,
        institution_name: String(data.get("institution_name") || "").trim() || null,
        faculty_name: String(data.get("faculty_name") || "").trim() || null,
        department_name: String(data.get("department_name") || "").trim() || null,
        primary_discipline: String(data.get("primary_discipline") || "").trim() || null,
        secondary_disciplines: String(data.get("secondary_disciplines") || "")
          .split(/[,\n]/).map((item) => item.trim()).filter(Boolean).slice(0, 12),
        teaching_levels: data.getAll("teaching_levels").map(String),
        primary_use_cases: data.getAll("primary_use_cases").map(String),
        country: String(data.get("country") || "").trim() || null,
        time_zone: String(data.get("time_zone") || "").trim() || Intl.DateTimeFormat().resolvedOptions().timeZone,
        preferred_language: String(data.get("preferred_language") || "en"),
        biography: String(data.get("biography") || "").trim() || null,
        onboarding_completed: true,
        preferences: nextPreferences,
      });
      localStorage.setItem(profileCacheKey(currentUser.id), JSON.stringify(profile));
      onboardingStep = 1;
      page = "home";
      await refreshWorkspace();
      setNotice("Your academic workspace is ready. Welcome to LECTURENEX.", "success");
    } catch (error) {
      showAuthError(error);
    } finally {
      busy = false;
      render();
    }
  }

  if (form.id === "course-form") {
    const data = new FormData(form);
    const creditValue = String(data.get("credit_units") || "").trim();
    const values = {
      title: String(data.get("title") || "").trim(),
      course_code: String(data.get("course_code") || "").trim() || null,
      academic_level: String(data.get("academic_level") || "").trim() || null,
      description: String(data.get("description") || "").trim() || null,
      academic_year: String(data.get("academic_year") || "").trim() || null,
      semester: String(data.get("semester") || "").trim() || null,
      credit_units: creditValue ? Number(creditValue) : null,
      course_outline: String(data.get("course_outline") || "").trim() || null,
    };
    busy = true;
    setFormPending(form, true);
    try {
      const wasEditingCourse = !!editingCourseId;
      if (editingCourseId) await updateCourse(editingCourseId, values);
      else await createCourse(values);
      modal = null;
      editingCourseId = null;
      courses = await listCourses();
      coursePage = 0;
      if (currentUser) void saveWorkspaceSnapshot(currentUser.id, "courses", courses).catch(() => undefined);
      notice = wasEditingCourse ? "Course details updated." : "Course added to your workspace.";
      noticeType = "success";
    } catch (error) {
      showAuthError(error);
    } finally {
      busy = false;
      render();
    }
  }

  if (form.id === "document-edit-form") {
    const data = new FormData(form);
    if (!selectedDocument) return;
    busy = true;
    setFormPending(form, true);
    try {
      selectedDocument = await updateDocument(selectedDocument.id, {
        title: String(data.get("title") || "").trim(),
        content_markdown: String(data.get("content_markdown") || "").trim(),
      });
      await loadLibrary();
      await refreshAccountUsage(true);
      if (currentUser) {
        const cachedDocuments = await listDocuments(100);
        void saveWorkspaceSnapshot(currentUser.id, "documents", cachedDocuments).catch(() => undefined);
      }
      editingDocument = false;
      notice = "Your changes have been saved to your library.";
      noticeType = "success";
    } catch (error) {
      notice = friendlyError(error);
      noticeType = "error";
    } finally {
      busy = false;
      render();
    }
  }

  if (form.id === "profile-form") {
    const data = new FormData(form);
    busy = true;
    setFormPending(form, true, "Saving your profile…");
    try {
      if (!currentUser) throw new Error("Please sign in again.");
      profile = await saveProfile(currentUser.id, {
        full_name: String(data.get("full_name") || "").trim(),
        preferred_name: String(data.get("preferred_name") || "").trim() || null,
        greeting_title: String(data.get("greeting_title") || "").trim() || null,
        highest_qualification: String(data.get("highest_qualification") || "").trim() || null,
        institution_name: String(data.get("institution_name") || "").trim() || null,
        faculty_name: String(data.get("faculty_name") || "").trim() || null,
        department_name: String(data.get("department_name") || "").trim() || null,
        primary_discipline: String(data.get("primary_discipline") || "").trim() || null,
        academic_rank: String(data.get("academic_rank") || "").trim() || null,
        secondary_disciplines: String(data.get("secondary_disciplines") || "")
          .split(/[,\n]/).map((item) => item.trim()).filter(Boolean).slice(0, 12),
        teaching_levels: data.getAll("teaching_levels").map(String),
        primary_use_cases: data.getAll("primary_use_cases").map(String),
        country: String(data.get("country") || "").trim() || null,
        preferred_language: String(data.get("preferred_language") || "en"),
        time_zone: String(data.get("time_zone") || "").trim() || null,
        biography: String(data.get("biography") || "").trim() || null,
      });
      localStorage.setItem(profileCacheKey(currentUser.id), JSON.stringify(profile));
      await saveWorkspaceSnapshot(currentUser.id, "profile", profile);
      notice = "Your academic profile has been updated.";
      noticeType = "success";
    } catch (error) {
      notice = friendlyError(error);
      noticeType = "error";
    } finally {
      busy = false;
      render();
    }
  }

  if (form.id === "generate-form") {
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const selectedToolKey = String(data.get("toolKey") || "");
    if (selectedToolKey === "assessment_marking_studio") {
      data.set("extraContext", [
        "ASSESSMENT BRIEF / QUESTION:",
        String(data.get("studioAssessmentBrief") || "").trim(),
        "",
        "LECTURER-APPROVED MARKING RUBRIC:",
        String(data.get("studioMarkingRubric") || "").trim(),
        "",
        "STUDENT SUBMISSION (IDENTIFIERS REMOVED BY LECTURER):",
        String(data.get("studioStudentSubmission") || "").trim(),
      ].join("\n"));
    } else if (selectedToolKey === "course_alignment_checker") {
      data.set("extraContext", [
        "COURSE SPECIFICATION:",
        String(data.get("studioCourseSpecification") || "").trim(),
        "",
        "APPROVED COURSE LEARNING OUTCOMES:",
        String(data.get("studioCourseOutcomes") || "").trim(),
        "",
        "WEEKLY TOPICS AND TEACHING ACTIVITIES:",
        String(data.get("studioCourseTeaching") || "").trim(),
        "",
        "ASSESSMENT METHODS AND WEIGHTING:",
        String(data.get("studioCourseAssessment") || "").trim(),
      ].join("\n"));
    }
    const selectedGenerationLanguage = String(data.get("preferredLanguage") || "en");
    if (!hasPaidLanguageAccess() && selectedGenerationLanguage !== "en") {
      const upgrade = document.querySelector<HTMLElement>("#generation-language-upgrade");
      if (upgrade) { upgrade.hidden = false; upgrade.scrollIntoView({ behavior: "smooth", block: "center" }); }
      document.querySelector<HTMLSelectElement>("#preferredLanguage")?.focus({ preventScroll: true });
      return;
    }
    const questionTypes = data.getAll("questionTypes").map(String);
    busy = true;
    generatedDocument = null;
    notice = "";
    setFormPending(form, true, "Starting secure background generation…");
    let recoveryDraft: OfflineDraft | null = null;
    try {
      if (!["assessment_marking_studio", "course_alignment_checker"].includes(String(data.get("toolKey") || ""))) {
        recoveryDraft = await saveTaskRecoveryDraft(form);
        offlineDrafts = getOfflineDrafts();
      }
    } catch (backupError) {
      console.warn("The local recovery copy could not be saved; generation will still continue:", backupError);
    }
    try {
      const result = await generateAcademicWorkInBackground({
        taskType: String(data.get("taskType")) as GenerateInputTask,
        preferredLanguage: String(data.get("preferredLanguage") || profile?.preferred_language || "en"),
        courseId: String(data.get("courseId") || "") || undefined,
        topic: String(data.get("topic") || "").trim(),
        academicLevel: String(data.get("academicLevel") || ""),
        depth: String(data.get("depth") || "standard") as "concise" | "standard" | "detailed",
        targetAudience: String(data.get("targetAudience") || ""),
        documentEdition: String(data.get("documentEdition") || "student") as "student" | "lecturer",
        extraContext: String(data.get("extraContext") || ""),
        toolKey: String(data.get("toolKey") || "") as "assessment_marking_studio" | "course_alignment_checker" | undefined,
        questionCount: Number(data.get("questionCount") || 5),
        totalMarks: Number(data.get("totalMarks") || 100),
        learningOutcomes: String(data.get("learningOutcomes") || "").split("\n").map((item) => item.trim()).filter(Boolean).slice(0, 8),
        bloomFocus: String(data.get("bloomFocus") || "balanced") as "balanced" | "remember_understand" | "apply_analyse" | "evaluate_create" | "higher_order",
        questionTypes,
        difficulty: String(data.get("difficulty") || "intermediate") as "introductory" | "intermediate" | "advanced" | "mixed",
        durationMinutes: Number(data.get("durationMinutes") || 60),
        sourceText: String(data.get("sourceText") || ""),
        sourceDocumentIds: data.getAll("sourceDocumentIds").map(String),
        slideCount: Number(data.get("slideCount") || 8),
        presentationStyle: String(data.get("presentationStyle") || "classic") as "classic" | "minimal" | "vibrant",
      });
      if (recoveryDraft) {
        await deleteOfflineDraft(recoveryDraft.id).catch(() => undefined);
        offlineDrafts = getOfflineDrafts();
      }
      await refreshAccountUsage(true);
      generatedDocument = {
        id: result.document!.id,
        title: result.document!.title,
        content: result.document!.contentMarkdown,
      };
      const cacheOwnerId = currentUser?.id;
      if (cacheOwnerId) {
        void listDocuments(100).then((cachedDocuments) => {
          if (currentUser?.id === cacheOwnerId) {
            return saveWorkspaceSnapshot(cacheOwnerId, "documents", cachedDocuments);
          }
          return undefined;
        }).catch(() => undefined);
      }
      const completedTask = String(data.get("taskType") || "");
      const completedToolKey = String(data.get("toolKey") || "");
      let workflowPersistenceWarning = "";
      generatedTask = completedTask;
      // Specialist studios finish with a short in-app toast; their reports remain in My Library.
      generatedResultVisible = page === "create" && !completedToolKey;
      if (currentUser) {
        localStorage.setItem(`lecturenex:notification-invite-eligible:${currentUser.id}`, "1");
        localStorage.setItem(`lecturenex:install-invite-eligible:${currentUser.id}`, "1");
      }
      if (completedTask === "research_summary" && !activeWorkflowId) workflowLocalOnly = false;
      if (completedTask === "research_summary" && !activeWorkflowId && currentUser) {
        const { data: workflow, error: workflowError } = await supabase.from("academic_workflows").insert({
          owner_user_id: currentUser.id,
          workflow_type: "research_to_teaching",
          title: result.document!.title.slice(0, 180),
          source_document_id: result.document!.id,
          current_stage: "research_analysis",
          status: "active",
          workflow_metadata: { source: "LECTURENEX academic workflow" },
        }).select("id").single();
        if (!workflowError && workflow?.id) {
          activeWorkflowId = workflow.id;
          workflowPreviousDocumentId = result.document!.id;
          const { error: researchStepError } = await supabase.from("academic_workflow_steps").insert({
            workflow_id: workflow.id,
            owner_user_id: currentUser.id,
            step_key: "research_analysis",
            step_order: 1,
            status: "ready",
            output_document_id: result.document!.id,
          });
          if (researchStepError) {
            workflowLocalOnly = true;
            workflowPersistenceWarning = "Your research brief is saved. Workflow sync needs attention, but you can continue to the lesson plan.";
            console.warn("Research workflow step could not be saved:", researchStepError);
          }
        } else {
          workflowLocalOnly = true;
          workflowPersistenceWarning = "Your research brief is saved. Workflow sync is unavailable, but you can still continue to the lesson plan in this session.";
          console.warn("Research workflow could not be saved:", workflowError);
        }
      } else if (activeWorkflowId && currentUser && ["lesson_plan","lecture_notes","exam_questions","marking_guide"].includes(completedTask)) {
        const order = ({ lesson_plan: 2, lecture_notes: 3, exam_questions: 4, marking_guide: 5 } as Record<string,number>)[completedTask];
        const { error: stepError } = await supabase.from("academic_workflow_steps").insert({
          workflow_id: activeWorkflowId,
          owner_user_id: currentUser.id,
          step_key: completedTask,
          step_order: order,
          status: "ready",
          input_document_id: workflowPreviousDocumentId,
          output_document_id: result.document!.id,
        });
        if (!stepError) {
          await supabase.from("academic_workflows").update({
            current_stage: completedTask === "marking_guide" ? "completed" : completedTask,
            status: completedTask === "marking_guide" ? "completed" : "active",
          }).eq("id", activeWorkflowId);
          workflowPreviousDocumentId = result.document!.id;
        } else {
          workflowLocalOnly = true;
          workflowPersistenceWarning = "Your document is saved, but workflow progress could not sync. You can continue in this session.";
          console.warn("Academic workflow step could not be saved:", stepError);
        }
      }
      if (completedTask === "marking_guide") {
        activeWorkflowId = null;
        workflowLocalOnly = false;
        workflowPreviousDocumentId = null;
      }
      workflowSourceText = "";
      documents = await listDocuments(100);
      if (currentUser) void saveWorkspaceSnapshot(currentUser.id, "documents", documents).catch(() => undefined);
      workflowPromptOpen = false; // The persistent document-ready card now owns the next-step action.
      if (currentUser) {
        activeWorkflows = await listAcademicWorkflows(currentUser.id).catch(() => activeWorkflows);
        cacheWorkflows(currentUser.id, activeWorkflows);
      }
      const specialistToast = completedToolKey === "assessment_marking_studio"
        ? translateUiText("Assessment marking report completed and saved to My Library.", uiLanguage)
        : completedToolKey === "course_alignment_checker"
          ? translateUiText("Course alignment audit completed and saved to My Library.", uiLanguage)
          : "";
      notice = workflowPersistenceWarning || specialistToast || `Your document is ready. ${result.usage?.dailyRemaining ?? " "} AI requests remain in your daily allowance.`;
      noticeType = workflowPersistenceWarning ? "info" : "success";
    } catch (error) {
      notice = friendlyError(error);
      if (recoveryDraft) notice += " Your task settings are safely saved in Offline Drafts and can be resumed later.";
      noticeType = "error";
    } finally {
      busy = false;
      if (generatedDocument) {
        render();
        window.requestAnimationFrame(() => document.querySelector<HTMLButtonElement>('#generated-result [data-action="open-generated"]')?.focus({ preventScroll: true }));
      } else {
        // Keep the lecturer's topic and options in the form after a network or AI error.
        setFormPending(form, false);
        render();
        const replacement = document.querySelector<HTMLFormElement>("#generate-form");
        if (replacement) {
          for (const [key, value] of data.entries()) {
            const fields = Array.from(replacement.elements).filter((element) =>
              element instanceof HTMLInputElement || element instanceof HTMLSelectElement || element instanceof HTMLTextAreaElement
            ) as Array<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>;
            fields.filter((field) => field.name === key).forEach((field) => {
              if (field instanceof HTMLInputElement && field.type === "checkbox") {
                field.checked = data.getAll(key).map(String).includes(field.value);
              } else {
                field.value = String(value);
              }
            });
          }
        }
      }
    }
  }
});

// Handle change events at document level so hidden file inputs outside the app root still import reliably.
document.addEventListener("change", async (event) => {
  const target = event.target as HTMLInputElement | HTMLSelectElement;
  if (target.id === "offline-draft-import-file" && target instanceof HTMLInputElement) {
    const file = target.files?.[0];
    if (!file) return;
    try {
      if (file.size > 2 * 1024 * 1024) throw new Error("This backup is larger than the 2 MB import limit.");
      const backup: unknown = JSON.parse(await file.text());
      const imported = await importOfflineDraftBackup(backup);
      offlineDrafts = getOfflineDrafts();
      offlineDraftPage = 0;
      setNotice(`${imported} offline drafts imported and merged with this device's saved work.`, "success");
    } catch (error) {
      setNotice(friendlyError(error), "error");
    } finally {
      target.value = "";
    }
    return;
  }
  if (["auth-ui-language", "onboarding-ui-language", "settings-ui-language", "topbar-ui-language"].includes(target.id)) {
    const selected = target.value as UiLanguage;
    if (!UI_LANGUAGES.some((item) => item.value === selected) || !isUiLanguageAvailable(selected)) {
      setNotice("Select one of the supported application-interface languages.", "info");
      return;
    }
    uiLanguage = selected;
    localStorage.setItem("lecturnex-ui-language", uiLanguage);
    applyUiLanguage();
    // Re-render the full shell immediately so every translated label and the
    // compact language selector reflect the newly selected language at once.
    render();
    if (currentUser && profile && navigator.onLine && !offlineAccess) {
      try {
        const preferences = { ...(profile.preferences || {}), uiLanguage };
        profile = await saveProfile(currentUser.id, { preferences });
        localStorage.setItem(profileCacheKey(currentUser.id), JSON.stringify(profile));
      } catch {
        setNotice("The language is saved on this device but could not be synced to your account.", "info");
      }
    }
    return;
  }
  if (target.id === "preferredLanguage") {
    const upgrade = document.querySelector<HTMLElement>("#generation-language-upgrade");
    if (upgrade) upgrade.hidden = hasPaidLanguageAccess() || target.value === "en";
    return;
  }
  if (target.id === "taskType" || target.id === "courseId") {
    const taskType = document.querySelector<HTMLSelectElement>("#taskType")?.value || "lecture_notes";
    const courseId = document.querySelector<HTMLSelectElement>("#courseId")?.value || "";
    const hint = document.querySelector("#task-hint");
    const chosen = taskOptions.find((item) => item.value === taskType);
    if (hint && chosen) hint.textContent = chosen.description;
    const exam = document.querySelector<HTMLElement>("#exam-fields");
    const lesson = document.querySelector<HTMLElement>("#lesson-fields");
    const research = document.querySelector<HTMLElement>("#research-fields");
    const presentation = document.querySelector<HTMLElement>("#presentation-fields");
    if (exam) exam.hidden = taskType !== "exam_questions";
    if (lesson) lesson.hidden = taskType !== "lesson_plan";
    if (research) research.hidden = taskType !== "research_summary";
    if (presentation) presentation.hidden = taskType !== "presentation_deck";
    const generationLanguageHelp = document.querySelector<HTMLElement>("#generation-language-help");
    if (generationLanguageHelp) generationLanguageHelp.textContent = "English is included with every plan. Other AI generation languages are available with Premium.";
    const generationUpgrade = document.querySelector<HTMLElement>("#generation-language-upgrade");
    const generationLanguage = document.querySelector<HTMLSelectElement>("#preferredLanguage");
    if (generationUpgrade && generationLanguage) generationUpgrade.hidden = hasPaidLanguageAccess() || generationLanguage.value === "en";
    const sourceSlot = document.querySelector<HTMLElement>("#source-document-panel-slot");
    if (sourceSlot) sourceSlot.innerHTML = sourceDocumentPicker(courseId, taskType);
    return;
  }
  if (target.name === "sourceDocumentIds" && target instanceof HTMLInputElement && target.checked) {
    const selected = document.querySelectorAll<HTMLInputElement>('input[name="sourceDocumentIds"]:checked');
    const count = document.querySelector<HTMLElement>(".source-selection-count");
    if (selected.length > 5) {
      target.checked = false;
      if (count) count.textContent = "You can select up to five documents for one request.";
    } else if (count) {
      count.textContent = `${selected.length} selected. Only these documents will be used.`;
    }
  }
});

app.addEventListener("input", (event) => {
  const target = event.target as HTMLInputElement;
  if (target.matches("[data-country-filter-for]")) {
    const selectId = target.dataset.countryFilterFor;
    const countrySelectElement = selectId ? document.getElementById(selectId) as HTMLSelectElement | null : null;
    const query = target.value.trim().toLocaleLowerCase();
    if (countrySelectElement) {
      const options = Array.from(countrySelectElement.options);
      const matching = options.filter((option, index) => index > 0 &&
        (!query || (option.dataset.countrySearch || option.textContent || "").toLocaleLowerCase().includes(query)));
      options.forEach((option, index) => { option.hidden = index > 0 && !!query && !matching.includes(option); });
      if (countrySelectElement.selectedOptions[0]?.hidden) countrySelectElement.value = "";
      if (query) {
        const exactMatch = matching.find((option) =>
          option.value.toLocaleLowerCase() === query ||
          (option.textContent || "").replace(/^\S+\s+/, "").trim().toLocaleLowerCase() === query);
        if (exactMatch) countrySelectElement.value = exactMatch.value;
      }
      const results = document.getElementById(`${selectId}-results`);
      if (results) {
        const shown = matching.slice(0, 6);
        results.innerHTML = query
          ? shown.length
            ? shown.map((option) => `<button type="button" role="option" class="country-result-option" data-country-choice="${escapeHtml(option.value)}" data-country-select="${selectId}">${escapeHtml(option.textContent || option.value)}</button>`).join("")
            : `<p class="country-result-empty">${translateUiText("No countries found. Check the spelling and try again.", uiLanguage)}</p>`
          : "";
      }
    }
    return;
  }
  if (target.id !== "library-search") return;
  librarySearchQuery = target.value;
  libraryPage = 0;
  if (librarySearchTimer !== null) window.clearTimeout(librarySearchTimer);
  librarySearchTimer = window.setTimeout(() => {
    librarySearchTimer = null;
    void loadLibrary();
  }, 300);
});

// Authentication is enforced by Supabase. Profile loading is deliberately
// deferred outside the auth callback to avoid blocking Supabase's lock.

let initialAuthStateResolved = false;
const initialAuthFallbackTimer = window.setTimeout(() => {
  if (initialAuthStateResolved) return;
  initialAuthStateResolved = true;
  // Do not leave a lecturer staring at a boot screen if auth/network never answers.
  if (!restoreOfflineAccount()) {
    appBootstrapping = false;
    render();
  }
}, 8_000);

async function isSupabaseReachable(): Promise<boolean> {
  if (!navigator.onLine) return false;
  try {
    // navigator.onLine can remain true when Wi-Fi is connected but the internet is unavailable.
    // A no-cors HEAD request only tests reachability; it never sends account credentials.
    await fetch(SUPABASE_URL, {
      method: "HEAD",
      mode: "no-cors",
      cache: "no-store",
      signal: AbortSignal.timeout(2500),
    });
    return true;
  } catch {
    return false;
  }
}

async function completeInitialBootstrap(sessionUser: { id: string; email?: string } | null): Promise<void> {
  if (sessionUser) {
    currentUser = sessionUser;
    offlineAccess = !navigator.onLine;
    rememberSignedInUser(currentUser);
    restoreLocalWorkspace(sessionUser.id);
    if (!navigator.onLine) {
      notice = "You are offline. Your last-synced workspace is available on this device.";
      noticeType = "info";
    }
    appBootstrapping = false;
    render();
    // Read the larger IndexedDB snapshots after the shell is already interactive.
    void restoreCachedWorkspace(sessionUser.id).then(() => render()).catch(() => undefined);
    if (navigator.onLine) void loadProfile();
    return;
  }

  const remembered = readRememberedUser();
  if (remembered) {
    // Prefer an immediate local workspace over waiting for a network refresh.
    if (restoreOfflineAccount()) {
      if (await isSupabaseReachable()) {
        void supabase.auth.refreshSession().then(({ data, error }) => {
          const refreshed = data.session?.user;
          if (error || !refreshed || refreshed.id !== remembered.id) return;
          currentUser = { id: refreshed.id, email: refreshed.email };
          offlineAccess = false;
          rememberSignedInUser(currentUser);
          void loadProfile();
        }).catch(() => {
          // Keep the already-rendered local workspace available if refresh fails.
          if (restoreOfflineAccount()) {
            notice = "You are offline. Your last-synced workspace is available on this device.";
            noticeType = "info";
          }
        });
      }
      return;
    }
    // No local copy: show sign-in immediately, then try to recover the session quietly.
    appBootstrapping = false;
    render();
    if (await isSupabaseReachable()) {
      void supabase.auth.refreshSession().then(({ data, error }) => {
        const refreshed = data.session?.user;
        if (error || !refreshed || refreshed.id !== remembered.id) return;
        currentUser = { id: refreshed.id, email: refreshed.email };
        offlineAccess = false;
        rememberSignedInUser(currentUser);
        render();
        void loadProfile();
      }).catch(() => undefined);
    }
    return;
  }

  appBootstrapping = false;
  render();
}

supabase.auth.onAuthStateChange((event, session) => {
  // A failed refresh while genuinely offline can emit SIGNED_OUT even though
  // the lecturer did not choose to sign out. Preserve the account-scoped
  // read-only workspace; explicit sign-out clears the remembered marker first.
  if (event === "SIGNED_OUT" && !navigator.onLine && restoreOfflineAccount()) return;

  const previousUserId = currentUser?.id ?? null;
  const rememberedUserId = readRememberedUser()?.id ?? null;
  const previousIdentityId = previousUserId ?? rememberedUserId;
  const nextUser = session?.user ? { id: session.user.id, email: session.user.email } : null;
  const identityChanged = previousUserId !== (nextUser?.id ?? null);

  if (event === "PASSWORD_RECOVERY") recoveryMode = true;
  if (event === "SIGNED_OUT") recoveryMode = false;

  currentUser = nextUser;
  if (previousIdentityId && previousIdentityId !== nextUser?.id) {
    // Offline drafts are private to the account that created them. Block the
    // new account's editor until IndexedDB cleanup completes, so a new note
    // cannot race with deletion of the previous account's drafts.
    offlineDrafts = [];
    offlineDraftsClearing = true;
    offlineDraftCleanup = clearOfflineDrafts()
      .catch(() => undefined)
      .finally(() => {
        offlineDraftsClearing = false;
        if (page === "offline") {
          offlineDrafts = getOfflineDrafts();
          render();
        }
      });
  }
  if (identityChanged) {
    // Notifications are account-private. Never carry a previous identity's
    // rows, selected detail, unread count, or preferences into a new session.
    notificationRows = [];
    selectedNotificationId = null;
    unreadNotifications = 0;
    notificationsLoading = false;
    notificationsError = "";
    notificationPreferencesLoadedFor = null;
    notificationPreferences = { ...DEFAULT_NOTIFICATION_PREFERENCES };
  }
  if (currentUser) {
    void initialiseNotificationForegroundListener();
    void refreshNotificationBadge();
    if (identityChanged || event === "INITIAL_SESSION") {
      const nextUserId = currentUser.id;
      if (previousIdentityId && previousIdentityId !== nextUserId) {
        // A browser push token must not remain attached to the account that just signed out.
        // Release it first, then let the next account register this device if its own preference allows.
        void releaseCurrentPushRegistration(previousIdentityId).finally(() => {
          if (currentUser?.id === nextUserId) void loadNotificationPreferencesForUser(nextUserId);
        });
      } else {
        void loadNotificationPreferencesForUser(nextUserId);
      }
    }
  } else {
    unreadNotifications = 0;
    notificationRows = [];
    selectedNotificationId = null;
    notificationPreferencesLoadedFor = null;
    if (previousIdentityId) void releaseCurrentPushRegistration(previousIdentityId);
  }
  if (identityChanged) {
    exportTarget = null;
    pendingShareFile = null;
    exportInProgress = false;
    // Never carry a previous account's credit balance into another account.
    accountUsage = { ...DEFAULT_ACCOUNT_USAGE, remaining: 0, available: false };
    lastAccountUsageRefreshAt = 0;
    profile = null;
    courses = [];
    documents = [];
    activeWorkflows = [];
    offlineAccess = Boolean(currentUser && !navigator.onLine);
    render();
    if (currentUser && page === "notifications") void loadNotificationPage();
  }

  if (event === "INITIAL_SESSION") {
    if (initialAuthStateResolved) return;
    initialAuthStateResolved = true;
    window.clearTimeout(initialAuthFallbackTimer);
    void completeInitialBootstrap(currentUser);
    return;
  }

  if (currentUser) {
    offlineAccess = !navigator.onLine;
    rememberSignedInUser(currentUser);
    if (!busy) queueMicrotask(() => void loadProfile());
    return;
  }

  profile = null;
  if (previousUserId || event === "SIGNED_OUT") {
    page = "home";
    authMode = "signin";
    appBootstrapping = false;
    render();
  }
});

// Fallback for SDK versions/configurations that resolve getSession before emitting INITIAL_SESSION.
void supabase.auth.getSession().then(({ data }) => {
  if (initialAuthStateResolved) return;
  initialAuthStateResolved = true;
  window.clearTimeout(initialAuthFallbackTimer);
  const user = data.session?.user;
  void completeInitialBootstrap(user ? { id: user.id, email: user.email } : null);
}).catch(() => {
  if (initialAuthStateResolved) return;
  initialAuthStateResolved = true;
  if (!restoreOfflineAccount()) {
    appBootstrapping = false;
    render();
  }
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event as BeforeInstallPromptEvent;
  // Do not replace the signed-out form when Chrome announces PWA installability.
  // Refresh only an authenticated workspace so its Install control can appear.
  if (currentUser && profile?.onboarding_completed) render();
});

function syncConnectionIndicator(): void {
  const online = connectionState === "online";
  document.querySelectorAll<HTMLElement>("[data-connection-indicator]").forEach((indicator) => {
    indicator.classList.toggle("is-online", online);
    indicator.classList.toggle("is-offline", !online);
    indicator.setAttribute("aria-label", online ? "Online" : "Offline");
    indicator.setAttribute("title", online ? "Online" : "Offline");
  });
}

window.addEventListener("offline", () => {
  if (connectionState === "offline") return;
  connectionState = "offline";
  syncConnectionIndicator();
  reconnectInProgress = false;
  if (!currentUser) return;
  offlineAccess = true;
  setNotice("You are offline. Your last-synced library, courses and on-device notes remain available. AI and cloud changes need a connection.", "info", true);
});
window.addEventListener("online", () => {
  if (connectionState === "online" && Date.now() - lastReconnectAttemptAt < 5000) return;
  connectionState = "online";
  syncConnectionIndicator();
  if (!currentUser || reconnectInProgress) return;
  lastReconnectAttemptAt = Date.now();
  reconnectInProgress = true;
  if (offlineAccess) {
    void supabase.auth.refreshSession().then(async ({ data, error }) => {
      if (!error && data.session && data.session.user.id === currentUser?.id) {
        currentUser = { id: data.session.user.id, email: data.session.user.email };
        offlineAccess = false;
        rememberSignedInUser(currentUser);
        await refreshAccountUsage(true);
        setNotice("Connection restored. Your workspace is syncing.", "success", true);
        await refreshWorkspace();
      } else {
        setNotice("Connection restored. Sign in again to sync cloud changes. Your last-synced library remains available on this device.", "info", true);
      }
    }).catch(() => {
      setNotice("Connection restored, but the account could not be verified. Your offline copy remains available.", "info", true);
    }).finally(() => { reconnectInProgress = false; });
    return;
  }
  setNotice("Connection restored. Refreshing your academic workspace…", "success", true);
  void Promise.all([refreshAccountUsage(true), refreshWorkspace()]).finally(() => { reconnectInProgress = false; });
});
let lastForegroundUsageRefreshAt = 0;
function refreshUsageOnForeground(): void {
  if (!currentUser || offlineAccess || !navigator.onLine || document.visibilityState === "hidden") return;
  const now = Date.now();
  if (now - lastForegroundUsageRefreshAt < 2500) return;
  lastForegroundUsageRefreshAt = now;
  void refreshAccountUsage();
}
document.addEventListener("visibilitychange", refreshUsageOnForeground);
window.addEventListener("focus", refreshUsageOnForeground);

window.addEventListener("appinstalled", () => {
  installPrompt = null;
  if (currentUser) {
    localStorage.setItem(`lecturenex:installed:${currentUser.id}`, "1");
    localStorage.setItem(`lecturenex:install-invite-dismissed:${currentUser.id}`, "1");
    setNotice("LECTURENEX has been installed on this device.", "success");
  }
});

window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
  if (themeMode === "system") applyTheme();
});
window.addEventListener("resize", () => window.requestAnimationFrame(syncLanguageControlSize));

document.addEventListener("focusin", () => window.setTimeout(updateMobileKeyboardState, 80));
document.addEventListener("focusout", () => window.setTimeout(updateMobileKeyboardState, 120));
window.visualViewport?.addEventListener("resize", updateMobileKeyboardState);
window.addEventListener("orientationchange", () => window.setTimeout(updateMobileKeyboardState, 180));

applyTheme();
render();
void hydrateOfflineDrafts().then((drafts) => {
  offlineDrafts = drafts;
  if (page === "offline") render();
}).catch(() => undefined);



type GenerateInputTask =
  | "lecture_notes"
  | "lesson_plan"
  | "exam_questions"
  | "marking_guide"
  | "course_outline"
  | "research_summary"
  | "presentation_deck";
