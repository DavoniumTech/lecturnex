import { expect, test } from "@playwright/test";

const SUPABASE_HOST = "https://nldydufapvnnajmsbubb.supabase.co";
const USER_ID = "8d5d04d2-1111-4e8c-9e6a-123456789abc";

function makeSession() {
  const now = Math.floor(Date.now() / 1000);
  const payload = btoa(JSON.stringify({
    sub: USER_ID,
    aud: "authenticated",
    role: "authenticated",
    exp: now + 3600,
    iat: now,
    email: "lecturer@example.test",
  })).replaceAll("=", "").replaceAll("+", "-").replaceAll("/", "_");

  return {
    access_token: `eyJhbGciOiJIUzI1NiJ9.${payload}.course-browser-test-signature`,
    token_type: "bearer",
    expires_in: 3600,
    expires_at: now + 3600,
    refresh_token: "course-browser-test-refresh-token",
    user: {
      id: USER_ID,
      aud: "authenticated",
      role: "authenticated",
      email: "lecturer@example.test",
      app_metadata: { provider: "email", providers: ["email"] },
      user_metadata: {},
      created_at: new Date().toISOString(),
    },
  };
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript((session) => {
    localStorage.setItem("lecturnex-launch-seen", "1");
    localStorage.setItem("lecturenex-cookie-consent-v1", JSON.stringify({
      necessary: true,
      analytics: false,
      savedAt: new Date().toISOString(),
    }));
    localStorage.setItem("sb-nldydufapvnnajmsbubb-auth-token", JSON.stringify(session));
  }, makeSession());

  let savedCourse: Record<string, unknown> | null = null;
  let savedDocument: Record<string, unknown> | null = null;
  const profile = {
    id: USER_ID,
    full_name: "Test Lecturer",
    preferred_name: "Lecturer",
    greeting_title: null,
    highest_qualification: "PhD",
    institution_name: "Test University",
    faculty_name: "Faculty of Arts",
    department_name: "Political Science",
    academic_rank: "Lecturer I",
    primary_discipline: "Political Science",
    secondary_disciplines: [],
    teaching_levels: ["Undergraduate — Year 2"],
    primary_use_cases: ["course_management"],
    biography: null,
    country: "Nigeria",
    time_zone: "Africa/Lagos",
    preferred_language: "en",
    onboarding_completed: true,
    preferences: {},
  };

  await page.route(`${SUPABASE_HOST}/rest/v1/**`, async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    const resource = url.pathname.split("/").pop();

    if (resource === "profiles" && request.method() === "GET") {
      const accept = request.headers()["accept"] || "";
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(accept.includes("application/vnd.pgrst.object+json") ? profile : [profile]),
      });
      return;
    }

    if (resource === "courses" && request.method() === "GET") {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(savedCourse ? [savedCourse] : []),
      });
      return;
    }

    if (resource === "courses" && request.method() === "POST") {
      savedCourse = {
        id: "ca500000-1111-4abc-8def-123456789abc",
        is_active: true,
        created_at: new Date().toISOString(),
        ...(request.postDataJSON() as Record<string, unknown>),
      };
      await route.fulfill({
        status: 201,
        contentType: "application/vnd.pgrst.object+json",
        body: JSON.stringify(savedCourse),
      });
      return;
    }

    if (resource === "generated_documents" && request.method() === "GET") {
      const accept = request.headers()["accept"] || "";
      const payload = accept.includes("application/vnd.pgrst.object+json")
        ? (savedDocument || {})
        : (savedDocument ? [savedDocument] : []);
      await route.fulfill({ status: 200, contentType: accept.includes("application/vnd.pgrst.object+json") ? "application/vnd.pgrst.object+json" : "application/json", body: JSON.stringify(payload) });
      return;
    }

    if (resource === "ai_background_jobs" && request.method() === "GET") {
      const accept = request.headers()["accept"] || "";
      const job = { status: "completed", document_id: "d0c00000-1111-4abc-8def-123456789abc", safe_error_code: null };
      await route.fulfill({ status: 200, contentType: accept.includes("application/vnd.pgrst.object+json") ? "application/vnd.pgrst.object+json" : "application/json", body: JSON.stringify(accept.includes("application/vnd.pgrst.object+json") ? job : [job]) });
      return;
    }

    if (resource === "user_plan_entitlements" && request.method() === "GET") {
      await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ owner_user_id: USER_ID, plan_key: "free", status: "active", ends_at: null }) });
      return;
    }

    if (resource === "get_lecturenex_workspace_usage" && request.method() === "POST") {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          library: { used: 0, limit: 150, bytes_used: 0, bytes_limit: 10485760 },
          courses: { used: 0, limit: 5 },
          active_workflows: { used: 0, limit: 3 },
        }),
      });
      return;
    }

    if (resource === "ai_generation_events" && ["GET", "HEAD"].includes(request.method())) {
      const rows = [
        { created_at: new Date(Date.now() - 60 * 60 * 1000).toISOString() },
        { created_at: new Date(Date.now() - 30 * 60 * 1000).toISOString() },
      ];
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        headers: { "content-range": "0-1/2" },
        body: request.method() === "HEAD" ? "" : JSON.stringify(rows),
      });
      return;
    }

    if (resource === "lecturnex_plan_catalog" && request.method() === "GET") {
      const plans = [
        { plan_key: "free", display_name: "Free", daily_ai_credits: 3, max_exam_questions: 5, max_presentation_slides: 5, max_courses: 5, enabled: true },
        { plan_key: "pro", display_name: "Pro", daily_ai_credits: 15, max_exam_questions: 100, max_presentation_slides: 30, max_courses: 100, max_library_documents: 3000, max_library_bytes: 104857600, max_active_workflows: 100, enabled: true },
        { plan_key: "extended_pro", display_name: "Extended Pro", daily_ai_credits: 100, max_exam_questions: 100, max_presentation_slides: 30, max_courses: 100, enabled: true },
      ];
      const selectedPlan = url.searchParams.get("plan_key")?.replace("eq.", "") || "free";
      await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(plans.filter((plan) => plan.plan_key === selectedPlan)) });
      return;
    }

    if (["academic_workflows", "academic_workflow_steps"].includes(resource || "") && request.method() === "GET") {
      await route.fulfill({ status: 200, contentType: "application/json", body: "[]" });
      return;
    }

    if (resource === "lecturer_feedback" && request.method() === "POST") {
      await route.fulfill({ status: 201, contentType: "application/json", body: "[]" });
      return;
    }

    await route.continue();
  });

  await page.route(`${SUPABASE_HOST}/functions/v1/lecturenex-ai-background`, async (route) => {
    if (route.request().method() === "OPTIONS") {
      await route.fulfill({
        status: 200,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
        },
        body: "ok",
      });
      return;
    }
    if (route.request().method() !== "POST") return route.continue();
    savedDocument = {
      id: "d0c00000-1111-4abc-8def-123456789abc",
      title: "Foundations of Political Theory",
      document_type: "lecture_notes",
      content_markdown: "# Foundations of Political Theory\\n\\nA saved background-generation test document.",
      structured_content: {},
      status: "complete",
      created_at: new Date().toISOString(),
    };
    await route.fulfill({
      status: 202,
      contentType: "application/json",
      body: JSON.stringify({ success: true, jobId: "b0c00000-1111-4abc-8def-123456789abc", status: "queued" }),
    });
  });

  await page.goto("/");
  await expect(page.locator(".application-shell")).toBeVisible({ timeout: 15000 });
  const showcaseClose = page.locator(".premium-showcase-close");
  if (await showcaseClose.isVisible().catch(() => false)) await showcaseClose.click();
  await page.locator('[data-page="courses"]:visible').first().click();
  await expect(page.getByRole("heading", { name: "Your courses" })).toBeVisible();
});

