// End-to-end tests for PPP pricing against plain `hugo serve`. The edge function is
// faked with page.route(), so every response shape (discount, no discount, errors,
// timeouts, malformed data) is under test control.
import { test, expect, type Page, type Route } from "@playwright/test";

const coursePath = "/agentic-spring-boot-testing-course/";
// The Course and Bundle editions carry the PPP contract; Team is sold at a fixed price.
const productKeys = ["course_edition", "bundle_edition"] as const;
const basePrices: Record<(typeof productKeys)[number], number> = { course_edition: 329, bundle_edition: 490 };

// Prices as the page formats them: whole amounts without decimals, others with cents.
function formatPrice(basePrice: number, discountPercentage: number): string {
  const cents = Math.round((basePrice * (100 - discountPercentage)) / 100 * 100);
  return cents % 100 === 0 ? String(cents / 100) : (cents / 100).toFixed(2);
}

const tier4India = { country: "IN", countryName: "India", tier: 4, discountPercentage: 70, couponCode: "T70" };
const tier1Germany = { country: "DE", countryName: "Germany", tier: 1, discountPercentage: 0, couponCode: null };

type FakeOptions = { status?: number; delayMs?: number; abort?: boolean };

async function fakePppEndpoint(page: Page, body: unknown, options: FakeOptions = {}): Promise<string[]> {
  const requestedUrls: string[] = [];
  await page.route("**/api/ppp*", async (route: Route) => {
    requestedUrls.push(route.request().url());
    if (options.abort) {
      await route.abort("failed");
      return;
    }
    if (options.delayMs) {
      await new Promise((resolve) => setTimeout(resolve, options.delayMs));
    }
    try {
      await route.fulfill({
        status: options.status ?? 200,
        contentType: "application/json",
        body: JSON.stringify(body),
      });
    } catch {
      // The browser may already have aborted the request (timeout test).
    }
  });
  return requestedUrls;
}

// The banner shows only once the visitor scrolls (see ppp-pricing.js).
async function scrollDown(page: Page) {
  await page.evaluate(() => window.scrollTo(0, 400));
}

function collectPageErrors(page: Page): Error[] {
  const pageErrors: Error[] = [];
  page.on("pageerror", (error) => pageErrors.push(error));
  return pageErrors;
}

async function expectBasePricing(page: Page) {
  for (const productKey of productKeys) {
    const productCard = page.locator(`[data-ppp-product="${productKey}"]`);
    await expect(productCard.locator("[data-ppp-price]")).toHaveText(`${basePrices[productKey]}€`);
    await expect(productCard.locator("[data-ppp-original-price]")).toBeHidden();
    await expect(productCard.locator("[data-ppp-cta]")).toHaveAttribute(
      "href",
      `https://www.copecart.com/products/pid-${productKey}/checkout?locale=en`,
    );
  }
  await expect(page.locator("[data-ppp-note]")).toBeHidden();
  await expect(page.locator("[data-ppp-banner]")).toBeHidden();
  await expectTeamEditionUntouched(page);
}

async function expectTeamEditionUntouched(page: Page) {
  const teamCard = page.locator('[data-product="team_edition"]');
  await expect(teamCard).toHaveCount(1);
  await expect(teamCard).not.toHaveAttribute("data-ppp-product", /.*/);
  await expect(teamCard.locator("[data-product-price]")).toHaveText("2,990€");
  // No checkout until the 5-seat CopeCart product exists: the button books a team call.
  await expect(teamCard.locator("[data-product-cta]")).toHaveAttribute("href", /cal\.com\/pragmatech/);
}

