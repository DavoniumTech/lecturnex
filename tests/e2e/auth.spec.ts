

import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { UI_LANGUAGES, getMissingUiTranslations } from "../../src/lib/i18n";
import { getLegacyHostRedirect } from "../../src/lib/canonicalHost";
import { markdownToHtml } from "../../src/lib/format";
import { buildHandoutHtml, createPowerPointBlob } from "../../src/lib/export";

test("LECTURENEX handout export is professionally styled and always carries its discreet identity", () => {
  const branded = buildHandoutHtml({ title: "Foundations of Learning", documentType: "lecture_notes", institutionName: "Test University", content: "# Learning outcomes\n\n- Explain the concept\n- Apply the framework" });
  const clean = buildHandoutHtml({ title: "Foundations of Learning", content: "A clean handout.", includeBranding: false });
  expect(branded).toContain("LECTURENEX · ACADEMIC WORKSPACE");
  expect(branded).toContain("@page{size:A4");
  expect(branded).toContain("Learning outcomes");
  expect(clean).toContain("LECTURENEX · ACADEMIC WORKSPACE");
  const hostile = buildHandoutHtml({ title: "Safe title", documentType: "<img src=x onerror=alert(1)>", content: "Safe content", includeBranding: false });
  expect(hostile).not.toContain("<img src=x");
  expect(hostile).toContain("&lt;img");
});


test("student and lecturer editions separate private teaching notes and keep lecturer identity opt-in", () => {
  const content = "# Cell Biology\n\nStudent learning material.\n\n## Lecturer notes\nPrivate facilitation guidance.\n\n## Marking guide\nAward marks for accurate explanations.";
  const student = buildHandoutHtml({
    title: "Cell Biology",
    content,
    audience: "student",
    lecturerName: "Test Lecturer",
    institutionName: "Test University",
    includeLecturerIdentity: false,
  });
  const lecturer = buildHandoutHtml({
    title: "Cell Biology",
    content,
    audience: "lecturer",
    lecturerName: "Test Lecturer",
    institutionName: "Test University",
    includeLecturerIdentity: true,
  });
  expect(student).toContain("STUDENT EDITION");
  expect(student).not.toContain("Private facilitation guidance");
  expect(student).not.toContain("Award marks for accurate explanations");
  expect(student).not.toContain("Test Lecturer");
  expect(student).not.toContain("Test University");
  expect(lecturer).toContain("LECTURER EDITION");
  expect(lecturer).toContain("Private facilitation guidance");
  expect(lecturer).toContain("Test Lecturer");
  expect(lecturer).toContain("Test University");
});

test("PDF handouts are generated locally and prepared for native phone sharing", () => {
  const exporter = readFileSync("src/lib/export.ts", "utf8");
  const application = readFileSync("src/main.ts", "utf8");
  const headers = readFileSync("public/_headers", "utf8");

  expect(exporter).toContain('await import("html2pdf.js")');
  expect(exporter).toContain("position:relative;width:186mm");
  expect(exporter).toContain('mode: ["css", "legacy"]');
  expect(exporter).toContain("display:table-header-group");
  expect(exporter).toContain(".markdown-table-wrap");
  expect(exporter).toContain("visibleInkPixels < 30");
  expect(exporter).toContain('header !== "%PDF-"');
  expect(exporter).toContain('new File([blob], filename, { type: "application/pdf" })');
  expect(application).toContain('data-action="export-pdf"');
  expect(application).not.toContain('data-action="export-html"');
  expect(application).not.toContain('action === "export-html"');
  expect(application).toContain("navigator.canShare({ files: [file] })");
  expect(application).toContain("navigator.share(shareData)");
  expect(application).not.toContain("notice-drag-handle");
  expect(application).not.toContain("noticeDragState");
  expect(application).toContain("const duration = 30_000;");
  expect(application).toContain('aria-atomic="true"');
  expect(application).toContain("Android phones and tablets");
  expect(application).toContain("iPhone and iPad");
  expect(application).toContain("Windows PCs");
  expect(application).toContain("Mac computers");
  expect(headers).toContain("web-share=(self)");
});

test("automatic premium showcase remains removed from the workspace", () => {
  const application = readFileSync("src/main.ts", "utf8");
  expect(application).not.toContain("function premiumShowcaseView()");
  expect(application).not.toContain("premium-showcase-modal");
});

test("first-visit guidance and invitations are respectful, replayable and do not restore file uploads", () => {
  const application = readFileSync("src/main.ts", "utf8");
  const styles = readFileSync("src/styles.css", "utf8");
  const plans = readFileSync("src/lib/usage.ts", "utf8");
  const releaseWorkflow = readFileSync(".github/workflows/release-notifications.yml", "utf8");
  expect(application).toContain("lecturenex:welcome-card-v2:");
  expect(application).toContain('data-action="replay-welcome"');
  expect(application).toContain("lecturenex:notification-invite-eligible:");
  expect(application).toContain("lecturenex:install-invite-eligible:");
  expect(application).toContain('data-action="dismiss-install-invite"');
  expect(application).not.toContain("uploadSourceFile");
  expect(application).not.toContain("listUploadedMaterials");
  expect(application).not.toContain("Extended Pro");
  expect(plans).toContain('filter((plan) => plan.plan_key === "free" || plan.plan_key === "pro")');
  expect(releaseWorkflow).toContain("github.event.workflow_run.event == 'push'");
  expect(releaseWorkflow).toContain("release.json");
  expect(styles).toContain(".first-visit-welcome");
  expect(application).toContain('class="welcome-greeting-row"');
  expect(application).toContain('class="button button-primary welcome-cta"');
  expect(styles).toContain(".welcome-greeting-row{display:flex;align-items:center;justify-content:space-between");
  expect(styles).toContain(".welcome-side-actions .welcome-cta{width:100%;min-width:0;min-height:48px}");
  expect(styles).toContain("@media(prefers-reduced-motion:reduce)");
  expect(application).toContain("}, 10000);");
  expect(application).toContain("}, 10000);");
  expect(application).toContain('class="first-visit-action"');
  expect(application).toContain("Create teaching materials");
  expect(application).toContain("Organise your courses");
  expect(application).toContain("Return to your work");
  expect(application).toContain("Work with confidence offline");
  expect(application).toContain("lecturenex:welcome-tour-v3:");
  expect(application).toContain("A QUICK TOUR");
  expect(application).toContain("OF 03");
  expect(styles).toContain("background:linear-gradient(135deg,#e5f6ff 0%,#e9e9ff 100%)");
  expect(styles).toContain("grid-template-columns:repeat(2,minmax(0,1fr))");
  expect(styles).toContain("welcomeCountdown");
  expect(styles).toContain(".first-visit-welcome::after{animation:none}");
  expect(styles).toContain("tourCardEnter");
});

test("free-plan reminders are opt-out aware and idempotent at one and three inactive days", () => {
  const scheduler = readFileSync("supabase/functions/lecturenex-notification-scheduler/index.ts", "utf8");
  const push = readFileSync("supabase/functions/lecturenex-push/index.ts", "utf8");
  expect(scheduler).toContain("activePaidUsers");
  expect(scheduler).toContain("profile.updated_at || authUser.last_sign_in_at");
  expect(scheduler).toContain("inactiveDays >= 3");
  expect(scheduler).toContain("inactiveDays >= 1");
  expect(scheduler).toContain("free-plan-reminder:3d:");
  expect(scheduler).toContain("free-plan-reminder:1d:");
  expect(push).toContain('free_plan_reminder:');
  expect(push).toContain('preference: "engagement_enabled"');
});

test("homepage activity stays compact and guidance explains phone exports", () => {
  const application = readFileSync("src/main.ts", "utf8");
  const styles = readFileSync("src/styles.css", "utf8");
  expect(application).toContain("documents.slice(0, 1)");
  expect(application).toContain("View full library");
  expect(application).toContain("function guideView()");
  expect(application).toContain("reconnectInProgress");
  expect(styles).toContain("body > .notice.notice-floating");
  expect(styles).toContain(".notice.is-dragging");
});

test("PowerPoint export creates a valid OOXML ZIP presentation", async () => {
  const blob = await createPowerPointBlob({
    title: "Foundations of Learning",
    documentType: "lecture_notes",
    lecturerName: "Dr. Test Lecturer",
    institutionName: "Test University",
    content: "# Introduction\n\nLearning is a process of change.\n\n## Learning outcomes\n\n- Explain learning\n- Apply the model\n- Evaluate evidence",
    includeBranding: true,
  });
  expect(blob.size).toBeGreaterThan(5000);
  expect(blob.type).toBe("application/vnd.openxmlformats-officedocument.presentationml.presentation");
  const bytes = new Uint8Array(await blob.arrayBuffer());
  expect(String.fromCharCode(bytes[0], bytes[1])).toBe("PK");
});

test("academic document renderer creates real tables and escapes unsafe markup", () => {
  const html = markdownToHtml([
    "| No. | Question | Marks |",
    "| --- | --- | ---: |",
    "| 1 | Explain data processing. | 10 |",
    "| 2 | Compare batch and real-time processing. | 20 |",
    "",
    "<img src=x onerror=alert(1)>",
  ].join("\n"));

  expect(html).toContain('<table class="markdown-table">');
  expect(html).toContain(">No.</th>");
  expect(html).toContain("<td class=\"table-align-right\">20</td>");
  expect(html).toContain("&lt;img");
  expect(html).not.toContain("<img");
});

const SUPABASE_HOST = "https://nldydufapvnnajmsbubb.supabase.co";

async function expectFloatingLabel(page: import("@playwright/test").Page, fieldId: string): Promise<void> {
  const label = page.locator(`#${fieldId} + label`);
  await expect(label).toHaveCount(1);
  await expect.poll(() => label.evaluate((element) => getComputedStyle(element).top)).not.toBe("50%");
  await expect.poll(() => label.evaluate((element) => getComputedStyle(element).transform)).toBe("none");
}

test("the old misspelled app domain redirects to the official LECTURENEX host", () => {
  expect(getLegacyHostRedirect(
    "https://lecturnex.davoniumtech.com/courses?view=active#list",
    "https://lecturenex.davoniumtech.com/",
  )).toBe("https://lecturenex.davoniumtech.com/courses?view=active#list");

  expect(getLegacyHostRedirect(
    "https://lecturenex.davoniumtech.com/courses",
    "https://lecturenex.davoniumtech.com/",
  )).toBeNull();
  expect(getLegacyHostRedirect(
    "http://localhost:5173/",
    "https://lecturenex.davoniumtech.com/",
  )).toBeNull();
});

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("lecturnex-launch-seen", "1");
    if (!sessionStorage.getItem("lecturenex-force-cookie-banner")) {
      localStorage.setItem("lecturenex-cookie-consent-v1", JSON.stringify({
        necessary: true, analytics: false, savedAt: new Date().toISOString(),
      }));
    }
  });

  // Auth calls are deliberately intercepted: these tests must never create
  // a real lecturer account or send email.
  await page.route(`${SUPABASE_HOST}/auth/v1/**`, async (route) => {
    const url = new URL(route.request().url());
    if (url.pathname.endsWith("/auth/v1/signup")) {
      await route.fulfill({
        status: 400,
        contentType: "application/json",
        body: JSON.stringify({
          code: "test_signup_intercepted",
          message: "Browser test reached the sign-up request successfully.",
        }),
      });
      return;
    }
    if (url.pathname.endsWith("/auth/v1/token")) {
      await route.fulfill({
        status: 400,
        contentType: "application/json",
        body: JSON.stringify({
          code: "test_signin_intercepted",
          message: "Browser test reached the sign-in request successfully.",
        }),
      });
      return;
    }
    await route.continue();
  });

  await page.goto("/");
  await expect(page.locator("#auth-form")).toBeVisible();
});

test("Free application language selector exposes every supported interface language", async ({ page }) => {
  const selector = page.locator("#auth-ui-language");
  await expect(selector).toBeVisible();
  await expect(selector).toHaveValue("en");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
  await expect(page.locator(".auth-mode-switch").getByRole("button", { name: "Sign in" })).toBeVisible();
  for (const [code, label] of [["ha","Hausa"],["ar","Arabic"],["es","Spanish"],["fr","French"],["zh","Chinese"]] as const) {
    const option = selector.locator(`option[value="${code}"]`);
    await expect(option).toHaveText(label);
    await expect(option).toBeEnabled();
  }
  await selector.selectOption("ha");
  await expect(page.locator("html")).toHaveAttribute("lang", "ha");
  await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
  await expect(page.locator(".auth-mode-switch").getByRole("button", { name: "Shiga" })).toBeVisible();
  await selector.selectOption("ar");
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator(".auth-mode-switch").getByRole("button", { name: "تسجيل الدخول" })).toBeVisible();
  await selector.selectOption("es");
  await expect(page.locator(".auth-mode-switch").getByRole("button", { name: "Iniciar sesión" })).toBeVisible();
  await selector.selectOption("fr");
  await expect(page.locator(".auth-mode-switch").getByRole("button", { name: "Se connecter" })).toBeVisible();
  await selector.selectOption("zh");
  await expect(page.locator(".auth-mode-switch").getByRole("button", { name: "登录" })).toBeVisible();
  await selector.selectOption("en");
});

test("Free interface localisation is independent from English-only AI generation on the Free plan", () => {
  const application = readFileSync("src/main.ts", "utf8");
  const edge = readFileSync("supabase/functions/lecturnex-ai/index.ts", "utf8");
  expect(application).toContain("function isUiLanguageAvailable(language: string): boolean");
  expect(application).toContain("const freeAccount = !hasPaidLanguageAccess();");
  expect(application).toContain('const selectedGenerationLanguage = String(data.get("preferredLanguage") || "en");');
  expect(application).toContain('if (!hasPaidLanguageAccess() && selectedGenerationLanguage !== "en")');
  expect(edge).toContain('planKey === "free" && preferredLanguageCode !== "en"');
  expect(edge).not.toContain('planKey === "free" && task === "exam_questions" && preferredLanguageCode !== "en"');
});

test("AI Edge Function restricts browser origins without relying on CORS for authentication", () => {
  const edge = readFileSync("supabase/functions/lecturnex-ai/index.ts", "utf8");
  expect(edge).toContain('"https://lecturenex.davoniumtech.com"');
  expect(edge).toContain("function isAllowedOrigin(origin: string): boolean");
  expect(edge).toContain("origin_not_allowed");
  expect(edge).toContain("valid Supabase user JWT");
  expect(edge).not.toContain('"Access-Control-Allow-Origin": "*"');
});

