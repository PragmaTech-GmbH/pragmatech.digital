// Structure tests for the course landing page (sections, CTAs, curriculum totals,
// FAQ accordion). Runs against plain `hugo serve` (project "hugo").
import { test, expect, type Page } from "@playwright/test";

const coursePath = "/agentic-spring-boot-testing-course/";

function collectPageErrors(page: Page): Error[] {
  const pageErrors: Error[] = [];
  page.on("pageerror", (error) => pageErrors.push(error));
  return pageErrors;
}

test.describe("course landing page structure", () => {
  test("hero shows the outcome and the engine animation, without buttons", async ({ page }) => {
    const pageErrors = collectPageErrors(page);
    await page.route("**/api/ppp*", (route) => route.fulfill({ status: 404, body: "" }));
    await page.goto(coursePath);

    await expect(page.locator("h1")).toContainText("Agents write the code.");
    await expect(page.locator("h1")).toContainText("Your Fast Feedback Engine proves it works.");
    // The search words stay in the page title.
    await expect(page).toHaveTitle(/Agentic Spring Boot Testing/);
    // All common coding agents, with a logo each.
    await expect(page.locator("[data-hero-tools]")).toContainText("Works with");
    for (const agentName of ["Claude Code", "Codex", "GitHub Copilot", "Cursor"]) {
      await expect(page.locator("[data-hero-tools]")).toContainText(agentName);
    }
    await expect(page.locator("[data-hero-tools] .lp-blueprint__tool-icon")).toHaveCount(4);
    // The hero has no buttons and no text below the animation.
    await expect(page.locator("[data-hero-primary-cta], [data-hero-secondary-cta]")).toHaveCount(0);
    await expect(page.locator("[data-engine-flow]")).toContainText("Regression/Failure detected");
    await expect(page.locator("[data-final-cta]")).toHaveAttribute("href", "#pricing");
    await expect(page.locator("[data-proof-bar] a")).toHaveCount(4);
    // The engine tokens are added by engine.js: both a developer and an AI agent change.
    await expect(page.locator("[data-engine-tokens] > g")).toHaveCount(8);

    for (const anchor of ["#problem", "#life", "#engine", "#inside", "#demo", "#sources", "#about", "#proof", "#skills", "#curriculum", "#pricing", "#faq"]) {
      await expect(page.locator(anchor)).toHaveCount(1);
    }
    expect(pageErrors).toEqual([]);
  });

  test("has author, publish date and schema.org Course metadata", async ({ page }) => {
    await page.goto(coursePath);
    await expect(page.locator('meta[name="author"]')).toHaveAttribute("content", "PragmaTech GmbH");
    await expect(page.locator('meta[property="article:published_time"]')).toHaveAttribute("content", "2026-10-02T09:00:00+02:00");

    const structuredData = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? "");
    expect(structuredData).toMatchObject({
      "@type": "Course",
      datePublished: "2026-10-02T09:00:00+02:00",
      author: { "@type": "Organization", name: "PragmaTech GmbH" },
      hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", courseWorkload: "PT3H" },
    });
  });

  test("renders pains, life table, demo and included sections from frontmatter", async ({ page }) => {
    await page.goto(coursePath);
    await expect(page.locator("[data-pain-item]")).toHaveCount(6);
    await expect(page.locator("[data-pain-fix]")).toHaveCount(6);
    await expect(page.locator("[data-pain-survey]")).toContainText("Self-selected audience");
    await expect(page.locator("[data-life-row]")).toHaveCount(7);
    await expect(page.locator("[data-life-highlight]").first()).toContainText("replaced by evidence");
    await expect(page.locator("[data-demo-panel]")).toHaveCount(2);
    await expect(page.locator('[data-demo-panel="without"]')).toContainText("Time elapsed: 38.4 s");
    await expect(page.locator('[data-demo-panel="with"]')).toContainText("Time elapsed: 4.1 s");
    await expect(page.locator("[data-demo-focus]")).toHaveCount(4);
    await expect(page.locator("[data-demo-focus]").nth(3)).toContainText("Parallelizability");
    await expect(page.locator("[data-included-item]")).toHaveCount(5);
    await expect(page.locator("[data-testimonial]")).toHaveCount(6);
    await expect(page.locator("[data-endorsement]")).toHaveCount(3);
  });

  test("explains the engine, lets visitors inspect its six parts and shows the sources", async ({ page }) => {
    // The hotspots pulse. Reduced motion stops the pulse, so Playwright can click them.
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(coursePath);
    await expect(page.locator("[data-engine-definition]")).toContainText("fast, comprehensive test suite plus the agent setup around it");
    await expect(page.locator("[data-engine-property]")).toHaveCount(3);
    await expect(page.locator("[data-engine-stage]")).toHaveCount(3);
    await expect(page.locator("[data-engine-dora]")).toContainText("DORA");

    // Six parts, one visible at a time.
    await expect(page.locator("[data-engine-part]")).toHaveCount(6);
    await expect(page.locator('[data-engine-part="1"]')).toBeVisible();
    await expect(page.locator('[data-engine-part="3"]')).toBeHidden();
    await page.locator('[data-engine-hotspot="3"]').click();
    await expect(page.locator('[data-engine-part="3"]')).toBeVisible();
    await expect(page.locator('[data-engine-part="3"]')).toContainText("Where each instruction belongs");
    await expect(page.locator('[data-engine-part="1"]')).toBeHidden();
    await page.locator('[data-engine-tab="5"]').click();
    await expect(page.locator('[data-engine-part="5"]')).toContainText("Plug the engine in");
    await expect(page.locator("[data-engine-week] .grid > div")).toHaveCount(5);

    await expect(page.locator("[data-source-item]")).toHaveCount(6); // visible on small screens only
    await expect(page.locator("[data-sources-diagram]")).toContainText("PragmaTech's years");
    await expect(page.locator("#sources")).not.toContainText("Survey");
  });

  test("shows who PragmaTech is and the two consulting cases with the honesty note", async ({ page }) => {
    await page.goto(coursePath);
    await expect(page.locator("[data-company-kpis] > div")).toHaveCount(4);
    await expect(page.locator("[data-company-method] > div")).toHaveCount(3);
    await expect(page.locator("[data-company-lifecycle] li")).toHaveCount(5);
    await expect(page.locator("[data-safety-net-cta]")).toHaveAttribute("href", /cal\.com\/pragmatech/);

    await expect(page.locator("[data-case]")).toHaveCount(2);
    await expect(page.locator('[data-case="immoscout24"]')).toContainText("26 min");
    await expect(page.locator('[data-case="immoscout24"]')).toContainText("26 min");
    await expect(page.locator('[data-case="aboutbits"]')).toContainText("15 min");
    await expect(page.locator('[data-case="aboutbits"]')).toContainText("in parallel");
    await expect(page.locator("[data-case-bill]")).toHaveCount(2);
    await expect(page.locator('[data-case="immoscout24"] [data-case-bill-total]')).toHaveText("84,000€");
    await expect(page.locator('[data-case="aboutbits"] [data-case-bill-total]')).toHaveText("48,000€");
    await expect(page.locator("[data-case-note]")).toContainText("Your result depends on your project");
  });

  test("curriculum shows module titles only, without lesson count and running time", async ({ page }) => {
    await page.goto(coursePath);
    const summary = page.locator("[data-curriculum-summary]");
    await expect(summary).toContainText("6 modules");
    await expect(summary).not.toContainText("lessons");
    await expect(summary).not.toContainText("h 0m");
    await expect(page.locator("[data-curriculum-module]")).toHaveCount(6);
    // Single lessons and their durations are not listed.
    await expect(page.locator("[data-lesson-free]")).toHaveCount(0);
    await expect(page.locator("[data-curriculum-module]").first()).not.toContainText("min");
  });

  test("FAQ items open and close without JavaScript", async ({ page }) => {
    await page.goto(coursePath);
    const faqItems = page.locator("[data-faq-item]");
    await expect(faqItems).toHaveCount(14);

    const firstItem = faqItems.first();
    await expect(firstItem).not.toHaveAttribute("open", "");
    await firstItem.locator("summary").click();
    await expect(firstItem).toHaveAttribute("open", "");
    await expect(firstItem.locator("div")).toBeVisible();
    await firstItem.locator("summary").click();
    await expect(firstItem).not.toHaveAttribute("open", "");
  });


  test("shows the course + skill set diagram and the pricing add-on box", async ({ page }) => {
    await page.goto(coursePath);
    const diagram = page.locator("[data-course-diagram]");
    await expect(diagram).toHaveCount(1);
    await expect(diagram).toContainText("Online course");
    await expect(diagram).toContainText("Skill library");
    await expect(diagram).toContainText("Your project");
    await expect(diagram).toContainText("test-setup-reviewer");

    // The comparison table names the academy row once and has no bundled-course strip in a card.
    await expect(page.locator("[data-ppp-every-edition]")).toHaveCount(0);
    await expect(page.locator("[data-pricing-table]")).toContainText("Access to the PragmaTech Testing Course Academy");
    await expect(page.locator('[data-product="bundle_edition"]')).toContainText("yes (327€ value)");
    await expect(page.locator('[data-product="course_edition"]')).toContainText("Developer License");
  });

  test("renders story, concepts, format, team and guarantee", async ({ page }) => {
    await page.goto(coursePath);
    await expect(page.locator("[data-story]")).toContainText("verification is now the bottleneck");
    await expect(page.locator("[data-format-item]")).toHaveCount(4);
    await expect(page.locator("[data-concept]")).toHaveCount(6);
    await expect(page.locator("[data-concept]").first()).toContainText("Context starvation");
    await expect(page.locator("[data-ppp-guarantee]")).toHaveCount(2);
    await expect(page.locator("[data-ppp-guarantee]").first()).toContainText("money-back");
    await expect(page.locator("#team")).toHaveCount(1);
    await expect(page.locator("[data-team-cta]")).toHaveCount(0);
    await expect(page.locator("[data-testimonial]")).toHaveCount(6);
  });

  test("pricing is a comparison table with the PPP contract and a Team License that books a call", async ({ page }) => {
    await page.goto(coursePath);
    const developerColumn = page.locator('[data-ppp-product="course_edition"]');
    await expect(developerColumn).toHaveCount(1);
    await expect(developerColumn.locator("[data-ppp-price]")).toHaveAttribute("data-ppp-base-price", "329");

    const completeColumn = page.locator('[data-ppp-product="bundle_edition"]');
    await expect(completeColumn).toHaveCount(1);
    await expect(completeColumn.locator("[data-ppp-price]")).toHaveAttribute("data-ppp-base-price", "490");
    await expect(completeColumn.locator("[data-ppp-cta]")).toHaveAttribute("href", /copecart\.com/);

    // Team License: 5 seats, 2,990 EUR, no PPP and no checkout until the 5-seat product exists.
    const teamColumn = page.locator('[data-product="team_edition"]');
    await expect(teamColumn).toHaveCount(1);
    await expect(teamColumn).not.toHaveAttribute("data-ppp-product", /.*/);
    await expect(teamColumn.locator("[data-product-price]")).toHaveText("2,990€");
    await expect(teamColumn).toContainText("5 seats");
    await expect(teamColumn.locator("[data-product-cta]")).toHaveText("Book a team call");
    await expect(teamColumn.locator("[data-product-cta]")).toHaveAttribute("href", /cal\.com\/pragmatech/);
    await expect(teamColumn.locator("[data-product-note]")).toContainText("6 or more developers");
    await expect(page.locator("[data-ppp-product]")).toHaveCount(2);
    await expect(page.locator("[data-manager-template-link]")).toHaveAttribute("href", /agentic-spring-boot-testing-course\/convince-your-manager\/$/);
    await expect(page.locator("[data-team-overflow]")).toContainText("6 or more developers");
    await expect(page.locator("[data-ppp-banner]")).toBeHidden();
  });
});

