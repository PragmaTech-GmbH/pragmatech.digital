import { defineConfig } from "@playwright/test";

// Two projects:
// - "hugo" (default): plain `hugo serve`, the /api/ppp edge function is faked per test
//   with page.route(). Deterministic, no Netlify tooling required.
// - "netlify" (opt-in via PPP_E2E_NETLIFY=1): `netlify dev` runs the real edge function
//   locally with mocked geolocation and the values from .env.
//
// Browser: Playwright's own bundled Chromium (installed with `npx playwright install
// chromium`), headless, with a throwaway profile per test. No `channel` is set on
// purpose, so the system browsers (Chrome, Firefox, Safari) are never used or touched.
const coursePath = "/agentic-spring-boot-testing-course/";
const useNetlifyDev = Boolean(process.env.PPP_E2E_NETLIFY);
// netlify dev port, default 8888. Override when 8888 is taken: PPP_E2E_NETLIFY_PORT=8889.
const netlifyDevPort = process.env.PPP_E2E_NETLIFY_PORT ?? "8888";

const chromiumLaunchArgs = [
  "--no-first-run",
  "--no-default-browser-check",
  "--disable-features=Translate,PasswordLeakDetection,PasswordManagerOnboarding,AutofillServerCommunication",
  "--disable-save-password-bubble",
  "--disable-notifications",
  "--hide-crash-restore-bubble",
];

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    browserName: "chromium",
    headless: true,
    viewport: { width: 1280, height: 900 },
    launchOptions: { args: chromiumLaunchArgs },
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "hugo",
      use: { baseURL: "http://localhost:1316" },
      testIgnore: /ppp-netlify\.spec\.ts$/,
    },
    {
      name: "netlify",
      use: { baseURL: `http://localhost:${netlifyDevPort}` },
      testMatch: /ppp-netlify\.spec\.ts$/,
    },
  ],
  webServer: useNetlifyDev
    ? {
        command: `npx netlify-cli dev --no-open --geo=mock --country=DE --port ${netlifyDevPort}`,
        url: `http://localhost:${netlifyDevPort}` + coursePath,
        reuseExistingServer: true,
        timeout: 180_000,
      }
    : {
        command: "hugo serve -D --port 1316 --disableLiveReload",
        url: "http://localhost:1316" + coursePath,
        reuseExistingServer: true,
        timeout: 120_000,
        env: {
          PPP_PRODUCT_ID_COURSE_EDITION: "pid-course_edition",
          PPP_PRODUCT_ID_BUNDLE_EDITION: "pid-bundle_edition",
          PPP_PRODUCT_ID_SOLO_EDITION: "pid-solo_edition",
          PPP_PRODUCT_ID_TEAM_EDITION: "pid-team_edition",
        },
      },
});