test("core workspace screens have translations for every supported interface language", () => {
  const requiredStrings = [
  "Academic workspace",
  "Academic discipline",
  "Add a course",
  "Course workspace not found",
  "Back to My Courses",
  "Open course workspace",
  "ACADEMIC WORK ENGINE",
  "Optional",
  "Standard",
  "Detailed",
  "Concise",
  "Intermediate",
  "Introductory",
  "Advanced",
  "Mixed",
  "Recommended",
  "Balanced across levels",
  "Remember and understand",
  "Apply and analyse",
  "Evaluate and create",
  "Emphasise higher-order thinking",
  "Essay",
  "Short answer",
  "Multiple choice",
  "Your work is saved to your private library.",
  "Save task offline",
  "Turn into lesson plan",
  "YOUR ACADEMIC WORK",
  "Everything you've saved",
  "MAKE LECTURENEX YOURS",
  "Academic profile",
  "Appearance and accessibility",
  "Account and privacy",
  "Offline and device storage",
  "Help and support",
  "Choose one area to update. Each section opens on its own focused page.",
  "WELCOME TO YOUR ACADEMIC SPACE",
  "YOUR ACADEMIC BACKGROUND",
  "Tell us about your work.",
  "Choose your qualification",
  "Choose your position",
  "YOUR TEACHING AND ACADEMIC WORK",
  "What do you teach?",
  "Primary discipline",
  "MAKE YOUR WORKSPACE YOURS",
  "Almost ready.",
  "Preferred language",
  "A little about your teaching",
  "Forgot password?",
  "I agree to the terms of use.",
  "SECURE ACCOUNT ACCESS",
  "Set a strong password to protect your academic workspace."
];
  for (const language of UI_LANGUAGES) {
    const missing = getMissingUiTranslations(requiredStrings, language.value);
    expect(missing, "Missing translations for " + language.value + ": " + missing.join(" | ")).toEqual([]);
  }
});

test("Create and Offline workflows have translations for every supported interface language", () => {
  const requiredStrings = [
  "What are you working on?",
  "Choose a task, add a little context and LECTURENEX will prepare a first draft for you to review.",
  "I want to create",
  "Course",
  "Choose a course (or continue without one)",
  "Student level",
  "Topic or subject",
  "Language of generated content",
  "Choose the language for this document. This does not change your application language.",
  "Level of detail",
  "Who is it for?",
  "Number of questions",
  "Total marks",
  "The assessment and marking guide will add up to this total.",
  "Difficulty",
  "Course learning outcomes",
  "LECTURENEX will map each question to the outcomes you provide. These are your course outcomes, not AI-invented institutional standards.",
  "Cognitive focus",
  "Question formats",
  "Lesson duration",
  "Research text to analyse",
  "At least 100 characters. LECTURENEX analyses what you provide; it does not invent citations.",
  "Number of slides",
  "Presentation style",
  "University professional",
  "Minimal and clean",
  "Visual and engaging",
  "Anything else to consider",
  "Add teaching preferences, examples, course expectations or other helpful context...",
  "Your draft is ready. Open it from your library whenever you want to review or edit it.",
  "Your offline space",
  "A private place for unfinished AI task forms and quick teaching notes you want to continue later.",
  "Export drafts",
  "Import drafts",
  "Keep quick notes",
  "Capture ideas and reminders privately. They do not automatically sync to My Library.",
  "My Library is different",
  "Completed documents are saved to your account. Previously synced Library items can be read offline; cloud edits need internet.",
  "Private local storage",
  "Drafts stay in this browser and are not sent to AI. This storage is not encrypted by LECTURENEX. Avoid confidential student records or unpublished examinations. Signing out clears local drafts.",
  "QUICK NOTES",
  "Capture an idea",
  "Note title",
  "Write your idea, teaching reminder or plan…",
  "Stays on this device",
  "Save offline note",
  "YOUR LOCAL WORK",
  "Saved for later",
  "These items are not in My Library until you create and save a cloud document.",
  "Unsent academic task",
  "Personal note",
  "Resume task",
  "Nothing saved offline yet",
  "Use the note box above to keep ideas on this device. You can download them later.",
  "Online",
  "Offline",
  "Saved on this device",
  "Task recovery saves task settings only; pasted source text is not included. Completed documents belong in My Library."
];
  for (const language of UI_LANGUAGES) {
    const missing = getMissingUiTranslations(requiredStrings, language.value);
    expect(missing, "Missing translations for " + language.value + ": " + missing.join(" | ")).toEqual([]);
  }
});

test("light and dark secondary text meet WCAG AA contrast", async ({ page }) => {
  const readContrast = () => page.evaluate(() => {
    const root = getComputedStyle(document.documentElement);
    const parse = (value: string) => {
      const hex = value.trim().replace("#", "");
      const channels = [0,2,4].map((index) => Number.parseInt(hex.slice(index,index+2),16) / 255);
      return channels.map((v) => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
    };
    const luminance = (value: string) => { const [r,g,b] = parse(value); return .2126*r + .7152*g + .0722*b; };
    const ratio = (a: string,b: string) => { const values = [luminance(a),luminance(b)].sort((x,y)=>y-x); return (values[0]+.05)/(values[1]+.05); };
    const muted = root.getPropertyValue("--muted").trim();
    const muted2 = root.getPropertyValue("--muted-2").trim();
    const backgrounds = ["--bg","--surface","--surface-2"].map((key) => root.getPropertyValue(key).trim());
    return Math.min(...backgrounds.flatMap((background) => [ratio(muted,background),ratio(muted2,background)]));
  });
  // Isolate the theme tokens from profile preferences, which are tested through
  // the actual Settings controls in the full onboarding flow below.
  await page.evaluate(() => { document.documentElement.dataset.theme = "light"; });
  await expect(page.locator("html")).toHaveAttribute("data-theme","light");
  expect(await readContrast()).toBeGreaterThanOrEqual(4.5);
  await page.evaluate(() => { document.documentElement.dataset.theme = "dark"; });
  await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
  expect(await readContrast()).toBeGreaterThanOrEqual(4.5);
  const primaryButton = await page.locator(".button-primary").first().evaluate((element) => {
    const styles = getComputedStyle(element);
    return { background: styles.backgroundColor, color: styles.color, border: styles.borderTopColor };
  });
  // Browser engines serialize modern color-mix() values differently.
  // Verify legibility and a real painted surface without pinning serialization.
  const lightTextChannels = primaryButton.color.match(/\d+(?=,|\))/g)?.map(Number) || [];
  expect(lightTextChannels).toHaveLength(3);
  expect(Math.min(...lightTextChannels)).toBeGreaterThanOrEqual(240);
  expect(primaryButton.background).not.toBe("rgba(0, 0, 0, 0)");
  expect(primaryButton.background).not.toBe("transparent");
});

test("registration fields, floating labels, checkbox and terms navigation are interactive", async ({ page }) => {
  const signupTab = page.locator(".auth-mode-switch").getByRole("button", { name: "Create account" });
  await signupTab.click();

  const name = page.getByLabel("Full name");
  const email = page.getByLabel("Email address");
  const password = page.getByLabel("Create password");
  const terms = page.getByLabel("I agree to the terms of use.");

  await expect(name).toBeVisible();
  await expect(email).toBeVisible();
  await expect(password).toBeVisible();

  // The click handler must not treat the document's data-theme attribute
  // as if the clicked input were a theme-selection button.
  const pointerTarget = await page.evaluate(() => {
    const input = document.querySelector<HTMLInputElement>("#auth-name");
    if (!input) return null;
    const rect = input.getBoundingClientRect();
    const top = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
    return { tag: top?.tagName, id: top?.id };
  });
  expect(pointerTarget).toEqual({ tag: "INPUT", id: "auth-name" });

  await expect(name).toHaveAttribute("placeholder", " ");
  await expect(email).toHaveAttribute("placeholder", " ");
  await expect(password).toHaveAttribute("placeholder", " ");

  await name.click();
  await expect(name).toBeFocused();
  await expectFloatingLabel(page, "auth-name");
  await name.fill("Test Lecturer");
  await name.blur();
  await expectFloatingLabel(page, "auth-name");

  await email.click();
  await expect(email).toBeFocused();
  await expectFloatingLabel(page, "auth-email");
  await email.fill("lecturer@example.test");

  await password.click();
  await expect(password).toBeFocused();
  await expectFloatingLabel(page, "auth-password");
  await password.fill("SafeTestPassword123");

  await page.getByRole("button", { name: "Show password" }).click();
  await expect(password).toHaveAttribute("type", "text");
  await page.getByRole("button", { name: "Hide password" }).click();
  await expect(password).toHaveAttribute("type", "password");

  await terms.check();
  await expect(terms).toBeChecked();

  await page.locator(".terms-consent").getByRole("link", { name: "Read terms" }).click();
  await expect(page.getByRole("heading", { name: "Terms for using LECTURENEX" })).toBeVisible();
  await page.getByRole("button", { name: "Back" }).click();
  await expect(page.getByRole("heading", { name: "Create your account" })).toBeVisible();
  await expect(page.getByLabel("Full name")).toHaveValue("Test Lecturer");
  await expect(page.getByLabel("Email address")).toHaveValue("lecturer@example.test");
  await expect(page.locator("#auth-password")).toHaveValue("SafeTestPassword123");
  await expect(page.locator("#accept-terms")).toBeChecked();

  const responsePromise = page.waitForResponse((response) =>
    response.url().includes("/auth/v1/signup") && response.request().method() === "POST"
  );
  await page.locator("#auth-form").getByRole("button", { name: /Create account/ }).click();
  await responsePromise;
  await expect(page.locator("#auth-form-error")).toContainText("Browser test reached the sign-up request successfully.");
  await expect(page.getByLabel("Full name")).toHaveValue("Test Lecturer");
  await expect(page.getByLabel("Email address")).toHaveValue("lecturer@example.test");
});

test("sign-in fields float their labels and fit a mobile screen", async ({ page }) => {
  if (page.viewportSize()!.width <= 820) {
    const pageFits = await page.evaluate(() =>
      document.documentElement.scrollHeight <= window.innerHeight + 2 &&
      document.body.scrollHeight <= window.innerHeight + 2
    );
    expect(pageFits).toBe(true);
  }
  const email = page.getByLabel("Email address");
  const password = page.locator("#auth-password");

  await expect(email).toHaveAttribute("placeholder", " ");
  await expect(password).toHaveAttribute("placeholder", " ");
  await email.click();
  await expect(email).toBeFocused();
  await expectFloatingLabel(page, "auth-email");
  await email.fill("lecturer@example.test");

  await password.click();
  await expect(password).toBeFocused();
  await expectFloatingLabel(page, "auth-password");
  await password.fill("SafeTestPassword123");

  const responsePromise = page.waitForResponse((response) =>
    response.url().includes("/auth/v1/token") && response.request().method() === "POST"
  );
  await page.locator("#auth-form").getByRole("button", { name: /Sign in/ }).click();
  await responsePromise;
  await expect(page.locator("#auth-form-error")).toContainText("Browser test reached the sign-in request successfully.");
  await expect(email).toHaveValue("lecturer@example.test");
});

test("mobile auth panel scrolls the focused field above the on-screen keyboard", async ({ page }) => {
  if (page.viewportSize()!.width > 820) test.skip();

  // Simulate the reduced visual viewport produced by an on-screen keyboard.
  await page.evaluate(() => {
    Object.defineProperty(window, "visualViewport", {
      configurable: true,
      value: {
        height: 320,
        offsetTop: 0,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
      },
    });
  });

  const password = page.locator("#auth-password");
  await password.focus();
  await expect.poll(() => page.locator("body").evaluate((element) =>
    element.classList.contains("keyboard-open")
  )).toBe(true);

  const panel = page.locator(".auth-panel-v2");
  await expect.poll(() => panel.evaluate((element) => getComputedStyle(element).overflowY)).toBe("auto");
  await expect.poll(() => panel.evaluate((element) => element.clientHeight)).toBeLessThanOrEqual(320);
  await expect.poll(() => password.evaluate((element) => {
    const field = element.closest(".floating-field")!;
    const panelRect = element.closest(".auth-panel-v2")!.getBoundingClientRect();
    const fieldRect = field.getBoundingClientRect();
    return fieldRect.top >= panelRect.top - 1 && fieldRect.bottom <= panelRect.bottom + 1;
  })).toBe(true);
});

test("Supabase email/password is the only sign-in option and cookie preferences work", async ({ page }) => {
  await page.evaluate(() => {
    sessionStorage.setItem("lecturenex-force-cookie-banner", "1");
    localStorage.removeItem("lecturenex-cookie-consent-v1");
  });
  await page.reload();
  await expect(page.locator(".theme-control")).toHaveCount(0);
  await expect(page.locator(".google-auth-button, .google-pending-button, .google-logo, .auth-divider")).toHaveCount(0);
  await expect(page.locator("#auth-form")).toBeVisible();
  await expect(page.getByLabel("Email address")).toBeVisible();
  await expect(page.locator("#auth-password")).toBeVisible();
  await expect(page.locator("#auth-form").getByRole("button", { name: "Sign in" })).toBeVisible();
  await expect(page.locator(".cookie-consent-banner")).toBeVisible();
  await page.locator(".cookie-consent-banner").getByRole("button", { name: "Manage" }).click();
  await expect(page.getByRole("dialog", { name: "Cookies and browser storage" })).toBeVisible();
  if (page.viewportSize()!.width <= 760) {
    const sheetHeight = await page.locator(".cookie-preferences-sheet").evaluate((element) => element.getBoundingClientRect().height);
    expect(sheetHeight).toBeGreaterThan(page.viewportSize()!.height * 0.5);
  }
  await page.locator(".cookie-preferences-sheet").getByRole("button", { name: "Reject optional" }).click();
  await expect(page.locator(".cookie-consent-banner")).toHaveCount(0);
  const choice = await page.evaluate(() => JSON.parse(localStorage.getItem("lecturenex-cookie-consent-v1") || "null"));
  expect(choice).toMatchObject({ necessary: true, analytics: false });
  await page.getByRole("link", { name: "Privacy" }).click();
  await expect(page.getByRole("heading", { name: "How we look after your information" })).toBeVisible();
  await page.getByRole("button", { name: "Back" }).click();
  await expect(page.locator("#auth-form")).toBeVisible();
});


test("the /admin route does not expose feedback to signed-out visitors", async ({ page }) => {
  await page.goto("/admin");
  await expect(page.locator(".auth-screen-v2")).toBeVisible();
  await expect(page.locator(".admin-feedback-list")).toHaveCount(0);
  await expect(page.getByText("Administrator access required")).toHaveCount(0);
});

