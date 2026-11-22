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
      await route.fulfill({ status: 200, contentType: "application/json", body: "[]" });
      return;
    }

    await route.continue();
  });

  await page.goto("/");
  await expect(page.locator(".application-shell")).toBeVisible({ timeout: 15000 });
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
    await expect(page.getByRole("dialog")).toHaveCount(0);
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

  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.locator(".course-card h3")).toHaveText("Introduction to Political Science");

  const topButton = page.locator(".page-intro-row [data-action='open-course-modal']");
  await expect(topButton).toBeVisible();
  for (let attempt = 0; attempt < 2; attempt += 1) {
    await topButton.click();
    await expect(page.getByRole("dialog", { name: "Add a course" })).toBeVisible();
    await page.locator("#course-form").getByRole("button", { name: "Cancel" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
  }

  expect(pageErrors).toEqual([]);
});
