// Tests for the live webinar landing page of 17 December and its thank-you page.
// The Mailchimp JSONP request is mocked, nothing reaches the real audience.
// Runs against plain `hugo serve` (project "hugo").
import { test, expect } from "@playwright/test";

const leadPath = "/lp/agentic-testing-live-webinar/";
const thankYouPath = "/lp/agentic-testing-live-webinar/thank-you/";

test.describe("live webinar signup page", () => {
  test("has no site header or footer, but legal links", async ({ page }) => {
    await page.goto(leadPath);

    await expect(page.locator("header")).toHaveCount(0);
    await expect(page.locator("footer")).toHaveCount(0);
    await expect(page.locator('[data-lp="legal"] a')).toHaveText(["Imprint", "Privacy Policy"]);
  });

  test("shows the postponed notice instead of the signup form", async ({ page }) => {
    await page.goto(leadPath);

    await expect(page.locator("h1")).toContainText("Agentic Testing with Spring Boot");
    await expect(page.locator('[data-lp="postponed"]')).toContainText("The webinar has moved");
    await expect(page.locator('[data-lp="postponed"]')).toContainText("January 2027");
    await expect(page.locator('[data-lp="facts"]')).toContainText("New date soon");
    await expect(page.locator("#lead-signup-form")).toHaveCount(0);
    await expect(page.locator("#lead-signup-submit")).toHaveCount(0);
    await expect(page.locator('[data-lp="mobile-cta"]')).toHaveCount(0);
    await expect(page.locator('[data-lp="reasons"] > li')).toHaveCount(3);
    await expect(page.locator('[data-lp="agent-tools"] li')).toHaveText(["Claude Code", "Codex", "GitHub Copilot", "Cursor"]);
  });

  for (const [width, height] of [[1280, 720], [1440, 800], [1920, 1080]]) {
    test(`page needs no scroll at ${width}x${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto(leadPath);

      const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight);
      expect(pageHeight).toBeLessThanOrEqual(height);
      await expect(page.locator('[data-lp="postponed"]')).toBeInViewport();
    });
  }

  // Signup is disabled while the webinar is postponed (`postponed` in the page front matter).
  // Remove the block, set the new date and enable this test again.
  test.skip("sends only first name, email and tag to Mailchimp, then redirects", async ({ page }) => {
    const requestUrls: URL[] = [];
    await page.route("**/subscribe/post-json*", (route) => {
      const requestUrl = new URL(route.request().url());
      requestUrls.push(requestUrl);
      route.fulfill({
        contentType: "application/javascript",
        body: `${requestUrl.searchParams.get("c")}({"result":"success","msg":"Almost finished..."});`,
      });
    });
    await page.goto(leadPath);

    await expect(page.locator("#mce-COMPANY")).toHaveCount(0);
    await page.fill('input[name="FNAME"]', "Jane");
    await page.fill('input[name="EMAIL"]', "jane@example.com");
    await page.locator("#lead-signup-submit").click();

    await expect(page).toHaveURL(new RegExp(`${thankYouPath}$`));
    expect(requestUrls).toHaveLength(1);
    const params = requestUrls[0].searchParams;
    expect(params.get("FNAME")).toBe("Jane");
    expect(params.get("EMAIL")).toBe("jane@example.com");
    expect(params.get("tags")).toBe("1678496");
    expect(params.has("COMPANY")).toBe(false);
  });
});

test.describe("live webinar thank-you page", () => {
  test("explains double opt-in, invitation and reminders", async ({ page }) => {
    await page.goto(thankYouPath);

    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
    await expect(page.locator("h1")).toContainText("You are registered");
    const steps = page.locator('[data-lp="steps"] li');
    await expect(steps).toHaveCount(3);
    await expect(steps.nth(0)).toContainText("only if you are not on my newsletter");
    await expect(steps.nth(1)).toContainText("Zoom invite by email in the next 1-3 days");
    await expect(steps.nth(2)).toContainText("reminders");
  });
});
