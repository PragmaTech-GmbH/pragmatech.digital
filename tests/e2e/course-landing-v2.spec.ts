import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/api/ppp*", (route) => route.fulfill({ status: 404, body: "" }));
  await page.route(/analytics\.rieckpil\.de/, (route) => route.abort());
  await page.goto("/agentic-spring-boot-testing-course-v2/");
});

test("the LinkedIn link lands at the scorecard without opening a popup", async ({ page }) => {
  await page.goto("/agentic-spring-boot-testing-course-v2/?source=linkedin#scorecard");
  await expect(page.locator("#scorecard [data-start]")).toBeInViewport();
  await expect(page.getByRole("dialog")).not.toBeVisible();
});

test("homepage assessment shows an editable matrix and unlocks the blurred plan locally", async ({ page }) => {
  await page.goto("/home-flow/");
  await page.locator("main section").first().getByRole("link", { name: /Feedback Engine Assessment/ }).click();
  for (const answer of [1, 1, 2, 1, 1, 1, 0, 1, 1, 0, 3, 1]) {
    await page.locator("[data-answer]").nth(answer).click();
  }
  await expect(page).toHaveURL(/\/scorecard\/results\/$/);
  await expect(page.locator("[data-score]")).toHaveText("10");
  await expect(page.locator("[data-verdict]")).toHaveText("Your agents outpace your feedback");
  const cards = page.locator("[data-layers] article");
  await expect(page.locator("[data-segment]")).toHaveCount(12);
  await expect(page.locator("[data-check]")).toHaveCount(12);
  await expect(page.locator("[data-plan]")).toHaveCSS("filter", /blur/);
  await expect(page.locator("[data-plan]")).toHaveAttribute("inert", "");
  await page.locator("[data-check]").first().click();
  await expect(page.locator("[data-response]")).toContainText("collide");
  await page.locator("[data-edit]").click();
  await page.locator("[data-choice]").nth(2).click();
  await expect(page.locator("[data-score]")).toHaveText("11");
  await expect(page.locator("[data-subtotal]").first()).toHaveText("3 of 4");
  await expect(cards.first()).toContainText("Feedback Speed");
  await expect(page.locator("[data-book]")).toHaveAttribute("href", "https://cal.com/pragmatech/feedback-engine-quick-check");
  await page.getByLabel("Name", { exact: true }).fill("Demo");
  await page.getByLabel("Email", { exact: true }).fill("not-an-email");
  await page.locator("[data-unlock] button").click();
  await expect(page.locator("[data-plan]")).toHaveAttribute("inert", "");
  await page.getByLabel("Email", { exact: true }).fill("demo@example.org");
  await page.locator("[data-unlock] button").click();
  await expect(cards).toHaveCount(6);
  await expect(page.locator("[data-plan]")).toHaveCSS("filter", "none");
  await expect(page.locator("[data-quadrant][aria-current=true]")).toHaveText("Agents outpace feedback");
  await expect(page.locator("[data-full]")).toBeVisible();
  await page.locator("[data-restart]").click();
  await expect(page.locator("[data-progress]")).toContainText("1 of 12");
  await page.goto("/scorecard/results/");
  await expect(page.locator("[data-empty]")).toBeVisible();
});

test("Matomo records scorecard progress once per step without answers or scores", async ({ page }) => {
  await page.addInitScript(() => Object.assign(window, { _paq: [] }));
  await page.reload();
  const start = page.locator("[data-scorecard] [data-start]");
  const events = () => page.evaluate(() =>
    (window as Window & { _paq: string[][] })._paq
      .filter(([type, category]) => type === "trackEvent" && category === "CourseV2")
      .map(event => event.slice(2))
  );
  await start.scrollIntoViewIfNeeded();
  await expect.poll(events).toContainEqual(["Scorecard", "view"]);
  await start.click();
  await page.locator("[data-answer]").first().click();
  await page.locator("[data-back]").click();
  for (let i = 0; i < 11; i++) {
    await page.locator("[data-answer]").nth(2).click();
  }
  expect(await events()).toEqual(["start", ...Array.from({ length: 12 }, (_, i) => `question-${i + 1}`)]
    .map(step => ["Scorecard", step]));
  await page.locator("[data-answer]").nth(2).click();
  await expect(page.locator("[data-score]")).toHaveText("24");
  const booking = page.locator("[data-book]");
  await booking.evaluate(link => link.addEventListener("click", event => event.preventDefault()));
  await booking.click();
  expect(await events()).toEqual([
    ["Scorecard", "results"], ["Scorecard", "booking-click"],
  ]);
});