test("four-step lecturer onboarding saves the complete academic profile", async ({ page }) => {
  // This end-to-end scenario covers onboarding, course setup, offline saving,
  // generation retries, document reading and settings across three viewports.
  test.setTimeout(120_000);
  const userId = "8d5d04d2-1111-4e8c-9e6a-123456789abc";
  let savedProfile: Record<string, unknown> | null = null;
  let savedPayload: Record<string, unknown> | null = null;
  let savedDocument: Record<string, unknown> | null = null;
  let savedCourse: Record<string, unknown> | null = null;
  const backgroundJobs = new Map<string, { status: string; document_id: string; safe_error_code: null }>();

  await page.route(`${SUPABASE_HOST}/rest/v1/**`, async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    const resource = url.pathname.split("/").pop();

    if (resource === "user_plan_entitlements" && request.method() === "GET") {
      await route.fulfill({ status: 200, contentType: "application/vnd.pgrst.object+json", body: JSON.stringify({ owner_user_id: userId, plan_key: "pro", status: "active", ends_at: null }) });
      return;
    }
    if (resource === "ai_generation_events" && ["GET", "HEAD"].includes(request.method())) {
      await route.fulfill({
        status: 200,
        headers: { "content-range": "0-0/0" },
        body: request.method() === "HEAD" ? "" : "[]",
      });
      return;
    }
    if (resource === "lecturnex_plan_catalog" && request.method() === "GET") {
      const plans = [
        { plan_key: "free", display_name: "Free", daily_ai_credits: 3, max_exam_questions: 5, max_presentation_slides: 5, max_courses: 5, max_library_documents: 150, max_library_bytes: 10485760, max_active_workflows: 3, enabled: true },
        { plan_key: "pro", display_name: "Pro", daily_ai_credits: 15, max_exam_questions: 100, max_presentation_slides: 30, max_courses: 100, max_library_documents: 3000, max_library_bytes: 104857600, max_active_workflows: 100, enabled: true },
        { plan_key: "extended_pro", display_name: "Extended Pro", daily_ai_credits: 50, max_exam_questions: 100, max_presentation_slides: 30, max_courses: 100, max_library_documents: 3000, max_library_bytes: 104857600, max_active_workflows: 100, enabled: true },
      ];
      await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(plans) });
      return;
    }
    if (resource === "get_lecturnex_workspace_usage" && request.method() === "POST") {
      await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ plan_key: "pro", plan_name: "Pro", library: { used: 0, limit: 3000, bytes_used: 0, bytes_limit: 104857600 }, courses: { used: 0, limit: 100 }, active_workflows: { used: 0, limit: 100 } }) });
      return;
    }

    if (resource === "profiles") {
      if (request.method() === "GET") {
        const accept = request.headers()["accept"] || "";
        if (!savedProfile) {
          await route.fulfill({ status: 200, contentType: "application/json", body: "[]" });
        } else {
          await route.fulfill({
            status: 200,
            contentType: "application/json",
            body: JSON.stringify(accept.includes("application/vnd.pgrst.object+json") ? savedProfile : [savedProfile]),
          });
        }
        return;
      }

      if (request.method() === "PATCH") {
        savedPayload = request.postDataJSON() as Record<string, unknown>;
        savedProfile = {
          id: userId,
          secondary_disciplines: [],
          teaching_levels: [],
          primary_use_cases: [],
          preferences: {},
          preferred_language: "en",
          onboarding_completed: false,
          ...(savedProfile || {}),
          ...savedPayload,
        };
        await route.fulfill({
          status: 200,
          contentType: "application/vnd.pgrst.object+json",
          body: JSON.stringify(savedProfile),
        });
        return;
      }
    }

    if (resource === "courses") {
      if (request.method() === "GET") {
        await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(savedCourse ? [savedCourse] : []) });
        return;
      }
      if (request.method() === "POST") {
        savedCourse = {
          id: "ca500000-1111-4abc-8def-123456789abc",
          is_active: true,
          created_at: new Date().toISOString(),
          ...(request.postDataJSON() as Record<string, unknown>),
        };
        await route.fulfill({ status: 201, contentType: "application/vnd.pgrst.object+json", body: JSON.stringify(savedCourse) });
        return;
      }
      if (request.method() === "PATCH" && savedCourse) {
        savedCourse = { ...savedCourse, ...(request.postDataJSON() as Record<string, unknown>) };
        await route.fulfill({ status: 200, contentType: "application/vnd.pgrst.object+json", body: JSON.stringify(savedCourse) });
        return;
      }
    }

    if (resource === "ai_background_jobs" && request.method() === "GET") {
      const idFilter = url.searchParams.get("id") || "";
      const jobId = idFilter.startsWith("eq.") ? idFilter.slice(3) : idFilter;
      const job = backgroundJobs.get(jobId);
      await route.fulfill({
        status: 200,
        contentType: "application/vnd.pgrst.object+json",
        body: JSON.stringify(job || {}),
      });
      return;
    }

    if (resource === "generated_documents" && request.method() === "GET") {
      const accept = request.headers()["accept"] || "";
      const objectResponse = accept.includes("application/vnd.pgrst.object+json");
      const payload = savedDocument ? (objectResponse ? savedDocument : [savedDocument]) : [];
      await route.fulfill({
        status: 200,
        contentType: objectResponse && savedDocument ? "application/vnd.pgrst.object+json" : "application/json",
        body: JSON.stringify(payload),
      });
      return;
    }

    if (["academic_workflows", "academic_workflow_steps"].includes(resource || "") && request.method() === "GET") {
      await route.fulfill({ status: 200, contentType: "application/json", body: "[]" });
      return;
    }
    if (resource === "academic_workflows" && request.method() === "POST") {
      await route.fulfill({
        status: 403,
        contentType: "application/json",
        body: JSON.stringify({ code: "42501", message: "Test-only workflow persistence unavailable." }),
      });
      return;
    }

    if (resource === "lecturer_feedback" && request.method() === "POST") {
      await route.fulfill({ status: 201, contentType: "application/json", body: "[]" });
      return;
    }

    await route.continue();
  });

  const now = Math.floor(Date.now() / 1000);
  const payload = btoa(JSON.stringify({
    sub: userId,
    aud: "authenticated",
    role: "authenticated",
    exp: now + 3600,
    iat: now,
    email: "dr.dawud@example.test",
  })).replaceAll("=", "").replaceAll("+", "-").replaceAll("/", "_");
  const fakeToken = `eyJhbGciOiJIUzI1NiJ9.${payload}.browser-test-signature`;

  await page.evaluate(({ token, uid }) => {
    localStorage.setItem("sb-nldydufapvnnajmsbubb-auth-token", JSON.stringify({
      access_token: token,
      token_type: "bearer",
      expires_in: 3600,
      expires_at: Math.floor(Date.now() / 1000) + 3600,
      refresh_token: "browser-test-refresh-token",
      user: {
        id: uid,
        aud: "authenticated",
        role: "authenticated",
        email: "dr.dawud@example.test",
        app_metadata: { provider: "email", providers: ["email"] },
        user_metadata: {},
        created_at: new Date().toISOString(),
      },
    }));
  }, { token: fakeToken, uid: userId });

  await page.reload();
  await page.getByRole("button", { name: /Continue/ }).click();
  await expect(page.locator('[data-onboarding-step="1"]')).toBeVisible();

  await page.locator("#on-name").fill("Dawud Aminu");
  await page.locator("#on-preferred-name").fill("Dawud");
  await page.locator("#on-greeting-title").selectOption("");
  await page.getByRole("button", { name: /Continue/ }).click();

  await expect(page.locator('[data-onboarding-step="2"]')).toBeVisible();
  await page.locator("#on-qualification").selectOption({ label: "PhD" });
  await page.locator("#on-rank").selectOption({ label: "Associate professor" });
  await page.locator("#on-institution").fill("Kuntau University");
  await page.locator("#on-faculty").fill("Social Sciences");
  await page.locator("#on-dept").fill("Political Science");
  await page.getByRole("button", { name: /Continue/ }).click();

  await expect(page.locator('[data-onboarding-step="3"]')).toBeVisible();
  await page.locator("#on-discipline").fill("Political Science");
  await page.locator("#on-secondary-disciplines").fill("Public Policy, International Relations");
  await page.getByLabel("Undergraduate — Year 2").check();
  await page.getByLabel("Postgraduate Diploma").check();
  await page.getByRole("button", { name: /Continue/ }).click();

  await expect(page.locator('[data-onboarding-step="4"]')).toBeVisible();
  await page.locator('[data-onboarding-step="4"] label.selection-row').filter({ hasText: "Prepare lecture notes and teaching materials" }).click();
  await page.locator('[data-onboarding-step="4"] label.selection-row').filter({ hasText: "Create tests, examinations and question banks" }).click();
  await page.getByRole("button", { name: /Continue/ }).click();

  await expect(page.locator('[data-onboarding-step="5"]')).toBeVisible();
  await page.locator("#on-language").selectOption("en");
  await expect(page.locator("#on-country option")).toHaveCount(250);
  await expect(page.locator("#on-country option[value='Nigeria']")).toContainText("🇳🇬 Nigeria");
  await page.locator('[data-country-filter-for="on-country"]').fill("nig");
  expect(await page.locator("#on-country option[value='Nigeria']").evaluate((option) => (option as HTMLOptionElement).hidden)).toBe(false);
  expect(await page.locator("#on-country option[value='Canada']").evaluate((option) => (option as HTMLOptionElement).hidden)).toBe(true);
  await page.locator("#on-country").selectOption("Nigeria");
  await page.locator("#on-time-zone").fill("Africa/Lagos");
  await page.locator("#on-biography").fill("Lecturer interested in comparative politics and public policy.");
  await page.getByRole("button", { name: /Finish setup/ }).click();

  await expect(page.locator("#topbar-ui-language")).toBeVisible();
  await expect.poll(() => savedPayload).not.toBeNull();
  expect(savedPayload).toMatchObject({
    full_name: "Dawud Aminu",
    preferred_name: "Dawud",
    greeting_title: null,
    highest_qualification: "PhD",
    academic_rank: "Associate professor",
    institution_name: "Kuntau University",
    faculty_name: "Social Sciences",
    department_name: "Political Science",
    primary_discipline: "Political Science",
    secondary_disciplines: ["Public Policy", "International Relations"],
    teaching_levels: ["Undergraduate — Year 2", "Postgraduate Diploma"],
    primary_use_cases: ["lecture_preparation", "assessment_design"],
    country: "Nigeria",
    time_zone: "Africa/Lagos",
    preferred_language: "en",
    onboarding_completed: true,
    preferences: expect.objectContaining({ uiLanguage: "en" }),
  });
  await expect(page.getByText(/Good (morning|afternoon|evening|night), Assoc\. Prof\. Dawud/)).toBeVisible();
  await expect(page.locator(".welcome-cta")).toBeVisible();
  const homeControlMetrics = await page.evaluate(() => {
    const cta = document.querySelector<HTMLElement>(".welcome-cta")!;
    const row = document.querySelector<HTMLElement>(".welcome-row")!;
    const language = document.querySelector<HTMLSelectElement>("#topbar-ui-language")!;
    const profile = document.querySelector<HTMLElement>(".profile-chip .small-avatar")!;
    const ctaBounds = cta.getBoundingClientRect();
    const rowBounds = row.getBoundingClientRect();
    const languageBounds = language.getBoundingClientRect();
    const profileBounds = profile.getBoundingClientRect();
    return {
      ctaWidth: ctaBounds.width,
      ctaTextWidth: cta.scrollWidth,
      ctaClientWidth: cta.clientWidth,
      rowWidth: rowBounds.width,
      languageWidth: languageBounds.width,
      profileWidth: profileBounds.width,
      languageHeight: languageBounds.height,
      profileHeight: profileBounds.height,
    };
  });
  expect(homeControlMetrics.ctaTextWidth).toBeLessThanOrEqual(homeControlMetrics.ctaClientWidth + 1);
  if (page.viewportSize()!.width <= 760) {
    expect(homeControlMetrics.ctaWidth).toBeCloseTo(homeControlMetrics.rowWidth, 0);
  }
  expect(homeControlMetrics.languageWidth).toBeCloseTo(homeControlMetrics.profileWidth, 0);
  expect(homeControlMetrics.languageHeight).toBeCloseTo(homeControlMetrics.profileHeight, 0);
  const homeHeadingSizes = await page.evaluate(() => ({
    greeting: parseFloat(getComputedStyle(document.querySelector(".welcome-greeting strong")!).fontSize),
    tagline: parseFloat(getComputedStyle(document.querySelector(".welcome-row h2")!).fontSize),
  }));
  expect(homeHeadingSizes.greeting).toBeGreaterThan(homeHeadingSizes.tagline);
  const workflowSteps = await page.locator(".action-grid .action-card strong").allTextContents();
  expect(workflowSteps).toEqual([
    "Build a complete teaching pack",
    "Plan a lesson",
    "Prepare lecture notes",
    "Create assessment",
  ]);
  const iconStyles = await page.locator(".action-card .action-icon svg").evaluateAll((icons) =>
    icons.map((element) => ({
      stroke: getComputedStyle(element).stroke,
      color: getComputedStyle(element.parentElement as HTMLElement).color,
    }))
  );
  expect(iconStyles).toHaveLength(4);
  for (const style of iconStyles) {
    expect(style.stroke).not.toBe("none");
    expect(style.color).not.toBe("rgb(0, 0, 0)");
  }

  // Verify course suggestions are based on the saved primary discipline.
  await page.getByRole("button", { name: "My courses" }).click();
  await expect(page.getByRole("heading", { name: "Your courses" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Common courses in Political Science" })).toBeVisible();
  await page.getByRole("button", { name: /Political Theory/ }).click();
  await expect(page.locator("#course-title")).toHaveValue("Political Theory");
  await page.getByRole("button", { name: "Cancel" }).click();

  // Create and edit a course, then verify its Course Desk groups saved work.
  await page.locator(".page-intro-row").getByRole("button", { name: "Add a course" }).click();
  await page.locator("#course-title").fill("Democratic Governance");
  await page.locator("#course-code").fill("POL 204");
  await page.locator("#course-level").selectOption({ index: 1 });
  await page.locator("#course-description").fill("Institutions, accountability and democratic practice.");
  await page.getByRole("button", { name: "Create course" }).click();
  await expect(page.locator(".course-card")).toContainText("Democratic Governance");

  savedDocument = {
    id: "ca600000-1111-4abc-8def-123456789abc",
    title: "Lecture notes — Democratic Governance",
    document_type: "lecture_notes",
    content_markdown: "# Democratic Governance\\n\\nInstitutions, representation and accountability.",
    structured_content: {},
    input_summary: "Lecture notes for Democratic Governance",
    status: "draft",
    created_at: new Date().toISOString(),
    ai_provider: null,
    ai_model: null,
    course_id: "ca500000-1111-4abc-8def-123456789abc",
  };
  await page.locator(".course-card").getByRole("button", { name: /Open course workspace/ }).click();
  await expect(page.locator(".course-desk-hero").getByRole("heading", { name: "Democratic Governance" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Lecture notes" })).toBeVisible();
  await expect(page.getByText("Lecture notes — Democratic Governance")).toBeVisible();
  await page.getByRole("button", { name: "Edit course details" }).click();
  await page.locator("#course-description").fill("Updated course description for the lecturer.");
  await page.getByRole("button", { name: "Save course changes" }).click();
  await expect(page.locator(".course-desk-hero")).toContainText("Updated course description");
  await page.getByRole("button", { name: /Back to My Courses/ }).click();

  // Verify offline drafts are saved locally and displayed in the library.
  await page.getByRole("button", { name: "Offline drafts" }).click();
  await page.locator('#offline-note-form input[name="title"]').fill("Seminar reminder");
  await page.locator('#offline-note-form textarea[name="content"]').fill("Prepare discussion prompts on comparative politics.");
  await page.getByRole("button", { name: "Save offline note" }).click();
  // The toast is intentionally transient; the saved note is the durable result.
  await expect(page.locator(".offline-draft-card").filter({ hasText: "Seminar reminder" })).toBeVisible({ timeout: 20000 });
  const backupDownloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export drafts" }).click();
  const backupDownload = await backupDownloadPromise;
  expect(backupDownload.suggestedFilename()).toMatch(/^lecturenex-offline-drafts-\d{4}-\d{2}-\d{2}\.json$/);

  // Import was intentionally removed because it could not restore every supported data type.
  await expect(page.getByRole("button", { name: "Import drafts" })).toHaveCount(0);
  await expect(page.locator("#offline-draft-import-file")).toHaveCount(0);
  await expect(page.locator(".offline-draft-card").filter({ hasText: "Seminar reminder" })).toBeVisible();


  // Move from Offline drafts to the Create page using the device's actual nav.
  const createNav = page.viewportSize()!.width <= 820
    ? page.locator(".mobile-nav-item[data-page='create']")
    : page.locator(".sidebar .nav-item[data-page='create']");
  await expect(createNav).toBeVisible();
  await createNav.click();
  await expect(page.locator(".app-footer")).toHaveCount(0);
  await page.locator("#courseId").selectOption("ca500000-1111-4abc-8def-123456789abc");
  await page.locator("#taskType").selectOption("exam_questions");
  await expect(page.locator("#source-document-panel")).toContainText("Lecture notes — Democratic Governance");
  await page.locator('input[name="sourceDocumentIds"]').check();

  // Stub the Edge Function: first check the error path, then return a table-rich draft.
  let generationAttempts = 0;
  let capturedGenerationBody: Record<string, unknown> | null = null;
  await page.route(`${SUPABASE_HOST}/functions/v1/lecturenex-ai-background`, async (route) => {
    if (route.request().method() === "OPTIONS") {
      await route.fulfill({
        status: 200,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info, x-retry-count, traceparent, tracestate",
        },
        body: "ok",
      });
      return;
    }
    generationAttempts += 1;
    capturedGenerationBody = route.request().postDataJSON() as Record<string, unknown>;
    if (generationAttempts === 1) {
      await route.fulfill({
        status: 502,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
        },
        contentType: "application/json",
        body: JSON.stringify({ success: false, error: "Test-only AI service unavailable." }),
      });
      return;
    }

    const createdAt = new Date().toISOString();
    const taskType = String(capturedGenerationBody?.taskType || "exam_questions");
    const isResearch = taskType === "research_summary";
    const documentId = isResearch ? "e1a70000-1111-4abc-8def-123456789abc" : "e1a70000-2222-4abc-8def-123456789abc";
    const documentTitle = isResearch ? "Research Brief — Democratic Governance" : "Scientific Questions — Research Methods";
    const contentMarkdown = isResearch
      ? "# Research Brief: Democratic Governance\n\n## Key findings\nInstitutions shape democratic governance through accountability, representation and public oversight.\n\n## Teaching implications\nStudents should compare institutional roles and evaluate their effects."
      : [
          "# Scientific Questions: Research Methods",
          "",
          "## Section A — Multiple Choice",
          "",
          "| No. | Question | Correct answer |",
          "| --- | --- | --- |",
          "| 1 | What is the main purpose of a hypothesis? | A testable prediction |",
          "| 2 | Which method measures a relationship between variables? | Correlation analysis |",
        ].join("\n");

    savedDocument = {
      id: documentId,
      title: documentTitle,
      document_type: taskType,
      content_markdown: contentMarkdown,
      structured_content: {},
      input_summary: "Scientific Research Methods",
      status: "draft",
      created_at: createdAt,
      ai_provider: null,
      ai_model: null,
      course_id: null,
    };

    const jobId = `b1a70000-1111-4abc-8def-${String(generationAttempts).padStart(12, "0")}`;
    backgroundJobs.set(jobId, { status: "completed", document_id: documentId, safe_error_code: null });
    await route.fulfill({
      status: 202,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
      },
      contentType: "application/json",
      body: JSON.stringify({ success: true, jobId, status: "queued" }),
    });
  });
  await page.locator("#topic").fill("The role of institutions in democratic governance");
  await page.getByRole("button", { name: /Generate academic work/ }).click();
  await expect(page.locator(".notice")).toContainText("Test-only AI service unavailable.");
  expect(await page.locator(".notice").evaluate((element) => getComputedStyle(element).position)).toBe("fixed");
  const toastGeometry = await page.locator(".notice").evaluate((element) => {
    const rect = element.getBoundingClientRect();
    return { width: rect.width, center: rect.left + rect.width / 2 };
  });
  expect(toastGeometry.width).toBeLessThanOrEqual(page.viewportSize()!.width - 20);
  expect(Math.abs(toastGeometry.center - page.viewportSize()!.width / 2)).toBeLessThanOrEqual(2);
  expect(capturedGenerationBody?.sourceDocumentIds).toEqual(["ca600000-1111-4abc-8def-123456789abc"]);
  expect(capturedGenerationBody?.deviceId).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
  expect(await page.evaluate(() => localStorage.getItem("lecturnex-ai-device-id-v1"))).toBe(capturedGenerationBody?.deviceId);
  await expect(page.locator("#topic")).toHaveValue("The role of institutions in democratic governance");

  // Verify the new calligraphic brand is present in the top bar on desktop and phone.
  await expect(page.locator(".topbar-brand")).toBeVisible();
  await expect(page.locator(".topbar-brand-copy strong")).toHaveText("LECTURENEX");
  await expect(page.locator(".topbar-brand-copy small")).toBeHidden();
  await expect(page.locator("#topbar-ui-language")).toBeVisible();
  await expect(page.locator(".topbar-brand .brand-mark-emblem svg")).toBeVisible();

  // Research preparation now leads into the course outline, the first formal teaching step.
  await page.locator("#taskType").selectOption("research_summary");
  await page.locator("#topic").fill("Democratic governance and public institutions");
  await page.locator("#sourceText").fill("This research examines how public institutions shape democratic governance through accountability, representation, transparency and public oversight. It compares institutional roles and evaluates their implications for policy outcomes and citizen participation.");
  await page.getByRole("button", { name: /Generate academic work/ }).click();
  await expect(page.getByRole("dialog", { name: "Continue building your teaching materials?" })).toHaveCount(0);
  await expect(page.locator("#generated-result .generated-result-dialog")).toBeVisible();
  await expect(page.locator("#generated-result")).toContainText("SAVED AUTOMATICALLY TO MY LIBRARY");
  await expect(page.getByRole("button", { name: /Create a course outline/ })).toBeVisible();
  await page.getByRole("button", { name: /Open document in My Library/ }).click();
  expect(await page.locator(".detail-toolbar").evaluate((element) => getComputedStyle(element).position)).toBe("sticky");
  await expect(page.locator(".research-follow-on")).toBeVisible();
  await expect(page.locator(".research-follow-on")).toContainText("Create course outline");
  await page.locator(".research-follow-on").getByRole("button", { name: /Create course outline/ }).click();
  await expect(page.locator("#taskType")).toHaveValue("course_outline");
  await expect(page.locator('input[type="hidden"][name="sourceText"]')).toHaveValue(/Research Brief: Democratic Governance/);

  // Generate a test question set containing a Markdown table. It must display
  // as a semantic HTML table in the preview and again after opening My Library.
  await page.locator("#taskType").selectOption("exam_questions");
  await page.locator("#topic").fill("Scientific Research Methods");
  await expect(page.locator("#exam-fields")).toBeVisible();
  await page.getByRole("button", { name: /Generate academic work/ }).click();
  await expect(page.locator("#generated-result .generated-result-dialog")).toBeVisible();
  await expect(page.locator(".generated-compact-card .markdown-content")).toHaveCount(0);
  await page.getByRole("button", { name: /Open document in My Library/ }).click();
  expect(await page.locator(".detail-toolbar").evaluate((element) => getComputedStyle(element).position)).toBe("sticky");
  const toolbarStyle = await page.locator(".detail-toolbar").evaluate((element) => {
    const style = getComputedStyle(element);
    const rect = element.getBoundingClientRect();
    const menuRect = element.querySelector("summary")!.getBoundingClientRect();
    return { background: style.backgroundColor, border: style.borderBottomStyle, shadow: style.boxShadow, menuRight: menuRect.right, toolbarRight: rect.right };
  });
  expect(toolbarStyle.background).toBe("rgba(0, 0, 0, 0)");
  expect(toolbarStyle.border).toBe("none");
  expect(toolbarStyle.shadow).toBe("none");
  expect(toolbarStyle.menuRight).toBeGreaterThanOrEqual(toolbarStyle.toolbarRight - 4);
  await expect(page.locator(".detail-toolbar .back-icon-button")).toHaveText("");
  const libraryTable = page.locator(".document-reading .markdown-table-wrap table");
  await expect(libraryTable).toBeVisible();
  await expect(libraryTable.locator("thead th")).toHaveCount(3);
  await expect(libraryTable.locator("tbody tr")).toHaveCount(2);
  const documentMenu = page.locator(".document-actions-menu");
  await expect(documentMenu.locator("summary")).toHaveAttribute("aria-label", "More document actions");
  await documentMenu.locator("summary").focus();
  await page.keyboard.press("ArrowDown");
  await expect(documentMenu.getByRole("menuitem", { name: "Edit" })).toBeFocused();
  await expect(documentMenu.getByRole("menuitem", { name: "Edit" })).toBeVisible();
  await expect(documentMenu.getByRole("menuitem", { name: "Delete" })).toBeVisible();
  await expect(documentMenu.getByRole("menuitem", { name: /Export and download/ })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(documentMenu).not.toHaveAttribute("open", "");
  await expect(documentMenu.locator("summary")).toBeFocused();
  // Reopen with the same keyboard path, avoiding a second native summary toggle.
  await page.keyboard.press("ArrowDown");
  await expect(documentMenu.getByRole("menuitem", { name: "Edit" })).toBeFocused();
  await documentMenu.getByRole("menuitem", { name: "Edit" }).click();
  await expect(page.locator("#document-edit-form")).toBeVisible();
  await page.getByRole("button", { name: "Cancel" }).click();
  await expect(page.locator(".document-actions-menu")).toBeVisible();
  await page.getByRole("button", { name: /Back to library/ }).click();
  const savedRow = page.locator('.document-row[data-id="e1a70000-2222-4abc-8def-123456789abc"]');
  await expect(savedRow).toBeVisible();
  await savedRow.click();
  await expect(page.locator(".document-reading .markdown-table-wrap table")).toBeVisible();
  await page.getByRole("button", { name: /Back to library/ }).click();

  // Return to Create so the system-Back regression below checks the route
  // that was open immediately before Settings, rather than the Library view.
  const returnToCreate = page.viewportSize()!.width <= 820
    ? page.locator(".mobile-nav-item[data-page='create']")
    : page.locator(".sidebar .nav-item[data-page='create']");
  await returnToCreate.click();
  await expect(page.locator("#generate-form")).toBeVisible();
  await expect(page.locator(".generated-compact-card")).toHaveCount(0);
  const avatarFontSize = await page.locator(".profile-chip .small-avatar").evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
  expect(avatarFontSize).toBeGreaterThanOrEqual(18);
  await expect(page.locator(".create-aside")).toHaveCount(0);

  // Verify Settings opens a dedicated appearance page with ten accent colours.
  await page.getByRole("button", { name: "Settings", exact: true }).click();
  await expect(page.locator(".app-footer")).toBeVisible();
  await page.locator('[data-settings-page="appearance"]').click();
  await expect(page.locator(".settings-subpage-heading h2")).toHaveText("Appearance and accessibility");
  await expect(page.locator(".settings-back-link")).toBeVisible();
  await page.locator(".settings-back-link").click();
  await expect(page.locator(".settings-home")).toBeVisible();

  // Reopen Appearance and verify all ten colours and the larger reading size.
  await page.locator('[data-settings-page="appearance"]').click();
  await expect(page.locator(".accent-swatch")).toHaveCount(10);
  await page.locator('.theme-choice[data-theme="dark"]').click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  const darkPalette = await page.evaluate(() => {
    const styles = getComputedStyle(document.documentElement);
    return {
      surface: styles.getPropertyValue("--surface").trim(),
      text: styles.getPropertyValue("--text").trim(),
      muted: styles.getPropertyValue("--muted").trim(),
    };
  });
  expect(darkPalette.surface).toBe("#181a1d");
  expect(darkPalette.text).toBe("#f4f5f6");
  expect(darkPalette.muted).toBe("#c2c6cc");

  await page.locator('.theme-choice[data-theme="light"]').click();
  const lightPalette = await page.evaluate(() => {
    const styles = getComputedStyle(document.documentElement);
    return {
      background: styles.getPropertyValue("--bg").trim(),
      surface: styles.getPropertyValue("--surface").trim(),
      text: styles.getPropertyValue("--text").trim(),
    };
  });
  expect(lightPalette.background).toBe("#f5f7f5");
  expect(lightPalette.surface).toBe("#ffffff");
  expect(lightPalette.text).toBe("#111815");
  await page.locator('.theme-choice[data-theme="system"]').click();
  await page.getByRole("button", { name: "Teal" }).click();
  await page.getByRole("button", { name: /Large/ }).click();
  await expect.poll(() => page.locator("html").getAttribute("data-font-scale")).toBe("large");


  // Simulate the phone/browser system Back action: it must stay inside
  // LECTURENEX, first returning to Settings and then to the prior workspace page.
  await page.evaluate(() => history.back());
  await expect(page.locator(".settings-home")).toBeVisible();
  await page.evaluate(() => history.back());
  await expect(page.locator(".topbar-brand-copy small")).toHaveCount(0);
  await expect(page.locator("#topbar-ui-language")).toBeVisible();
  const headerControlSizes = await page.evaluate(() => {
    const profile = document.querySelector<HTMLElement>(".profile-chip .small-avatar")!;
    const language = document.querySelector<HTMLElement>("#topbar-ui-language")!;
    const profileRect = profile.getBoundingClientRect();
    const languageRect = language.getBoundingClientRect();
    return { profileWidth: Math.round(profileRect.width), languageWidth: Math.round(languageRect.width), profileHeight: Math.round(profileRect.height), languageHeight: Math.round(languageRect.height), profileRadius: getComputedStyle(profile).borderRadius, languageRadius: getComputedStyle(language).borderRadius };
  });
  expect(headerControlSizes.languageWidth).toBe(headerControlSizes.profileWidth);
  expect(headerControlSizes.languageHeight).toBe(headerControlSizes.profileHeight);
  expect(headerControlSizes.languageRadius).toBe(headerControlSizes.profileRadius);
  if (page.viewportSize()!.width > 820) {
    await expect(page.locator(".topbar-heading h1")).toHaveText("Create academic work");
  }
  await expect(page.locator("#app")).toBeVisible();

  // Verify the selected accent reaches the Home Create with AI shortcuts.
  const returnToAppearance = page.viewportSize()!.width <= 820
    ? page.locator(".mobile-nav-item[data-page='settings']")
    : page.locator(".sidebar .nav-item[data-page='settings']");
  await returnToAppearance.click();
  await page.locator('[data-settings-page="appearance"]').click();
  await page.getByRole("button", { name: "Teal" }).click();
  const returnToHome = page.viewportSize()!.width <= 820
    ? page.locator(".mobile-nav-item[data-page='home']")
    : page.locator(".sidebar .nav-item[data-page='home']");
  await returnToHome.click();
  const homeAccent = await page.evaluate(() => {
    const token = document.createElement("span");
    token.style.color = "var(--blue)";
    document.body.append(token);
    const selected = getComputedStyle(token).color;
    token.remove();
    return { selected, icons: [...document.querySelectorAll<HTMLElement>(".action-card .action-icon")].map((element) => getComputedStyle(element).color) };
  });
  expect(homeAccent.icons.length).toBeGreaterThan(1);
  expect(homeAccent.icons.every((icon) => icon === homeAccent.selected)).toBe(true);
  await expect.poll(() => page.locator("html").getAttribute("data-accent")).toBe("teal");

  await expect(page.locator('#topbar-ui-language option[value="fr"]')).toHaveText("French");
  await page.locator("#topbar-ui-language").selectOption("fr");
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page.getByText("Reprenez là où vous en étiez ou commencez quelque chose de nouveau.")).toBeVisible();
  await expect(page.locator(".welcome-row h2")).toHaveText("Votre travail académique, au même endroit.");
  await expect(page.locator(".welcome-greeting strong")).toContainText(/Bonjour|Bon après-midi|Bonsoir|Bonne nuit/);
  await page.locator("#topbar-ui-language").selectOption("ha");
  await expect(page.locator("html")).toHaveAttribute("lang", "ha");
  await expect(page.locator(".welcome-greeting strong")).toContainText(/Ina kwana|Barka da rana|Barka da yamma|Sai da safe/);
  await page.locator("#topbar-ui-language").selectOption("en");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator(".welcome-greeting strong")).toContainText(/Good morning|Good afternoon|Good evening|Good night/);
  await page.locator("#topbar-ui-language").selectOption("fr");
  const navTo = (target: string) => page.viewportSize()!.width <= 820
    ? page.locator(`.mobile-nav-item[data-page="${target}"]`)
    : page.locator(`.sidebar .nav-item[data-page="${target}"]`);
  await navTo("courses").click();
  await expect(page.getByText("Vos cours", { exact: true })).toBeVisible();
  await navTo("create").click();
  await expect(page.getByText("Sujet ou matière", { exact: true })).toBeVisible();
  await navTo("library").click();
  await expect(page.getByText("Tout ce que vous avez enregistré", { exact: true })).toBeVisible();
  await navTo("offline").click();
  await expect(page.locator(".page-intro-row h2")).toHaveText("Brouillons hors ligne");
  await navTo("settings").click();
  await expect(page.locator(".settings-overview-intro h2")).toHaveText("Paramètres");
  await page.locator(".topbar-credit-pill").click();
  await expect(page.getByText("Mon offre actuelle", { exact: true })).toBeVisible();
  await page.locator("#topbar-ui-language").selectOption("en");
});