test("the centre Add a course button opens a real modal instead of navigating to a fake page", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  const centreButton = page.locator(".empty-state [data-action='open-course-modal']");
  await expect(centreButton).toBeVisible();
  await expect(centreButton).not.toHaveAttribute("data-page", "open-course-modal");
  await centreButton.click();

  await expect(page.getByRole("dialog", { name: "Add a course" })).toBeVisible();
  await expect(page.locator("#course-form")).toBeVisible();
  await expect(page).not.toHaveURL(/#open-course-modal/);
  expect(pageErrors).toEqual([]);
});

test("both Add a course buttons can repeatedly open and close the form, then save a course", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  const centreButton = page.locator(".empty-state [data-action='open-course-modal']");
  for (let attempt = 0; attempt < 3; attempt += 1) {
    await centreButton.click();
    await expect(page.getByRole("dialog", { name: "Add a course" })).toBeVisible();
    await page.locator("#course-form").getByRole("button", { name: "Cancel" }).click();
    await expect(page.getByRole("dialog", { name: "Add a course" })).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "Your courses" })).toBeVisible();
  }

  await centreButton.click();
  await page.locator("#course-title").fill("Introduction to Political Science");
  await page.locator("#course-level").selectOption({ label: "Undergraduate — Year 2" });

  const createResponse = page.waitForResponse((response) =>
    response.url().includes("/rest/v1/courses") &&
    response.request().method() === "POST"
  );
  await page.locator("#course-form").getByRole("button", { name: "Create course" }).click();
  await createResponse;

  await expect(page.getByRole("dialog", { name: "Add a course" })).toHaveCount(0);
  await expect(page.locator(".course-card h3")).toHaveText("Introduction to Political Science");

  const topButton = page.locator(".page-intro-row [data-action='open-course-modal']");
  await expect(topButton).toBeVisible();
  for (let attempt = 0; attempt < 2; attempt += 1) {
    await topButton.click();
    await expect(page.getByRole("dialog", { name: "Add a course" })).toBeVisible();
    await page.locator("#course-form").getByRole("button", { name: "Cancel" }).click();
    await expect(page.getByRole("dialog", { name: "Add a course" })).toHaveCount(0);
  }

  expect(pageErrors).toEqual([]);
});


