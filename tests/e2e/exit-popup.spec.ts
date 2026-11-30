import { expect, test, type Page } from "@playwright/test";

const coursePath = "/agentic-spring-boot-testing-course/";
const armDelayMillis = 5000;
const dayMillis = 24 * 60 * 60 * 1000;

async function openCoursePage(page: Page) {
  await page.goto(coursePath);
  await page.clock.runFor(armDelayMillis);
}

async function leaveThroughTop(page: Page) {
  await page.mouse.move(300, 300);
  await page.mouse.move(300, -10, { steps: 5 });
}

test.describe("exit intent popup on the course page", () => {
  test.beforeEach(async ({ page }) => {
    // Keep test visits out of the real analytics.
    await page.route(/analytics\.rieckpil\.de/, (route) => route.abort());
    await page.clock.install();
  });

  test("stays closed until the mouse leaves through the top", async ({ page }) => {
    await openCoursePage(page);
    await page.mouse.move(300, 300);
    await page.mouse.move(-10, 300, { steps: 5 });
    await expect(page.locator("[data-exit-popup]")).toBeHidden();

    await leaveThroughTop(page);
    await expect(page.locator("[data-exit-popup]")).toBeVisible();
  });

  test("sends a Matomo event when it is shown and when it is closed", async ({ page }) => {
    // matomo.js is blocked, so window._paq stays a plain list of the queued calls.
    const popupEvents = () =>
      page.evaluate(() => (window as any)._paq.filter((call: unknown[]) => call[1] === "ExitPopup"));
    const shownEvent = ["trackEvent", "ExitPopup", "Shown", "agentic-testing-skills-blueprint"];

    await openCoursePage(page);
    expect(await popupEvents()).toEqual([]);

    await leaveThroughTop(page);
    expect(await popupEvents()).toEqual([shownEvent]);

    await page.getByRole("button", { name: "Close" }).click();
    await expect.poll(popupEvents).toEqual([shownEvent, ["trackEvent", "ExitPopup", "Closed", "agentic-testing-skills-blueprint"]]);
  });

  test("stays closed when the visitor leaves right after the page load",async ({ page }) => {
    await page.goto(coursePath);
    await leaveThroughTop(page);
    await expect(page.locator("[data-exit-popup]")).toBeHidden();
  });

  test("closes with the X and shows again only after 7 days", async ({ page }) => {
    const popup = page.locator("[data-exit-popup]");
    await openCoursePage(page);
    await leaveThroughTop(page);
    await popup.getByRole("button", { name: "Close" }).click();
    await leaveThroughTop(page);
    await expect(popup).toBeHidden();

    await page.clock.fastForward(6 * dayMillis);
    await openCoursePage(page);
    await leaveThroughTop(page);
    await expect(popup).toBeHidden();

    await page.clock.fastForward(2 * dayMillis);
    await openCoursePage(page);
    await leaveThroughTop(page);
    await expect(popup).toBeVisible();
  });
});
