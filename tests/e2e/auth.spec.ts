import { expect, test } from "@playwright/test";

const SUPABASE_HOST = "https://nldydufapvnnajmsbubb.supabase.co";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("lecturnex-launch-seen", "1");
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

  await name.click();
  await expect(name).toBeFocused();
  await name.fill("Test Lecturer");

  await email.click();
  await expect(email).toBeFocused();
  await email.fill("lecturer@example.test");

  await password.click();
  await expect(password).toBeFocused();
  await password.fill("SafeTestPassword123");

  await page.getByRole("button", { name: "Show password" }).click();
  await expect(password).toHaveAttribute("type", "text");
  await page.getByRole("button", { name: "Hide password" }).click();
  await expect(password).toHaveAttribute("type", "password");

  await terms.check();
  await expect(terms).toBeChecked();

  await page.locator(".terms-consent").getByRole("link", { name: "Read terms" }).click();
  await expect(page.getByRole("heading", { name: "Terms of use" })).toBeVisible();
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

test("sign-in fields and submit button respond to real clicks", async ({ page }) => {
  const email = page.getByLabel("Email address");
  const password = page.locator("#auth-password");

  await email.click();
  await expect(email).toBeFocused();
  await email.fill("lecturer@example.test");

  await password.click();
  await expect(password).toBeFocused();
  await password.fill("SafeTestPassword123");

  const responsePromise = page.waitForResponse((response) =>
    response.url().includes("/auth/v1/token") && response.request().method() === "POST"
  );
  await page.locator("#auth-form").getByRole("button", { name: /Sign in/ }).click();
  await responsePromise;
  await expect(page.locator("#auth-form-error")).toContainText("Browser test reached the sign-in request successfully.");
  await expect(email).toHaveValue("lecturer@example.test");
});

test("theme controls and privacy navigation respond to clicks", async ({ page }) => {
  await page.getByRole("button", { name: "Dark" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "System" }).click();

  await page.getByRole("link", { name: "Privacy" }).click();
  await expect(page.getByRole("heading", { name: "Privacy information" })).toBeVisible();
  await page.getByRole("button", { name: "Back" }).click();
  await expect(page.locator("#auth-form")).toBeVisible();
});