test("offline task drafts survive reload and can be resumed with validated backup controls", async ({ page }) => {
  test.setTimeout(45_000);
  await page.locator('[data-page="create"]:visible').first().click();
  await expect(page.locator("#generate-form")).toBeVisible();
  await page.locator("#taskType").selectOption("research_summary");
  await page.locator("#topic").fill("Comparative public policy");
  await page.waitForTimeout(150);
  await expect(page.locator("#taskType")).toHaveValue("research_summary");
  await expect(page.locator("#research-fields")).toBeVisible();
  await page.locator("#academicLevel").selectOption({ label: "Undergraduate — Year 2" });
  await page.locator("#depth").selectOption("detailed");
  await page.locator("#targetAudience").fill("Second-year political science students");
  await page.locator("#extraContext").fill("Compare two African policy examples.");
  await page.locator("#preferredLanguage").selectOption("en");
  await page.locator("#sourceText").fill("Confidential pasted material must not be stored in the offline task backup.");

  await page.locator('[data-action="save-offline-task"]').click();
  await expect(page.locator(".notice")).toContainText("can be resumed later");

  await page.locator('[data-page="offline"]:visible').first().click();
  const taskCard = page.locator(".offline-draft-card").filter({ hasText: "Comparative public policy" });
  await expect(taskCard).toBeVisible();
  await expect(taskCard.getByRole("button", { name: "Resume task" })).toBeVisible();

  await page.reload();
  await expect(page.locator(".application-shell")).toBeVisible({ timeout: 15000 });
  await page.locator('[data-page="offline"]:visible').first().click();
  const persistedTask = page.locator(".offline-draft-card").filter({ hasText: "Comparative public policy" });
  await expect(persistedTask).toBeVisible();

  await expect(page.getByRole("button", { name: /Export drafts/ })).toHaveCount(1);
  await expect(page.getByRole("button", { name: /Import drafts/ })).toHaveCount(0);
  await expect(page.locator("#offline-draft-import-file")).toHaveCount(0);

  await page.locator(".offline-draft-card").getByRole("button", { name: "Resume task" }).click();
  await expect(page.locator("#generate-form")).toBeVisible();
  await expect(page.locator("#taskType")).toHaveValue("research_summary");
  await expect(page.locator("#topic")).toHaveValue("Comparative public policy");
  await expect(page.locator("#academicLevel")).toHaveValue("Undergraduate — Year 2");
  await expect(page.locator("#depth")).toHaveValue("detailed");
  await expect(page.locator("#targetAudience")).toHaveValue("Second-year political science students");
  await expect(page.locator("#extraContext")).toHaveValue("Compare two African policy examples.");
  await expect(page.locator("#preferredLanguage")).toHaveValue("en");
  await expect(page.locator("#sourceText")).toHaveValue("");
});