test("new installs follow the system colour scheme until the user chooses a theme", async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: "dark" });
  const page = await context.newPage();
  await page.addInitScript(() => {
    localStorage.removeItem("lecturnex-theme");
    localStorage.removeItem("lecturnex-theme-user-choice-v1");
    localStorage.setItem("lecturnex-launch-seen", "1");
    localStorage.setItem("lecturnex-cookie-consent-v1", JSON.stringify({ necessary: true, analytics: false, savedAt: new Date().toISOString() }));
  });
  await page.goto("http://127.0.0.1:4173/");
  await expect(page.locator("html")).toHaveAttribute("data-theme-mode", "system");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await context.close();
});

test("first visit uses a brief app boot frame rather than a blocking launch splash", async ({ browser }) => {
  const context = await browser.newContext();
  const freshPage = await context.newPage();
  await freshPage.addInitScript(() => {
    localStorage.setItem("lecturenex-cookie-consent-v1", JSON.stringify({ necessary: true, analytics: false, savedAt: new Date().toISOString() }));
  });
  await freshPage.goto("http://127.0.0.1:4173/");
  await expect(freshPage.locator(".launch-splash")).toHaveCount(0);
  await expect(freshPage.locator("#app")).toBeVisible();
  await expect(freshPage.locator(".boot-screen, #auth-form").first()).toBeVisible();
  await context.close();
});