test.describe("PPP pricing on the course landing page", () => {
  test("applies a tier 4 discount to prices, links, note and banner", async ({ page }) => {
    const pageErrors = collectPageErrors(page);
    await fakePppEndpoint(page, tier4India);
    await page.goto(coursePath);

    for (const productKey of productKeys) {
      const productCard = page.locator(`[data-ppp-product="${productKey}"]`);
      await expect(productCard.locator("[data-ppp-price]")).toHaveText(`${formatPrice(basePrices[productKey], 70)}€`);
      await expect(productCard.locator("[data-ppp-original-price]")).toBeVisible();
      await expect(productCard.locator("[data-ppp-original-price]")).toHaveText(`${basePrices[productKey]}€`);
      await expect(productCard.locator("[data-ppp-cta]")).toHaveAttribute(
        "href",
        `https://www.copecart.com/products/pid-${productKey}/checkout?locale=en&promocode=T70`,
      );
    }

    const note = page.locator("[data-ppp-note]");
    await expect(note).toBeVisible();
    await expect(note.locator("[data-ppp-discount-percentage]")).toHaveText("70");
    await expect(note.locator("[data-ppp-country-name]")).toHaveText("India");
    await expect(note.locator("[data-ppp-coupon-code]")).toHaveText("T70");
    await expect(note.locator("[data-ppp-flag]")).toHaveText("\u{1F1EE}\u{1F1F3}");

    const banner = page.locator("[data-ppp-banner]");
    await scrollDown(page);
    await expect(banner).toBeVisible();
    await expect(banner).toContainText("It looks like you are from India");
    await expect(banner.locator("[data-ppp-coupon-code]")).toHaveText("T70");

    // The Team edition is never discounted.
    await expectTeamEditionUntouched(page);
    expect(pageErrors).toEqual([]);
  });

  test("keeps base prices for tier 1", async ({ page }) => {
    await fakePppEndpoint(page, tier1Germany);
    await page.goto(coursePath);
    await expectBasePricing(page);
  });

  test("keeps base prices when the endpoint returns 500", async ({ page }) => {
    const pageErrors = collectPageErrors(page);
    await fakePppEndpoint(page, { error: "boom" }, { status: 500 });
    await page.goto(coursePath);
    await expectBasePricing(page);
    expect(pageErrors).toEqual([]);
  });

  test("keeps base prices when the request fails", async ({ page }) => {
    const pageErrors = collectPageErrors(page);
    await fakePppEndpoint(page, null, { abort: true });
    await page.goto(coursePath);
    await expectBasePricing(page);
    expect(pageErrors).toEqual([]);
  });

  test("keeps base prices when the endpoint is slower than the 3 s timeout", async ({ page }) => {
    const pageErrors = collectPageErrors(page);
    await fakePppEndpoint(page, tier4India, { delayMs: 4500 });
    await page.goto(coursePath);
    await expect(page.locator("[data-ppp-price-spinner]").first()).toBeVisible();
    await page.waitForTimeout(5000);
    await expect(page.locator("[data-ppp-price-spinner]").first()).toBeHidden();
    await expectBasePricing(page);
    expect(pageErrors).toEqual([]);
  });

  test("shows a spinner over the prices until the endpoint answers", async ({ page }) => {
    await fakePppEndpoint(page, tier4India, { delayMs: 1500 });
    await page.goto(coursePath);
    const bundlePrice = page.locator('[data-ppp-product="bundle_edition"] [data-ppp-price]');
    await expect(page.locator("[data-ppp-price-spinner]")).toHaveCount(2);
    await expect(page.locator("[data-ppp-price-spinner]").first()).toBeVisible();
    await expect(bundlePrice).toBeHidden();

    await expect(bundlePrice).toHaveText("147€");
    await expect(bundlePrice).toBeVisible();
    await expect(page.locator("[data-ppp-price-spinner]").first()).toBeHidden();
  });

  test("shows the banner only after the visitor scrolls", async ({ page }) => {
    await fakePppEndpoint(page, tier4India);
    await page.goto(coursePath);
    await expect(page.locator("[data-ppp-note]")).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(page.locator("[data-ppp-banner]")).toBeHidden();

    await scrollDown(page);
    await expect(page.locator("[data-ppp-banner]")).toBeVisible();
  });

  test("ignores malformed responses", async ({ page }) => {
    await fakePppEndpoint(page, {
      country: "IN",
      tier: 9,
      discountPercentage: 70,
      couponCode: "<script>alert(1)</script>",
    });
    await page.goto(coursePath);
    await expectBasePricing(page);
  });

  test("caches the response in sessionStorage for the session", async ({ page }) => {
    const requestedUrls = await fakePppEndpoint(page, tier4India);
    await page.goto(coursePath);
    await scrollDown(page);
    await expect(page.locator("[data-ppp-banner]")).toBeVisible();
    expect(requestedUrls).toHaveLength(1);

    const cachedValue = await page.evaluate(() => window.sessionStorage.getItem("ppp:v4"));
    expect(JSON.parse(cachedValue ?? "null").data).toMatchObject({ tier: 4, couponCode: "T70" });

    await page.goto(coursePath);
    await expect(page.locator('[data-ppp-product="bundle_edition"] [data-ppp-price]')).toHaveText("147€");
    expect(requestedUrls).toHaveLength(1);
  });

  test("Webinar gift: tier 1 visitor sees 30 % off, banner, bonus labels and a running countdown", async ({ page }) => {
    const endsAt = new Date(Date.now() + 3 * 3600 * 1000 + 5000).toISOString();
    await fakePppEndpoint(page, { ...tier1Germany, discountPercentage: 30, couponCode: "BF30", campaign: { name: "webinar-gift-2026-12-17", endsAt } });
    await page.goto(coursePath);

    const banner = page.locator("[data-bf-banner]");
    await expect(banner).toBeVisible();
    await expect(banner).toContainText("1-hour 1:1 consulting call");
    await expect(banner.locator("[data-bf-hours]")).toHaveText("03");
    await expect(page.locator('[data-ppp-product="bundle_edition"] [data-ppp-price]')).toHaveText(`${formatPrice(490, 30)}€`);
    await expect(page.locator('[data-ppp-product="bundle_edition"] [data-ppp-cta]')).toHaveAttribute("href", /promocode=BF30/);
    await expect(page.locator('[data-ppp-product="course_edition"] [data-bf-bonus]')).toBeVisible();
    // Team Edition has no PPP contract and no bonus label.
    await expect(page.locator('[data-product="team_edition"] [data-bf-bonus]')).toHaveCount(0);
    // The PPP note and the floating banner stay hidden for a non-PPP visitor.
    await expect(page.locator("[data-ppp-note]")).toBeHidden();
    await expect(banner.locator("[data-bf-ppp-hint]")).toBeHidden();

    const firstSeconds = await banner.locator("[data-bf-seconds]").textContent();
    await expect(banner.locator("[data-bf-seconds]")).not.toHaveText(firstSeconds ?? "");
  });

  test("Webinar gift: a PPP visitor gets the combined discount and the PPP note shows the PPP share", async ({ page }) => {
    const endsAt = new Date(Date.now() + 3600 * 1000).toISOString();
    await fakePppEndpoint(page, { ...tier4India, discountPercentage: 79, pppDiscountPercentage: 70, couponCode: "BF79", campaign: { name: "webinar-gift-2026-12-17", endsAt } });
    await page.goto(coursePath);

    await expect(page.locator("[data-bf-banner]")).toBeVisible();
    await expect(page.locator("[data-bf-ppp-hint]")).toBeVisible();
    await expect(page.locator('[data-ppp-product="bundle_edition"] [data-ppp-price]')).toHaveText(`${formatPrice(490, 79)}€`);
    await expect(page.locator('[data-ppp-product="bundle_edition"] [data-ppp-cta]')).toHaveAttribute("href", /promocode=BF79/);
    await expect(page.locator("[data-ppp-note] [data-ppp-discount-percentage]")).toHaveText("70");
  });

  test("Webinar gift: an ended campaign shows no banner", async ({ page }) => {
    const endsAt = new Date(Date.now() - 1000).toISOString();
    await fakePppEndpoint(page, { ...tier1Germany, campaign: { name: "webinar-gift-2026-12-17", endsAt } });
    await page.goto(coursePath);
    await expect(page.locator('[data-ppp-product="bundle_edition"] [data-ppp-price]')).toHaveText("490€");
    await expect(page.locator("[data-bf-banner]")).toBeHidden();
  });

  test("forwards ?country and skips the cache in test mode", async ({ page }) => {
    const tier3Brazil = { country: "BR", countryName: "Brazil", tier: 3, discountPercentage: 50, couponCode: "T50" };
    const requestedUrls = await fakePppEndpoint(page, tier3Brazil);
    await page.goto(coursePath + "?country=br&token=abc");
    await expect(page.locator('[data-ppp-product="bundle_edition"] [data-ppp-price]')).toHaveText("245€");

    expect(requestedUrls).toHaveLength(1);
    const requestUrl = new URL(requestedUrls[0]);
    expect(requestUrl.pathname).toBe("/api/ppp");
    expect(requestUrl.searchParams.get("country")).toBe("br");
    expect(requestUrl.searchParams.get("token")).toBe("abc");

    const cachedValue = await page.evaluate(() => window.sessionStorage.getItem("ppp:v4"));
    expect(cachedValue).toBeNull();
  });

  test("dismisses the banner for the session but keeps the discount", async ({ page }) => {
    await fakePppEndpoint(page, tier4India);
    await page.goto(coursePath);
    await scrollDown(page);
    await expect(page.locator("[data-ppp-banner]")).toBeVisible();

    await page.locator("[data-ppp-banner-close]").click();
    await expect(page.locator("[data-ppp-banner]")).toBeHidden();

    await page.reload();
    await expect(page.locator('[data-ppp-product="bundle_edition"] [data-ppp-price]')).toHaveText("147€");
    await expect(page.locator("[data-ppp-note]")).toBeVisible();
    await expect(page.locator("[data-ppp-banner]")).toBeHidden();
  });

  test("does not call the endpoint or load the script on other pages", async ({ page }) => {
    const requestedUrls = await fakePppEndpoint(page, tier4India);
    await page.goto("/");
    await expect(page.locator("body")).toBeVisible();
    await expect(page.locator('script[src*="ppp-pricing"]')).toHaveCount(0);
    expect(requestedUrls).toHaveLength(0);
  });
});