test("exam learning outcomes and cognitive focus survive offline save and resume", async ({ page }) => {
  test.setTimeout(60000);
  await page.locator('[data-page="create"]:visible').first().click();
  await page.locator("#taskType").selectOption("exam_questions");
  await page.waitForTimeout(150);
  await expect(page.locator("#taskType")).toHaveValue("exam_questions");
  await expect(page.locator("#exam-fields")).toBeVisible();
  await page.locator("#exam-fields .create-advanced-options > summary").click();
  await expect(page.locator("#learningOutcomes")).toBeVisible();
  await page.locator("#topic").fill("Introduction to public policy");
  await page.locator("#academicLevel").selectOption({ label: "Undergraduate — Year 2" });
  await page.locator("#learningOutcomes").fill("LO1: Explain the main public policy cycle.\\nLO2: Analyse how institutions affect policy outcomes.");
  await page.locator("#bloomFocus").selectOption("apply_analyse");
  await page.locator('[data-action="save-offline-task"]').click();
  await expect(page.locator(".notice")).toContainText("can be resumed later");
  await page.locator('[data-page="offline"]:visible').first().click();
  const task = page.locator(".offline-draft-card").filter({ hasText: "Introduction to public policy" });
  await expect(task).toBeVisible();
  await task.getByRole("button", { name: "Resume task" }).click();
  await expect(page.locator("#generate-form")).toBeVisible();
  await expect(page.locator("#taskType")).toHaveValue("exam_questions");
  await expect(page.locator("#learningOutcomes")).toHaveValue("LO1: Explain the main public policy cycle.\\nLO2: Analyse how institutions affect policy outcomes.");
  await expect(page.locator("#bloomFocus")).toHaveValue("apply_analyse");
});

test("exam setup respects the plan question cap and lets the lecturer set total marks", async ({ page }) => {
  await page.locator('[data-page="home"]:visible').first().click();
  await expect(page.getByRole("button", { name: "View AI credits" })).toBeVisible();
  await page.locator('[data-page="create"]:visible').first().click();
  await page.locator("#taskType").selectOption("exam_questions");
  await expect(page.locator("#exam-fields")).toBeVisible();
  await expect(page.locator("#questionCount option").last()).toHaveAttribute("value", "100");
  await expect(page.locator("#questionCount option[value='5']")).toBeEnabled();
  await expect(page.locator("#questionCount option[value='10']")).toBeDisabled();
  await expect(page.locator("#questionCount option[value='20']")).toBeDisabled();
  await expect(page.locator("#questionCount option[value='100']")).toContainText("🔒");
  await expect(page.locator("#totalMarks")).toHaveValue("100");
  await page.locator("#totalMarks").fill("80");
  await expect(page.locator("#totalMarks")).toHaveValue("80");
});

