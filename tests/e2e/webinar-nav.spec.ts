// Tests for the temporary webinar entry in the main navbar (params.webinarNav).
import { test, expect } from "@playwright/test";

const webinarEnd = new Date("2026-12-17T17:00:00Z");
const webinarPath = "/lp/agentic-testing-live-webinar/";

test.describe("webinar navbar entry", () => {
  // After the webinar, a new Hugo build does not render the entry anymore.
  test.skip(Date.now() >= webinarEnd.getTime(), "the webinar is over");

  test("is the last desktop navbar link and fits at 1280px", async ({ page }) => {
    await page.clock.setFixedTime(new Date(webinarEnd.getTime() - 1000));
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/about/");

    const webinarLink = page.locator("#navbar [data-webinar-nav]:visible");
    await expect(webinarLink).toContainText("Webinar");
    await expect(webinarLink).toContainText("17 Dec");
    await expect(webinarLink).toHaveAttribute("href", new RegExp(`${webinarPath}$`));
    expect(await webinarLink.evaluate((element) => element.nextElementSibling)).toBeNull();
    const hasHorizontalScroll = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasHorizontalScroll).toBe(false);
  });

  test("is part of the mobile menu", async ({ page }) => {
    await page.clock.setFixedTime(new Date(webinarEnd.getTime() - 1000));
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/about/");
    await page.locator("#mobile-menu-button").click();

    await expect(page.locator("#mobile-menu [data-webinar-nav]")).toBeVisible();
  });

  test("disappears when the webinar is over, also without a new build", async ({ page }) => {
    await page.clock.setFixedTime(webinarEnd);
    await page.goto("/about/");

    await expect(page.locator("[data-webinar-nav]")).toHaveCount(0);
  });
});