test("production security policy keeps auth on Supabase and excludes unused Google/Firebase endpoints", async () => {
  const headers = readFileSync("public/_headers", "utf8");
  const csp = headers.match(/^  Content-Security-Policy: (.+)$/m)?.[1] || "";

  expect(csp).toContain("https://nldydufapvnnajmsbubb.supabase.co");
  expect(csp).toContain("https://*.supabase.co");
  expect(csp).toContain("frame-src 'self'");
  expect(csp).toContain("frame-ancestors 'none'");
  expect(csp).toContain("object-src 'none'");
  expect(csp.includes("firebaseapp.com")).toBe(false);
  expect(csp.includes("accounts.google.com")).toBe(false);
  expect(csp.includes("identitytoolkit.googleapis.com")).toBe(false);
  expect(csp.includes("securetoken.googleapis.com")).toBe(false);
  expect(csp.includes("apis.google.com")).toBe(false);
  expect(csp.includes("www.googleapis.com")).toBe(false);
});


test("AI credit balance opens a dedicated account usage page", async ({ page }) => {
  const userId = "8d5d04d2-1111-4e8c-9e6a-123456789abc";
  const now = Math.floor(Date.now() / 1000);
  const payload = btoa(JSON.stringify({ sub: userId, aud: "authenticated", role: "authenticated", exp: now + 3600, iat: now, email: "usage@example.test" }))
    .replaceAll("=", "").replaceAll("+", "-").replaceAll("/", "_");
  const session = {
    access_token: `eyJhbGciOiJIUzI1NiJ9.${payload}.browser-test-signature`,
    token_type: "bearer", expires_in: 3600, expires_at: now + 3600, refresh_token: "test-refresh",
    user: { id: userId, aud: "authenticated", role: "authenticated", email: "usage@example.test", app_metadata: { provider: "email", providers: ["email"] }, user_metadata: {}, created_at: new Date().toISOString() },
  };
  await page.addInitScript((value) => {
    localStorage.setItem("sb-nldydufapvnnajmsbubb-auth-token", JSON.stringify(value));
    localStorage.setItem("lecturnex-launch-seen", "1");
    localStorage.setItem("lecturnex-cookie-consent-v1", JSON.stringify({ necessary: true, analytics: false, savedAt: new Date().toISOString() }));
  }, session);
  const profile = { id:userId,full_name:"Test Lecturer",preferred_name:"Lecturer",greeting_title:null,highest_qualification:"PhD",institution_name:"Test University",faculty_name:"Faculty",department_name:"Department",academic_rank:"Lecturer",primary_discipline:"Education",secondary_disciplines:[],teaching_levels:[],primary_use_cases:[],biography:null,country:"Nigeria",time_zone:"Africa/Lagos",preferred_language:"en",onboarding_completed:true,preferences:{} };
  await page.route(`${SUPABASE_HOST}/rest/v1/**`, async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    const resource = url.pathname.split("/").pop();
    if (resource === "profiles") {
      await route.fulfill({ status:200, contentType:"application/json", body:JSON.stringify(request.headers()["accept"]?.includes("application/vnd.pgrst.object+json") ? profile : [profile]) });
      return;
    }
    if (resource === "courses" || resource === "generated_documents") {
      await route.fulfill({ status:200, contentType:"application/json", body:"[]" });
      return;
    }
    if (resource === "user_plan_entitlements") {
      await route.fulfill({ status:200, contentType:"application/json", body:JSON.stringify({ owner_user_id:userId,plan_key:"free",status:"active",ends_at:null }) });
      return;
    }
    if (resource === "ai_generation_events") {
      const rows = [
        { created_at: new Date(Date.now() - 60 * 60 * 1000).toISOString() },
        { created_at: new Date(Date.now() - 30 * 60 * 1000).toISOString() },
      ];
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        headers: { "content-range": "0-1/2", "access-control-expose-headers": "Content-Range, Prefer" },
        body: request.method() === "HEAD" ? "" : JSON.stringify(rows),
      });
      return;
    }
    if (resource === "lecturnex_plan_catalog") {
      await route.fulfill({ status:200, contentType:"application/json", body:JSON.stringify([{plan_key:"free",display_name:"Free",daily_ai_credits:3,max_exam_questions:5,max_presentation_slides:5,max_courses:5,max_library_documents:150,max_library_bytes:10485760,max_active_workflows:3,enabled:true},{plan_key:"pro",display_name:"Pro",daily_ai_credits:15,max_exam_questions:100,max_presentation_slides:30,max_courses:100,max_library_documents:3000,max_library_bytes:104857600,max_active_workflows:100,enabled:true},{plan_key:"extended_pro",display_name:"Extended Pro",daily_ai_credits:50,max_exam_questions:100,enabled:false}]) });
      return;
    }
    await route.fulfill({ status:200, contentType:"application/json", body:"[]" });
  });
  await page.goto("/");
  await expect(page.locator(".application-shell")).toBeVisible({ timeout:15000 });
  await expect(page.locator(".first-visit-welcome")).toBeVisible();
  await expect(page.locator(".first-visit-action")).toHaveCount(4);
  await page.locator('[data-action="dismiss-welcome"]').click();
  await expect(page.locator(".first-visit-welcome")).toHaveCount(0);
  await expect(page.locator(".context-help-card")).toBeVisible();
  await page.locator('[data-action="next-context-help"]').click();
  await expect(page.locator(".context-help-card")).toContainText("Create teaching materials");
  await page.locator('[data-action="next-context-help"]').click();
  await expect(page.locator(".context-help-card")).toContainText("Find your work");
  await page.locator('[data-action="next-context-help"]').click();
  await expect(page.locator(".context-help-card")).toHaveCount(0);
  await page.locator('[data-page="settings"]:visible').first().click();
  await expect(page.locator(".settings-guidance-card")).toBeVisible();
  await page.locator(".settings-guidance-card").click();
  await expect(page.locator(".guide-replay-actions")).toBeVisible();
  await page.locator('[data-action="replay-welcome"]').click();
  await expect(page.locator(".first-visit-welcome")).toBeVisible();
  await page.locator('[data-action="dismiss-welcome"]').click();
  await expect(page.locator(".first-visit-welcome")).toHaveCount(0);
  const creditPill = page.getByRole("button", { name: "View AI credits" });
  await expect(creditPill).toBeVisible();
  await creditPill.click();
  await expect(page.getByRole("heading", { name: "Plans, usage and account limits" })).toBeVisible();
  await page.getByRole("button", { name: /My AI allowance/ }).click();
  await expect(page.getByRole("heading", { name: "My AI allowance" })).toBeVisible();
  await expect(page.locator(".usage-card").first()).toContainText("3");
  await expect(page.locator(".usage-next-credit")).toContainText("Next credit unlocks in");
  await page.getByRole("button", { name: "Back" }).click();
  await page.getByRole("button", { name: /View all plans/ }).click();
  await expect(page.getByRole("heading", { name: "Compare plans" })).toBeVisible();
  await expect(page.locator(".usage-plan-card")).toHaveCount(2);
  await expect(page.locator(".usage-plan-card").first()).toContainText("Free");
  await expect(page.locator(".usage-plan-card").first()).toContainText("Free access");
  await expect(page.locator(".usage-plan-card").last()).toContainText("Premium");
  await expect(page.locator(".usage-plan-card").last()).toContainText("Unlock Premium");
  await expect(page.locator(".usage-billing-schedule")).toHaveCount(0);
  await expect(page.locator(".usage-billing-locked-hint")).toHaveCount(0);
  await expect(page.locator(".usage-plan-card").last()).not.toContainText("Extended Pro");
  await page.getByRole("button", { name: "Unlock Premium" }).click();
  await expect(page.locator(".usage-billing-schedule")).toBeVisible();
  await expect(page.locator(".usage-billing-option")).toHaveCount(4);
  await expect(page.locator(".usage-billing-schedule")).toContainText("₦6,000");
  await expect(page.locator(".usage-billing-schedule")).toContainText("₦16,200");
  await expect(page.locator(".usage-billing-schedule")).toContainText("₦30,600");
  await expect(page.locator(".usage-billing-schedule")).toContainText("₦57,600");
  await expect(page.locator(".usage-plan-card")).toHaveCount(1);
  await expect(page.getByRole("button", { name: "Back to all plans" })).toBeVisible();
  await page.locator('[data-action="select-billing-currency"][data-currency="USD"]').click();
  await expect(page.locator(".usage-billing-option").first()).toContainText("US$7");
  await page.locator('[data-action="select-billing-period"][data-interval="year"]').click();
  await expect(page.getByRole("heading", { name: "Review your Premium order" })).toBeVisible();
  await expect(page.locator(".usage-checkout-summary")).toContainText("US$67.20");
  await expect(page.locator(".usage-checkout-summary")).toContainText("Annually");
  await expect(page.locator(".usage-payment-method")).toContainText("Paystack secure checkout");
  await expect(page.getByRole("button", { name: "Secure checkout coming soon" })).toBeDisabled();
});


test("academic Markdown tables render as semantic accessible tables", () => {
  const html = markdownToHtml([
    "# Examination paper",
    "",
    "| Question | Marks |",
    "| --- | ---: |",
    "| Explain data processing | 10 |",
    "| Compare batch and real-time processing | 15 |",
    "",
    "<script>alert('x')</script>",
  ].join("\n"));
  expect(html).toContain('<table class="markdown-table">');
  expect(html).toContain("<th scope=\"col\"");
  expect(html).toContain("<td");
  expect(html).toContain("Explain data processing");
  expect(html).not.toContain("<script>");
  expect(html).toContain("&lt;script&gt;");
});