test("Free plan keeps larger presentation sizes visible with Pro locks", async ({ page }) => {
  await page.locator('[data-page="create"]:visible').first().click();
  await page.locator("#taskType").selectOption("presentation_deck");
  await page.waitForTimeout(150);
  await expect(page.locator("#taskType")).toHaveValue("presentation_deck");
  await expect(page.locator("#presentation-fields")).toBeVisible();
  await expect(page.locator("#slideCount option[value='5']")).toBeEnabled();
  for (const size of ["8", "10", "15", "30"]) {
    const option = page.locator(`#slideCount option[value="${size}"]`);
    await expect(option).toBeDisabled();
    await expect(option).toContainText("🔒");
  }
});

test("workspace navigation uses separate app screens without document-level scrolling", async ({ page }) => {
  const layout = await page.evaluate(() => {
    const shell = document.querySelector(".application-shell");
    const column = document.querySelector(".main-column");
    const content = document.querySelector(".page-content");
    const nav = document.querySelector(".mobile-nav");
    return {
      viewportHeight: window.innerHeight,
      shellHeight: shell?.getBoundingClientRect().height ?? 0,
      columnHeight: column?.getBoundingClientRect().height ?? 0,
      contentOverflowY: content ? getComputedStyle(content).overflowY : "",
      documentHeight: document.documentElement.scrollHeight,
      mobileNavPosition: nav ? getComputedStyle(nav).position : "",
    };
  });
  expect(Math.abs(layout.shellHeight - layout.viewportHeight)).toBeLessThanOrEqual(2);
  expect(Math.abs(layout.columnHeight - layout.viewportHeight)).toBeLessThanOrEqual(2);
  expect(layout.contentOverflowY).toBe("auto");
  expect(layout.documentHeight).toBeLessThanOrEqual(layout.viewportHeight + 2);
  if (page.viewportSize()!.width <= 820) expect(layout.mobileNavPosition).toBe("fixed");

  await page.locator('[data-page="home"]:visible').first().click();
  await expect(page.getByRole("heading", { name: /Your academic work/ })).toBeVisible();
  await page.locator('[data-page="create"]:visible').first().click();
  await expect(page.getByRole("heading", { name: "What are you working on?" })).toBeVisible();
  await page.locator('[data-page="library"]:visible').first().click();
  await expect(page.getByRole("heading", { name: "Everything you've saved" })).toBeVisible();
  await page.locator('[data-page="settings"]:visible').first().click();
  await expect(page.locator(".settings-home")).toBeVisible();
});

test("AI generation is submitted as a background job and the saved result is recovered from its job record", async ({ page }) => {
  test.setTimeout(45_000);
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  await page.locator('[data-page="create"]:visible').first().click();
  await expect(page.locator("#generate-form")).toBeVisible();
  await page.locator("#taskType").selectOption("lecture_notes");
  await page.locator("#topic").fill("Foundations of Political Theory");
  await page.locator("#academicLevel").selectOption({ label: "Undergraduate — Year 2" });
  await page.locator("#targetAudience").fill("Second-year political science students");

  const accepted = page.waitForResponse((response) =>
    response.url().includes("/functions/v1/lecturenex-ai-background") && response.status() === 202
  );
  await page.locator("#generate-form").getByRole("button", { name: /Generate academic work/ }).click();
  await accepted;

  // Leave the Create page while the server job is still being polled.
  await page.locator('[data-page="courses"]:visible').first().click();
  await expect(page.getByRole("heading", { name: "Your courses" })).toBeVisible();
  await page.waitForTimeout(2500);
  await page.locator('[data-page="library"]:visible').first().click();
  await expect(page.getByText("Foundations of Political Theory", { exact: true })).toBeVisible({ timeout: 15_000 });
  expect(pageErrors).toEqual([]);
});
