import { defineConfig } from "@playwright/test";

/**
 * Playwright config for API and browser testing against the EasyQA app.
 * Base URL can be overridden with the EASYQA_BASE_URL env var, e.g. to
 * point at a local dev server: EASYQA_BASE_URL=http://localhost:4000 npx playwright test
 */
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: process.env.EASYQA_BASE_URL ?? "https://easyqa-test.onrender.com",
    extraHTTPHeaders: {
      Accept: "application/json",
    },
  },
});