test.describe("animated Claude Code demo", () => {
  test("plays both sessions when scrolled into view and can be replayed", async ({ page }) => {
    test.setTimeout(120_000);
    await page.goto(coursePath);
    const lastLineWithout = page.locator('[data-demo-panel="without"] [data-demo-line]').last();
    const lastLineWith = page.locator('[data-demo-panel="with"] [data-demo-line]').last();
    const replayButton = page.locator("[data-demo-replay]");

    // With JavaScript the transcript is hidden until the section scrolls into view.
    await expect(lastLineWithout).toBeHidden();
    await expect(replayButton).toBeHidden();

    await page.locator("#demo").scrollIntoViewIfNeeded();
    await expect(page.locator('[data-demo-panel="with"] [data-demo-type="user"] [data-demo-text]')).toHaveText(
      "write tests for the OwnerController",
      { timeout: 20_000 },
    );
    await expect(lastLineWithout).toBeVisible({ timeout: 45_000 });
    await expect(lastLineWith).toBeVisible({ timeout: 45_000 });
    await expect(page.locator('[data-demo-panel="with"]')).toContainText("LSP(documentSymbol OwnerController.java)");
    await expect(page.locator('[data-demo-panel="with"]')).toContainText("@WebMvcTest(OwnerController.class)");
    await expect(page.locator('[data-demo-panel="with"]')).toContainText("OwnerCreationIT");
    await expect(page.locator('[data-demo-panel="without"] [data-demo-cursor]')).toBeHidden();
    await expect(replayButton).toBeVisible();

    await replayButton.click();
    await expect(lastLineWith).toBeHidden();
    await expect(lastLineWith).toBeVisible({ timeout: 45_000 });
  });

  test("shows the full static transcript with reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(coursePath);
    await page.locator("#demo").scrollIntoViewIfNeeded();
    const lines = page.locator("[data-demo-line]");
    await expect(lines).toHaveCount(41);
    await expect(lines.last()).toBeVisible();
    await expect(page.locator("[data-demo-cursor]").first()).toBeHidden();
    await expect(page.locator("[data-demo-replay]")).toBeHidden();
  });

  test.describe("without JavaScript", () => {
    test.use({ javaScriptEnabled: false });

    test("shows the full static transcript", async ({ page }) => {
      await page.goto(coursePath);
      const lines = page.locator("[data-demo-line]");
      await expect(lines).toHaveCount(41);
      await expect(lines.first()).toBeVisible();
      await expect(lines.last()).toBeVisible();
      await expect(page.locator('[data-demo-panel="without"]')).toContainText("Time elapsed: 38.4 s");
      await expect(page.locator("[data-demo-replay]")).toBeHidden();
    });
  });
});