test("AI device account binding is server-enforced and private", () => {
  const client = readFileSync("src/lib/ai.ts", "utf8");
  const edge = readFileSync("supabase/functions/lecturnex-ai/index.ts", "utf8");
  const migration = readFileSync("supabase/migrations/20261214202452_bind_ai_access_to_device_account.sql", "utf8");
  expect(client).toContain("lecturnex-ai-device-id-v1");
  expect(client).toContain("deviceId: getStableDeviceId()");
  expect(edge).toContain("claim_lecturnex_device");
  expect(edge).toContain("device_account_mismatch");
  expect(migration).toContain("alter table private.ai_device_bindings enable row level security");
  expect(migration).toContain("revoke all on table private.ai_device_bindings from public, anon, authenticated");

  const serviceRpcMigration = readFileSync("supabase/migrations/20261221094040_add_service_only_ai_guard_rpc_wrappers.sql", "utf8");
  const revokeRpcMigration = readFileSync("supabase/migrations/20261221094127_restrict_ai_guard_rpcs_to_service_role.sql", "utf8");
  expect(edge).toContain("function createServiceClient()");
  expect(edge).toContain('Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")');
  expect(edge).toContain('serviceDb.rpc("reserve_lecturnex_ai_request_for_user"');
  expect(edge).toContain("p_owner_user_id: user.id");
  expect(edge).toContain('serviceDb.rpc("finish_lecturnex_ai_request_for_user"');
  expect(serviceRpcMigration).toContain("request.jwt.claim.role");
  expect(serviceRpcMigration).toContain("to service_role");
  expect(revokeRpcMigration).toContain("revoke all on function public.reserve_lecturnex_ai_request");
  expect(revokeRpcMigration).toContain("drop function public.reserve_lecturnex_ai_request");
});


test("workspace capacity is plan-aware, visible and enforced by the server", () => {
  const capacityMigration = readFileSync("supabase/migrations/20261215162538_lecturnex_workspace_capacity_limits.sql", "utf8");
  const cleanupMigration = readFileSync("supabase/migrations/20261215163026_lecturnex_capacity_and_ai_guard_cleanup.sql", "utf8");
  const platformGuardMigration = readFileSync("supabase/migrations/20261215163514_lecturnex_free_database_capacity_guard.sql", "utf8");
  const idempotencyMigration = readFileSync("supabase/migrations/20261215163753_lecturnex_ai_idempotency_race_guard.sql", "utf8");
  const usage = readFileSync("src/lib/usage.ts", "utf8");
  const data = readFileSync("src/lib/data.ts", "utf8");
  const application = readFileSync("src/main.ts", "utf8");
  const usagePage = readFileSync("src/pages/usage.ts", "utf8");

  expect(capacityMigration).toContain("max_library_documents");
  expect(capacityMigration).toContain("when 'free' then 150");
  expect(capacityMigration).toContain("library_document_limit_reached");
  expect(capacityMigration).toContain("max_active_workflows");
  expect(capacityMigration).toContain("get_lecturnex_workspace_usage");
  expect(capacityMigration).toContain("security invoker");
  expect(cleanupMigration).toContain("interval '30 days'");
  expect(platformGuardMigration).toContain("419430400");
  expect(platformGuardMigration).toContain("platform_capacity_available");
  expect(idempotencyMigration).toContain("Recheck after acquiring the per-user lock");
  expect(usage).toContain("dailyCredits: 15");
  expect(usage).not.toContain("dailyCredits: 50");
  expect(readFileSync("supabase/functions/lecturnex-ai/index.ts", "utf8")).toContain("libraryOutputReserveBytes = 25_000");
  expect(usage).toContain('rpc("get_lecturnex_workspace_usage")');
  expect(data).toContain("listLibraryDocuments");
  expect(data).toContain("query.range(start, start + safeSize - 1)");
  expect(application).toContain('data-action="library-page-next"');
  expect(application).toContain("YOUR PRIVATE LIBRARY");
  expect(usagePage).toContain("Saved documents");
  expect(usagePage).toContain("Library storage");
  expect(usagePage).toContain("Active workflows");
});


test("guidance lives in Settings and uses distinct self-dismissing assistant cards", () => {
  const application = readFileSync("src/main.ts", "utf8");
  const styles = readFileSync("src/styles.css", "utf8");
  expect(application).toContain('class="settings-guidance-card" data-page="guide"');
  expect(application).not.toContain('class="icon-button help-center-button"');
  expect(application).toContain('class="settings-guidance-card" data-page="guide"');
  expect(application).toContain("}, 10000);");
  expect(application).toContain("contextHelpStartTimer");
  expect(application).toContain("contextHelpReady");
  expect(application).toContain("}, 2000);");
  expect(application).toContain("}, 10000);");
  expect(application).toContain("}, 2000);");
  expect(styles).toContain("welcomeStarFloat");
  expect(styles).toContain("animation-duration:10s");
  expect(styles).toContain("animation-duration:10s");
  expect(styles).toContain(".first-visit-welcome::after,.context-help-card::after");
  expect(styles).toContain("@keyframes guidanceAutoDismiss");
  expect(styles).toContain(".context-help-card,.first-visit-welcome{pointer-events:none}");
});

test("service-worker update shows a full-screen animated success hand-off", () => {
  const pwa = readFileSync("src/pwa.ts", "utf8");
  const styles = readFileSync("src/styles.css", "utf8");
  expect(pwa).toContain('class="lecturenex-update-later">Dismiss');
  expect(pwa).toContain("lecturenex:update-dismissed:");
  expect(pwa).toContain("currentReleaseId");
  expect(pwa).toContain("if (wasDismissed) { updatePromptPending = false; return; }");
  expect(pwa).toContain("Taking you to your workspace");
  expect(pwa).toContain('classList.add("is-leaving")');
  expect(styles).toContain(".lecturenex-update-success{position:fixed;inset:0");
  expect(styles).toContain("@keyframes updateCheckDraw");
});

test("official website and owner workspace entry are present in Settings and translated", () => {
  const application = readFileSync("src/main.ts", "utf8");
  const translations = readFileSync("src/lib/i18n.ts", "utf8");
  const migration = readFileSync("supabase/migrations/20261220150000_lecturnex_owner_admin_and_overview.sql", "utf8");
  expect(application).toContain('href="https://www.lecturenex.davoniumtech.com/"');
  expect(application).toContain('currentUser?.email?.toLowerCase() === "davoniumtech@gmail.com"');
  expect(application).toContain('data-page="admin"');
  expect(application).toContain('get_lecturnex_admin_overview');
  expect(translations).toContain("websiteSettingsTranslations");
  expect(migration).toContain("new.email_confirmed_at is not null");
  expect(migration).toContain("is_lecturnex_owner");
  expect(migration).toContain("revoke all on function public.get_lecturnex_admin_overview() from public, anon");
});

test("owner workspace and website settings have complete translated labels", () => {
  const requiredStrings = [
    "LECTURENEX website",
    "Explore the official product website and updates",
    "Visit the official LECTURENEX website",
    "Davonium Technologies owner workspace",
    "Private platform overview and lecturer feedback",
    "Owner workspace",
    "Platform activity and lecturer feedback, in one private place.",
    "Refresh data",
    "Registered accounts",
    "Courses created",
    "Saved academic documents",
    "AI generations",
    "AI generations · 7 days",
    "Active academic workflows",
    "LECTURER VOICE",
    "Feedback inbox",
    "submissions recorded",
    "awaiting review"
  ];
  for (const language of UI_LANGUAGES) {
    const missing = getMissingUiTranslations(requiredStrings, language.value);
    expect(missing, "Missing owner-workspace translations for " + language.value + ": " + missing.join(" | ")).toEqual([]);
  }
});

test("settings, support and privacy screens have translations for all interface languages", () => {
  const requiredStrings = [
    "Your identity, institution and teaching context.",
    "Choose a comfortable visual style and readable text size.",
    "Review your account, privacy information and sign-in controls.",
    "Understand what remains available when your connection is interrupted.",
    "Share feedback with the LECTURENEX team or get help using your academic workspace.",
    "Choose which LECTURENEX updates you receive and where they appear.",
    "Your name, institution, discipline and teaching context",
    "Credit balance, current plan and feature limits",
    "Theme, ten accent colours and readable text sizes",
    "Privacy notice, terms and account access",
    "Last-synced profile, courses, library and offline notes",
    "Send feedback or get help with LECTURENEX",
    "In-app alerts, browser push and notification preferences",
    "Support and feedback",
    "Notification preferences",
    "Choose the updates that matter to your academic work.",
    "In-app notifications",
    "Outside-app push notifications",
    "Billing and subscription",
    "Account and security",
    "Academic work",
    "Academic engagement reminders",
    "Product announcements",
    "Weekly digest",
    "Read privacy notice",
    "Read terms of service",
    "Cookies and browser storage",
    "Send feedback",
    "Feedback type",
    "Product feedback",
    "Report a problem",
    "Share your experience",
    "Plans or billing question",
    "How useful is LECTURENEX?",
    "Choose a rating",
    "Not useful yet",
    "Needs improvement",
    "Fair",
    "Very useful",
    "Excellent",
    "Subject",
    "A short description",
    "Your feedback",
    "What happened? What were you trying to do? What should we improve?",
    "Please do not include student names, confidential records, passwords or private examination material.",
    "Send feedback",
    "How to use LECTURENEX",
    "A simple guide to your academic workspace.",
    "Complete your academic profile.",
    "Create or open a course.",
    "Choose a task in Create.",
    "Select your generation language.",
    "Review every AI draft.",
    "Continue an academic workflow.",
    "Manage your library.",
    "Work offline when needed."
  ];
  for (const language of UI_LANGUAGES) {
    const missing = getMissingUiTranslations(requiredStrings, language.value);
    expect(missing, "Missing Settings translations for " + language.value + ": " + missing.join(" | ")).toEqual([]);
  }
});

test("Plans and AI usage screens have translations for every interface language", () => {
  const requiredStrings = [
    "Explore the academic workspace and build a consistent teaching workflow.",
    "For lecturers who prepare academic material regularly throughout the week.",
    "Every plan can use all six application-interface languages: English, Hausa, Arabic, Spanish, French and Chinese. Free AI generation is in English. Pro unlocks the other supported AI generation languages, including Yoruba and Igbo, across lesson plans, lecture notes, assessments and all other academic tasks.",
    "Can I upgrade to Pro now?",
    "AI credit usage",
    "successful generations used",
    "English AI generation",
    "All supported AI generation languages",
    "Free access is available now.",
    "Paid activation is not available yet.",
    "Compare Free and Pro together on one page.",
    "Review your credits, plan and workspace limits.",
    "Saved courses in your workspace.",
    "Maximum documents stored at one time; this does not reset.",
    "Approximate saved text and structured content, not PDF/PPT exports.",
    "Workflows currently in progress.",
    "Maximum questions in one generated paper.",
    "Presentation slides",
    "Maximum slides in one generated deck.",
    "The plan currently assigned to your account.",
    "Compare Free and Pro together. Scroll this page to review every feature and limit.",
    "Choose a question to read a focused answer.",
    "Account guidance and plan information.",
    "Usage has not synced",
    "Your full allowance is available",
    "Checking next unlock…",
    "credits remaining",
    "Next credit unlocks in",
    "Refresh allowance",
    "Each successful AI generation uses one credit. The allowance rolls over request by request.",
    "Account capacity limits are separate from your rolling AI credit allowance."
  ];
  for (const language of UI_LANGUAGES) {
    const missing = getMissingUiTranslations(requiredStrings, language.value);
    expect(missing, "Missing usage translations for " + language.value + ": " + missing.join(" | ")).toEqual([]);
  }
});


test("lecturer homepage and first-visit guidance are translated in all six interface languages", () => {
  const requiredStrings = [
    "Free", "Free PLAN", "Pro PLAN", "View your Free plan", "View your Pro plan",
    "Your academic work,", "in one place.", "Pick up where you left off or start something new.",
    "Active courses", "Courses you're teaching", "Saved documents", "Your growing academic library",
    "Academic discipline", "Not set", "Your workspace context", "YOUR TOOLS",
    "What would you like to work on?", "Build a complete teaching pack",
    "Research → lesson → notes → assessment → marking guide", "Plan a lesson",
    "Prepare lecture notes", "Create assessment", "YOUR ACTIVITY", "Recently saved",
    "View full library", "Your library is ready",
    "Documents you create will be saved here so you can return to them anytime.",
    "Create your first document", "YOUR ACADEMIC WORKSPACE",
    "A more confident way to teach starts here.",
    "Welcome to LECTURENEX — one focused workspace to prepare teaching, organise courses and keep your academic work moving.",
    "Create teaching materials", "Build lecture notes, lesson plans and assessments.",
    "Organise your courses", "Keep each course and its teaching work together.",
    "Return to your work", "Find and continue your saved academic documents.",
    "Work with confidence offline", "Keep on-device notes and synced work close.",
    "Short introduction · Closes automatically in 10 seconds", "Continue to workspace",
    "A QUICK TOUR", "OF 03", "Start from your dashboard",
    "Your homepage brings your courses, recent academic work and key actions together in one calm overview.",
    "Choose the work you need",
    "Use the action cards to prepare teaching materials, assessments and research support when you are ready.",
    "Your workspace, your pace",
    "Your saved library, courses and offline notes stay organised. Open Settings whenever you need help or want to revisit this guide.",
    "Skip the remaining tips", "Skip tour", "Homepage guidance",
    "Keep LECTURENEX close at hand",
    "Install the workspace on this device for a convenient app-like experience. You can keep using the browser either way.",
    "Install", "Not now"
  ];
  for (const language of UI_LANGUAGES) {
    const missing = getMissingUiTranslations(requiredStrings, language.value);
    expect(missing, "Missing homepage translations for " + language.value + ": " + missing.join(" | ")).toEqual([]);
  }
});

test("workspace release notifications can only be delivered to the verified owner", () => {
  const release = readFileSync("supabase/functions/lecturenex-release-notify/index.ts", "utf8");
  const push = readFileSync("supabase/functions/lecturenex-push/index.ts", "utf8");
  const workflow = readFileSync(".github/workflows/release-notifications.yml", "utf8");
  expect(release).toContain('const ownerEmail = "davoniumtech@gmail.com"');
  expect(release).toContain("user.email_confirmed_at");
  expect(release).toContain('user.app_metadata?.role === "admin"');
  expect(release).toContain("user.app_metadata?.is_lecturnex_owner === true");
  expect(release).toContain("ownerMatches.length !== 1");
  expect(release).not.toContain("users.push(");
  expect(release).not.toContain("lecturers: users.length");
  expect(push).toContain('if (eventName === "product_update")');
  expect(push).toContain('if (!isSystemCall) return reply({ error: "owner_only_notification" }, 403)');
  expect(push).toContain('(target.email || "").trim().toLowerCase() !== "davoniumtech@gmail.com"');
  expect(workflow).toContain("Notify verified owner");
});