test("the hero opens the engine with a direct path to Team pricing", async ({ page }) => {
  await expect(page.locator("[data-exit-popup]")).toHaveCount(0);
  await page.getByRole("link", { name: /See inside the engine/ }).click();
  await expect(page.locator("#engine h2")).toBeInViewport();
  await expect(page.locator("#engine + #proof + #curriculum")).toBeVisible();
  const links = page.getByRole("link", { name: "See team pricing" });
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute("href", "#pricing");
  }
  await expect(page.locator('#proof [data-case-note], #proof a[href="#pricing"]')).toHaveCount(0);
  await page.locator('[data-course-action="tour-end"]').click();
  await expect(page.locator("#pricing h2")).toBeInViewport();
  const team = page.locator("#pricing [data-product]").first();
  await expect(team).toHaveAttribute("data-product", "team_edition");
  const guarantee = page.locator("#pricing [data-pricing-cards] + #guarantee");
  await expect(guarantee.getByRole("heading")).toHaveText("60-day money-back guarantee");
  await expect(guarantee).toContainText(/For Team.*earlier.*workshop/);
  await expect(page.locator("[data-manager-template] p").filter({ hasText: "Subject:" })).toBeVisible();
});

test("the origins are visible and only FAQ answers collapse", async ({ page }) => {
  await expect(page.locator("#sources h2")).toBeVisible();
  await expect(page.locator("main :is(details, [aria-expanded], [aria-pressed]):not(#faq *)")).toHaveCount(0);
  const question = page.locator("#faq details").first();
  await question.locator("summary").click();
  await expect(question).toHaveAttribute("open", "");
});

test("the five-stage journey leads into the scroll-driven engine without a toggle", async ({ page }) => {
  await expect(page.locator("[data-course-journey] > li")).toHaveCount(5);
  await expect(page.locator("#blueprint article")).toHaveCount(6);
  await expect(page.locator("#blueprint .blueprint__engine")).toBeVisible();
  await page.locator("#layer-3").evaluate(el => el.scrollIntoView({ block: "center" }));
  await expect(page.locator("#layer-3")).toHaveAttribute("data-active", "");
  await page.locator("#layer-2").evaluate(el => el.scrollIntoView({ block: "center" }));
  await expect(page.locator("#layer-2")).toHaveAttribute("data-active", "");
});

test("mobile shows a static engine above compact stacked layers", async ({ page }) => {
  await page.locator("#kit").evaluate(el => el.scrollIntoView({ block: "center" }));
  await expect(page.locator("#kit")).toHaveAttribute("data-active", "");
  await page.setViewportSize({ width: 390, height: 844 });
  const stage = page.locator("#blueprint .blueprint__stage");
  await expect(stage).toHaveCSS("position", "static");
  await expect(stage.locator("[data-drawing]")).toHaveCSS("opacity", "1");
  await page.locator("#layer-2").evaluate(el => el.scrollIntoView({ block: "start" }));
  await expect(stage).not.toBeInViewport();
  await expect(page.locator("#layer-3")).toBeInViewport();
  await expect(page.locator("#blueprint [data-active]")).toHaveCount(0);
});

test("an unset Team checkout never sends a buyer to a placeholder or call", async ({ page }) => {
  const team = page.locator('[data-product="team_edition"]');
  await expect(team.getByRole("button", { name: "Get Team" })).toBeDisabled();
  await expect(page.locator("#pricing").getByRole("link", { name: "Get in touch" })).toHaveAttribute("href", /^mailto:/);
  await expect(page.locator("[data-ppp-cta]")).toHaveCount(1);
});

test("both editions include the Testing Academy bonus and optional Kit renewals", async ({ page }) => {
  await expect(page.locator("main")).not.toContainText(/Agentic Testing for Spring Boot|129€|Bundle License|Developer License/i);
  const links = page.locator("#pricing [data-product]").getByRole("link", { name: "Testing Academy" });
  await expect(links).toHaveCount(2);
  const academy = page.locator("#pricing ~ #bundle");
  for (const link of await links.all()) {
    await link.click();
    await expect(academy.locator("h2")).toBeInViewport();
  }
  await expect(academy).toContainText("Bonus included with Solo and Team");
  await expect(academy.locator("h3:visible")).toHaveCount(3);
  await expect(academy).not.toContainText(/Bundle and Team|€/);
  await expect(page.locator('[data-product="team_edition"]')).toContainText("24 months of Engine Kit updates");
  await expect(page.locator('[data-product="solo_edition"]')).toContainText("12 months of Engine Kit updates");
  await expect(page.locator("[data-kit-updates] span")).toHaveText(["Team 790€/year", "Solo 149€/year"]);
  await expect(page.locator("[data-kit-updates]")).toContainText("No automatic renewal");
});

test("regional pricing applies to Solo but not Team", async ({ page }) => {
  await expect(page.locator("#pricing [data-product] h3")).toHaveText(["Team", "Solo"]);
  const team = page.locator('[data-product="team_edition"]');
  const solo = page.locator('[data-product="solo_edition"]');
  await expect(team).toContainText("five developers");
  await expect(team.locator("[data-product-price]")).toHaveText("3,990€");
  await expect(solo.locator("[data-ppp-price]")).toHaveText("590€");

  await page.route("**/api/ppp*", route => route.fulfill({
    json: { country: "IN", countryName: "India", tier: 4, discountPercentage: 70, couponCode: "T70" },
  }));
  await page.reload();
  await expect(solo.locator("[data-ppp-price]")).toHaveText("177€");
  await expect(solo.locator("[data-ppp-cta]")).toHaveAttribute("href", /pid-solo_edition\/checkout\?locale=en&promocode=T70/);
  await expect(team.locator("[data-product-price]")).toHaveText("3,990€");
});