test("notification details show the selected update and account changes clear notification state", () => {
  const application = readFileSync("src/main.ts", "utf8");
  const releaseNotifier = readFileSync("supabase/functions/lecturenex-release-notify/index.ts", "utf8");
  expect(application).toContain('escapeHtml(localizeNotificationTitle(selectedNotification.title))');
  expect(application).toContain('escapeHtml(localizeNotificationBody(selectedNotification.body))');
  expect(application).toContain('selectedNotification.action_url || APP_URL');
  expect(application).not.toContain('selectedNotification.category === "product"');
  expect(application).toContain("notificationRows = [];");
  expect(application).toContain("selectedNotificationId = null;");
  expect(application).toContain("notificationPreferences = { ...DEFAULT_NOTIFICATION_PREFERENCES };");
  expect(application).toContain('if (currentUser && page === "notifications") void loadNotificationPage();');
  expect(releaseNotifier).toContain('const ownerEmail = "davoniumtech@gmail.com";');
  expect(releaseNotifier).toContain("recipientCount: 1");
  expect(releaseNotifier).toContain("ownerOnly: true");
});


test("My Courses, Library, Offline Drafts, Settings and Notifications have six-language core coverage", () => {
  const requiredStrings = [
    "Your courses", "Each course has its own workspace for research, lesson plans, lecture notes and assessments.", "courses used on your current plan.", "STEP 1 OF 4", "STEP 2 OF 4", "STEP 3 OF 4", "STEP 4 OF 4", "STEP 1 OF 5", "STEP 2 OF 5", "STEP 3 OF 5", "STEP 4 OF 5", "STEP 5 OF 5", "research summary", "lesson plan", "lecture notes", "exam questions", "marking guide", "course outline", "presentation deck",
    "Course workspace not found", "Back to My Courses", "Add your first course", "Open course workspace",
    "SUGGESTED STARTING POINTS", "Everything you've saved", "Return to a teaching document or continue developing an idea.",
    "Search your saved work...", "Your library is empty", "Create your first document", "Saved to My Library",
    "Your offline space", "A private place for unfinished AI task forms and quick teaching notes you want to continue later.",
    "Save a task offline", "Keep quick notes", "Private local storage", "Capture an idea", "Save offline note",
    "Saved for later", "Nothing saved offline yet", "Settings", "Academic profile", "Appearance and accessibility",
    "Account and privacy", "Offline and device storage", "Support and feedback", "Notifications",
    "Billing and subscription", "Account and security", "Academic work", "Product announcements", "Weekly digest",
    "YOUR WORKSPACE UPDATES", "Important academic, account and service updates in one place.",
    "Mark all as read", "You are all caught up", "Manage notification preferences", "NOTIFICATION DETAILS",
    "LECTURENEX RELEASE NOTES", "RELEASE SUCCESSFULLY PUBLISHED", "What’s included in this update", "Open owner workspace",
    "Regional preferences", "About your academic work", "Optional, comma separated",
    "Keep a notification history inside your Lecturenex workspace.", "Receipts, payment updates and renewal reminders.",
    "Open the full LECTURENEX guidance centre",
    "Check accuracy, references, learning outcomes and assessment marks before using or sharing academic material.",
    "Private to your signed-in account", "A private Davonium Technologies owner workspace.",
    "A platform overview with account, course, document, AI and workflow metrics.",
    "A lecturer feedback inbox for reviewing submitted feedback.",
    "A direct link to the official LECTURENEX website in Settings.",
    "Improved owner access verification and interface translations for the new sections.",
    "Course teaching resources and academic work.",
    "Course pages",
    "Common courses in",
    "More document actions",
    "Document actions",
    "Turn this saved research into a structured lesson plan.",
    "Build from this course outline",
    "Use this outline to prepare a structured lesson plan.",
    "Continue your teaching workflow",
    "Expand this lesson plan into detailed lecture notes.",
    "Prepare an assessment",
    "Build assessment questions from these lecture notes.",
    "Complete the assessment",
    "Prepare a structured marking guide for this assessment.",
    "Library pages",
    "Academic task",
    "Task:",
    "Topic:",
    "Student level:",
    "Audience:",
    "Extra instructions:",
    "Saved locally as a recovery copy. Pasted source text is deliberately not stored in offline task backups.",
    "Offline draft pages",
    "Back to settings",
    "Your main academic field",
    "University or college",
    "Your teaching interests and academic focus",
    "Refresh this device",
    "Enable notifications on this device",
    "You are connected",
    "You are currently offline",
    "Read-only offline access is active. Sign in again when connected to sync changes.",
    "Your latest successful sync is stored on this device for offline reading.",
    "Lecturer account",
    "Delete notification",
    "Enable notifications",
    "credits",
    "Stay updated with LECTURENEX",
    "Get important updates about your academic work and account, even when this tab is closed.",
    "Show welcome card",
    "Show page tips again",
    "Welcome to LECTURENEX",
    "Your academic work is ready",
    "Payment confirmed",
    "Payment needs attention",
    "Your subscription was renewed",
    "Your subscription has expired",
    "Important account security update",
    "Keep growing with LECTURENEX Pro",
    "A gentle academic reminder",
    "Your weekly LECTURENEX digest",
    "LECTURENEX notification test",
    "Your academic workspace is ready. Start by setting up a course or preparing your next teaching resource.",
    "{document} has been generated and saved to My Library.",
    "Your {plan} payment has been confirmed.",
    "We could not confirm your {plan} payment. Please review your billing details.",
    "Your {plan} subscription has been renewed successfully.",
    "Your {plan} subscription has expired. Review Plans & Usage to choose what works for you.",
    "There has been an important change to your LECTURENEX account. Review your account if you do not recognise this activity.",
    "You have more room to do with LECTURENEX. Explore Pro to discover the advanced academic tools being prepared for lecturers.",
    "Your academic workspace is ready whenever you want to continue your teaching preparation.",
    "Here is your weekly academic workspace summary. Open LECTURENEX to review your recent work.",
    "There is a new LECTURENEX improvement to explore.",
    "Your notification centre is connected. This is a test message.",
    "Preparing your private offline space…"
  ];
  for (const language of UI_LANGUAGES) {
    const missing = getMissingUiTranslations(requiredStrings, language.value);
    expect(missing, "Missing workspace-page translations for " + language.value + ": " + missing.join(" | ")).toEqual([]);
  }
});

test("notification loaders discard stale account responses after an account switch", () => {
  const application = readFileSync("src/main.ts", "utf8");
  expect(application).toContain("const requestedUserId = currentUser?.id;");
  expect(application).toContain("const rows = await listNotifications(50);");
  expect(application).toContain("if (currentUser?.id !== requestedUserId) return;");
  expect(application).toContain("const preferences = await loadNotificationPreferences(userId);");
  expect(application).toContain("if (currentUser?.id !== userId) return;");
  expect(application).toContain("const latestCount = await unreadNotificationCount();");
  expect(application).toContain("if (currentUser?.id === requestedUserId) updateNotificationBell();");
  expect(application).toContain("const rememberedUserId = readRememberedUser()?.id ?? null;");
  expect(application).toContain("const previousIdentityId = previousUserId ?? rememberedUserId;");
  expect(application).toContain("releaseCurrentPushRegistration(previousIdentityId).finally(() =>");
  expect(application).toContain("if (previousIdentityId) void releaseCurrentPushRegistration(previousIdentityId);");
  expect(application).toContain("const releaseRegistration = signedOutId");
  expect(application).toContain("releaseCurrentPushRegistration(signedOutId).catch(() => undefined)");
  expect(application).not.toContain("await releaseCurrentPushRegistration(signedOutId)");
  const notificationModule = readFileSync("src/lib/notifications.ts", "utf8");
  expect(notificationModule).toContain("export async function releaseCurrentPushRegistration(previousUserId: string)");
  expect(notificationModule).toContain('body: { action: "release_device", previousUserId, clientDeviceId, fcmToken: token || null }');
  expect(notificationModule).toContain("BROWSER_DEVICE_ID_KEY");
});

test("Academic Automation is one integrated Premium workspace with protected specialist operations", () => {
  const application = readFileSync("src/main.ts", "utf8");
  const planPage = readFileSync("src/pages/usage.ts", "utf8");
  const styles = readFileSync("src/styles.css", "utf8");
  const translations = readFileSync("src/lib/i18n.ts", "utf8");
  const usage = readFileSync("src/lib/usage.ts", "utf8");

  expect(application).toContain('function proToolsHubView()');
  expect(application).toContain('id="academic-automation-task"');
  expect(application).toContain('data-action="start-academic-automation"');
  expect(application).toContain('hasProAccess ? "open-pro-tools" : "view-plans"');
  expect(application).not.toContain("toolEnabled");
  expect(application).toContain("Your plan allows up to ${maxQuestionCount} questions per paper.");
  expect(application).toContain('Academic Automation');
  expect(application).toContain('assessment_marking_studio');
  expect(application).toContain('course_alignment_checker');
  expect(application).toContain('course_to_class_workflow');
  expect(application).toContain('translateUiText("Marking and feedback",uiLanguage)');
  expect(application).toContain('translateUiText("Course alignment review",uiLanguage)');
  expect(application).toContain('translateUiText("Build a course-to-class teaching sequence",uiLanguage)');
  expect(application).not.toContain('class="create-specialist-tool-button"');
  expect(application).not.toContain('class="pro-tools-hub-card"');
  expect(application).toContain('function specialistTourMarkup(');
  expect(application).toContain('data-action="specialist-tour-next"');
  expect(application).toContain('data-action="specialist-tour-replay"');
  expect(application).toContain('target: "#studioMarkingRubric"');
  expect(application).toContain('target: "#studioCourseAssessment"');
  expect(application).toContain('target: "#source-document-panel-slot"');
  expect(application).toContain('proCourseWorkflowMode = true');
  expect(translations).toContain('Review each output before moving to the next stage of the teaching sequence.');
  expect(application).toContain('specialistTourTotalSteps - 1');
  expect(application).toContain('lecturenex:specialist-tour:v1:');
  expect(usage).toContain('rawPlanKey === "pro" || rawPlanKey === "extended_pro" ? "pro" : "free"');
  expect(application).toContain('plan.planKey === accountUsage.planKey');
  expect(application).toContain('data-action="clear-pro-tool"');
  expect(application).toContain('name="studioAssessmentBrief"');
  expect(application).toContain('name="studioMarkingRubric"');
  expect(application).toContain('name="studioStudentSubmission"');
  expect(application).toContain('name="studioCourseSpecification"');
  expect(application).toContain('name="studioCourseOutcomes"');
  expect(application).toContain('name="studioCourseTeaching"');
  expect(application).toContain('name="studioCourseAssessment"');
  expect(application).toContain('data.set("extraContext"');
  expect(application).toContain('!["assessment_marking_studio", "course_alignment_checker"].includes');
  expect(application).toContain('Course source materials are excluded from offline drafts; reports are saved privately.');
  expect(application).toContain('completedToolKey === "assessment_marking_studio"');
  expect(application).toContain('completedToolKey === "course_alignment_checker"');
  expect(application).toContain('notice = workflowPersistenceWarning || specialistToast');
  expect(application).toContain('generatedResultVisible = page === "create" && !completedToolKey;');
  expect(application).toContain('aria-live=');
  expect(planPage).not.toContain('data-action="launch-pro-tool"');
  expect(styles).toContain(".academic-automation-entry");
  expect(styles).toContain(".academic-automation-workspace");
  expect(styles).toContain(".export-format-option{position:relative;z-index:2;min-height:64px");
  expect(styles).toContain("bottom:calc(164px + env(safe-area-inset-bottom))");
  expect(application.indexOf('class="academic-automation-entry')).toBeLessThan(application.indexOf('<div class="create-heading">'));
  expect(styles).toContain(".specialist-tour-card");
  expect(translations).toContain("academicAutomationTranslations");
});

test("Current Pro subscribers can still view every billing period without losing workspace access", () => {
  const plans = readFileSync("src/pages/usage.ts", "utf8");
  expect(plans).toContain('data-action="usage-select-plan" data-plan="pro"');
  expect(plans).toContain('t("View billing options")');
  const application = readFileSync("src/main.ts", "utf8");
  expect(application).toContain("const hasResolvedPlan = accountUsage.available;");
  expect(application).toContain('translateUiText("Checking plan access…",uiLanguage)');
  expect(application).toContain("const maxQuestionCount = accountUsage.maxExamQuestions;");
  expect(application).toContain("const maxSlideCount = accountUsage.maxPresentationSlides;");
  expect(application).toContain("Until the account plan is confirmed, keep the safe Free limits in place.");
  expect(application).toContain('id="questionCount" name="questionCount" ${!hasResolvedPlan ? "disabled" : ""}');
  expect(application).toContain('id="slideCount" name="slideCount" ${!hasResolvedPlan ? "disabled" : ""}');
  expect(plans).toContain('t("Open workspace")');
  expect(plans).toContain('These are proposed prices for review. Secure checkout is not active yet.');
  expect(plans).toContain('{ key: "half_year", title: "Half-yearly"');
});

test("Offline draft backups are explicit, validated and merged locally", () => {
  const application = readFileSync("src/main.ts", "utf8");
  const offline = readFileSync("src/lib/offline.ts", "utf8");
  expect(application).toContain('data-action="export-offline-drafts"');
  expect(application).not.toContain('data-action="import-offline-drafts"');
  expect(application).not.toContain('id="offline-draft-import-file"');
  expect(application).toContain("createOfflineDraftBackup");
  expect(offline).toContain('product: "LECTURENEX"');
});

test("Offline drafts stay focused on recovery, local notes and clear privacy boundaries", () => {
  const application = readFileSync("src/main.ts", "utf8");
  const offline = readFileSync("src/lib/offline.ts", "utf8");
  const styles = readFileSync("src/styles.css", "utf8");
  expect(application).not.toContain('class="offline-purpose-grid"');
  expect(application).toContain('class="offline-info offline-recovery-info"');
  expect(application).toContain('data-action="resume-offline-task"');
  expect(application).toContain('data-action="download-offline"');
  expect(application).toContain('data-action="delete-offline"');
  expect(offline).toContain("MAX_DRAFTS = 100");
  expect(offline).toContain("MAX_CONTENT_LENGTH = 12000");
  expect(offline).toContain("if (timedOut) { request.result.close(); return; }");
  expect(styles).toContain(".offline-draft-actions{flex-direction:row");
});

test("Pro pricing expands only after selecting Pro and My Plan shows entitlement dates", () => {
  const plans = readFileSync("src/pages/usage.ts", "utf8");
  const usage = readFileSync("src/lib/usage.ts", "utf8");
  const application = readFileSync("src/main.ts", "utf8");
  expect(plans).toContain('data-action="usage-select-plan" data-plan="pro"');
  expect(plans).toContain('if (billingExpanded)');
  expect(plans).toContain('planCard(proPlan,accountUsage.planKey,icon,language,false)');
  expect(plans).toContain('data-action="usage-back-to-plans"');
  expect(plans).toContain('data-action="select-billing-period"');
  expect(plans).toContain('data-interval="${option.key}"');
  expect(plans).toContain('formatEntitlementDate(accountUsage.planEndsAt)');
  expect(plans).not.toContain('t("₦6,000 / month · US$7 / month. Checkout is not active yet.")');
  expect(usage).toContain('select("plan_key,status,starts_at,ends_at")');
  expect(usage).toContain('planEndsAt: entitlement?.ends_at || null');
  expect(usage).toContain('displayName: plan.plan_key === "pro" ? "Premium" : plan.display_name');
  expect(application).toContain('billingOptionsExpanded = true');
  expect(application).toContain('selectedBillingInterval = interval');
  expect(application).toContain('selectedBillingCurrency = currency');
  expect(plans).toContain('data-billing-currency-price');
  expect(plans).toContain('data-action="select-billing-currency"');
  expect(application).toContain('price.textContent = currency === "NGN"');
  expect(application).toContain('usageSection = "checkout";');
  expect(plans).toContain('section === "checkout"');
  expect(plans).toContain('Review your Premium order');
});

test("Free-plan upgrade reminder is local, dismissible, two-day spaced and auto-hides", () => {
  const application = readFileSync("src/main.ts", "utf8");
  const styles = readFileSync("src/styles.css", "utf8");
  expect(application).toContain('lecturenex:pro-upgrade-nudge-v1:${userId}');
  expect(application).toContain('48 * 60 * 60 * 1000');
  expect(application).toContain('}, 15000)');
  expect(application).toContain('data-action="dismiss-pro-nudge"');
  expect(application).toContain('data-action="upgrade-pro-nudge"');
  expect(application).toContain('page === "home" ? proUpgradeNudgeMarkup()');
  expect(application).toContain('lecturenex:welcome-card-v2:');
  expect(application).toContain('lecturenex:welcome-tour-v3:${currentUser.id}');
  expect(application).toContain('class="pro-upgrade-nudge-overlay"');
  expect(styles).toContain(".pro-upgrade-nudge-overlay{");
  expect(styles).toContain(".pro-upgrade-nudge{");
  expect(styles).toContain("@keyframes pro-nudge-gradient");
  expect(styles).toContain("@media(prefers-reduced-motion:reduce)");
});

test("Pro guided course-to-class workflow reuses the existing sequential course pipeline", () => {
  const application = readFileSync("src/main.ts", "utf8");
  const planPage = readFileSync("src/pages/usage.ts", "utf8");
  const workflowModule = readFileSync("src/lib/workflow.ts", "utf8");
  const workflowMigration = readFileSync("supabase/migrations/20261222072839_expand_academic_workflow_steps_for_teaching_sequence.sql", "utf8");
  expect(application).toContain('value="course_to_class_workflow"');
  expect(application).toContain('mode === "course_to_class_workflow"');
  expect(application).toContain('createTaskPreset = "course_outline"');
  expect(application).toContain('course_outline:{task:"lesson_plan"');
  expect(application).toContain('lesson_plan:{task:"lecture_notes"');
  expect(application).toContain('lecture_notes:{task:"presentation_deck"');
  expect(application).toContain('presentation_deck:{task:"exam_questions"');
  expect(application).toContain('exam_questions:{task:"marking_guide"');
  expect(application).toContain('step_key: initialStage');
  expect(application).toContain('current_stage: completedTask === "marking_guide" ? "completed" : completedTask');
  expect(workflowModule).toContain('course_outline: "lesson_plan"');
  expect(workflowModule).toContain('presentation_deck: "exam_questions"');
  expect(workflowMigration).toContain("'course_outline'");
  expect(workflowMigration).toContain("'presentation_deck'");
  expect(workflowMigration).toContain("step_order <= 7");
  const createMenu = application.slice(application.indexOf('const taskOptions:'), application.indexOf('function proToolsHubView'));
  const orderedTasks = ["course_outline", "lesson_plan", "lecture_notes", "presentation_deck", "exam_questions", "marking_guide", "research_summary"];
  const taskPositions = orderedTasks.map((task) => createMenu.indexOf('value: "' + task + '"'));
  expect(taskPositions.every((position) => position >= 0)).toBe(true);
  expect(taskPositions).toEqual([...taskPositions].sort((a, b) => a - b));
  const courseGroups = application.slice(application.indexOf('const groups = ['), application.indexOf('return `', application.indexOf('const groups = [')));
  const orderedCourseGroups = ["Course outline", "Lesson plans", "Lecture notes", "Presentations", "Assessments and marking", "Research briefs"];
  const groupPositions = orderedCourseGroups.map((label) => courseGroups.indexOf('title:"' + label));
  expect(groupPositions.every((position) => position >= 0)).toBe(true);
  expect(groupPositions).toEqual([...groupPositions].sort((a, b) => a - b));
  expect(planPage).toContain('Academic Automation');
  expect(planPage).toContain('data-action="${isCurrent ? "open-pro-tools" : "usage-select-plan"}"');
  expect(planPage).toContain('${isCurrent ? t("Open workspace") : t("Unlock Premium")}');
  expect(planPage).not.toContain('Assessment Marking Studio');
  expect(planPage).not.toContain('Course Alignment Checker');
  expect(planPage).not.toContain('Course-to-Class Workflow');
});

test("every release build versions the service worker cache to its exact commit", () => {
  const buildConfig = readFileSync("vite.config.ts", "utf8");
  const workflow = readFileSync(".github/workflows/ci.yml", "utf8");
  const serviceWorker = readFileSync("public/sw.js", "utf8");
  const pwa = readFileSync("src/pwa.ts", "utf8");
  expect(buildConfig).toContain("releaseCommitForWorker = commit");
  expect(buildConfig).toContain("writeBundle(outputOptions)");
  expect(buildConfig).toContain('lecturnex-shell-${releaseCommitForWorker}');
  expect(workflow).toContain("Service worker cache is not versioned to this exact release commit.");
  expect(serviceWorker).toContain('const CACHE_NAME = "lecturnex-shell-v21";');
  expect(pwa).toContain('document.addEventListener("visibilitychange", checkForUpdate)');
  expect(pwa).toContain('window.addEventListener("focus", checkForUpdate)');
  expect(pwa).toContain('window.setInterval(checkForUpdate, 60 * 60 * 1000)');
  expect(pwa).toContain('if (navigator.serviceWorker && import.meta.env.PROD)');
  expect(pwa).toContain('if (!registration || !registration.waiting');
});


test("Pro pricing offers one selected currency and keeps all four billing periods as separate cards", () => {
  const plans = readFileSync("src/pages/usage.ts", "utf8");
  const application = readFileSync("src/main.ts", "utf8");
  const styles = readFileSync("src/styles.css", "utf8");
  const translations = readFileSync("src/lib/i18n.ts", "utf8");
  expect(plans).toContain('data-action="select-billing-currency" data-currency="NGN"');
  expect(plans).toContain('data-action="select-billing-currency" data-currency="USD"');
  expect(plans).toContain('currency === "NGN" ? option.ngn : option.usd');
  expect(plans).toContain('aria-pressed="${currency === "NGN"}"');
  expect(application).toContain('selectedBillingCurrency: "NGN" | "USD" = "NGN"');
  expect(application).toContain('selectedBillingCurrency = currency');
  expect(styles).toContain(".usage-page .usage-billing-grid{grid-template-columns:repeat(2,minmax(0,1fr))");
  expect(translations).toContain('"Choose currency": "اختر العملة"');
});

test("Create exposes one compact Academic Automation entry without separate tool buttons", () => {
  const application = readFileSync("src/main.ts", "utf8");
  const styles = readFileSync("src/styles.css", "utf8");
  expect(application).toContain('function proToolsHubView()');
  expect(application).toContain('class="academic-automation-entry');
  expect(application).toContain('data-action="start-academic-automation"');
  expect(application).toContain('translateUiText("Academic Automation",uiLanguage)');
  expect(application).not.toContain('class="create-specialist-tool-button"');
  expect(application).not.toContain('class="pro-tools-hub-card"');
  expect(application).not.toContain('Your ${accountUsage.planKey === "pro" ? "Pro" : "Free"} plan includes up to');
  expect(application).not.toContain('background-generation-hint');
  expect(styles).toContain(".academic-automation-entry");
  expect(styles).toContain(".academic-automation-workspace");
});


test("Selecting Pro opens its own compact billing page and Free/Pro comparison stays separate", () => {
  const plans = readFileSync("src/pages/usage.ts", "utf8");
  const application = readFileSync("src/main.ts", "utf8");
  const styles = readFileSync("src/styles.css", "utf8");
  expect(plans).toContain('pageHeader(t("Choose your Premium plan")');
  expect(plans).toContain('planCard(proPlan,accountUsage.planKey,icon,language,false)');
  expect(plans).toContain('data-action="usage-back-to-plans"');
  expect(application).toContain('action === "usage-back-to-plans"');
  expect(styles).toContain(".usage-page .usage-billing-grid{grid-template-columns:repeat(2,minmax(0,1fr))");
});


test("feedback cards stay centred and export choices remain touch-operable", () => {
  const application = readFileSync("src/main.ts", "utf8");
  const styles = readFileSync("src/styles.css", "utf8");
  expect(application).toContain('data-action="export-slides"');
  expect(application).toContain('data-action="export-pdf"');
  expect(application).toContain('action === "export-slides" && exportTarget');
  expect(application).toContain('action === "export-pdf" && exportTarget');
  expect(styles).toContain("width:min(560px,calc(100vw - 36px)) !important");
  expect(styles).toContain("min-height:92px !important");
  expect(styles).toContain("transform:translate(-50%,-50%) !important");
  expect(styles).toContain("touch-action:manipulation !important");
});

test("Free AI allowance is three successful generations per rolling 24 hours", () => {
  const usage = readFileSync("src/lib/usage.ts", "utf8");
  const edge = readFileSync("supabase/functions/lecturnex-ai/index.ts", "utf8");
  expect(usage).toContain("dailyLimit: 3");
  expect(usage).toContain("dailyCredits: 15, maxExamQuestions: 100, maxPresentationSlides: 30");
  expect(usage).toContain('dailyCredits: 3');
  expect(edge).toContain("const DAILY_LIMIT = 3;");
});

test("Premium plan exposes the full released workspace capacity without locked question or slide options", () => {
  const usage = readFileSync("src/lib/usage.ts", "utf8");
  const application = readFileSync("src/main.ts", "utf8");
  const planPage = readFileSync("src/pages/usage.ts", "utf8");
  expect(usage).toContain('dailyCredits: 15, maxExamQuestions: 100, maxPresentationSlides: 30, maxCourses: 100, maxLibraryDocuments: 3000, maxLibraryBytes: 100 * 1024 * 1024, maxActiveWorkflows: 100');
  expect(application).toContain('const questionCountOptions = [3, 5, 10, 20, 30, 50, 75, 100]');
  expect(application).toContain('const slideCountOptions = [5, 8, 10, 15, 30]');
  expect(planPage).toContain('isCurrent ? "open-pro-tools" : "usage-select-plan"');
  expect(planPage).toContain('isCurrent ? t("Open workspace") : t("Unlock Premium")');
});

test("Premium plan Open Workspace button routes to the integrated Create workspace", () => {
  const application = readFileSync("src/main.ts", "utf8");
  const planPage = readFileSync("src/pages/usage.ts", "utf8");
  const openWorkspaceAction = application.slice(
    application.indexOf('action === "open-pro-tools"'),
    application.indexOf('action === "close-pro-tools"')
  );
  expect(planPage).toContain('isCurrent ? "open-pro-tools" : "usage-select-plan"');
  expect(planPage).toContain('isCurrent ? t("Open workspace") : t("Unlock Premium")');
  expect(openWorkspaceAction).toContain('page = "create"');
  expect(openWorkspaceAction).toContain('createProToolsHub = true');
});

test("Academic Automation remains visible to Free users and matches plan-card contrast in both themes", () => {
  const application = readFileSync("src/main.ts", "utf8");
  const styles = readFileSync("src/styles.css", "utf8");
  expect(application).toContain('class="academic-automation-entry ${!hasResolvedPlan ? "is-checking" : hasProAccess ? "is-unlocked" : "is-locked"}"');
  expect(application).toContain('data-action="${!hasResolvedPlan ? "" : hasProAccess ? "open-pro-tools" : "view-plans"}"');
  expect(application).toContain('translateUiText("Checking plan access…",uiLanguage)');
  expect(application).toContain('translateUiText("Premium · Locked",uiLanguage)');
  expect(styles).toContain(".academic-automation-entry.is-locked");
  expect(styles).toContain("background:var(--green-soft)");
  expect(styles).toContain("background:var(--blue-soft)");
});

test("Privacy sign-out is one-tap and does not wait for push cleanup", () => {
  const application = readFileSync("src/main.ts", "utf8");
  const start = application.indexOf('} else if (action === "signout") {');
  const end = application.indexOf('} else if (action === "open-course-modal") {', start);
  const signout = application.slice(start, end);
  expect(signout).toContain("button.disabled = true");
  expect(signout).toContain('await supabase.auth.signOut({ scope: "local" })');
  expect(signout).toContain("releaseCurrentPushRegistration(signedOutId).catch(() => undefined)");
  expect(signout).not.toContain("await releaseCurrentPushRegistration");
});

test("restored first-visit contextual tips are translated across all interface languages", () => {
  const required = [
    "A simple way to begin",
    "Choose one task to prepare, or add a course first if you prefer to organise your teaching by subject.",
    "Keep related work together",
    "Create a course with its title and optional course code. You can connect new teaching materials to it when you create them.",
    "Make the output fit its audience",
    "Choose Student Edition for student-facing material or Lecturer Edition for private teaching guidance. Review the result before sharing it.",
    "Your saved academic work",
    "Completed documents appear here. Search by title, open a document to edit it, or export a copy when you are ready.",
    "What works offline",
    "Quick notes and unfinished task settings stay on this device. AI generation and cloud changes need an internet connection.",
    "Your update history",
    "In-app notifications stay here. Browser push is optional and only starts after you choose Enable and grant permission.",
    "More help"
  ];
  for (const language of UI_LANGUAGES) {
    const missing = getMissingUiTranslations(required, language.value);
    expect(missing, "Missing restored welcome-tip translations for " + language.value + ": " + missing.join(" | ")).toEqual([]);
  }
});
