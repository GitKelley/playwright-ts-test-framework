import { defineConfig, devices } from "@playwright/test";
import { config as env } from "./src/config/environment";

/**
 * Playwright configuration.
 *
 * Two projects keep API and UI suites independent: the API project needs no
 * browser, while the UI project runs against Chromium with video, screenshots,
 * and trace-on-retry enabled for debuggability.
 */
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env["CI"],
  retries: process.env["CI"] ? env.retries : 0,
  workers: process.env["CI"] ? 2 : undefined,

  reporter: [
    ["list"],
    ["html", { open: "never", outputFolder: "playwright-report" }],
    ["junit", { outputFile: "test-results/junit.xml" }],
    ["json", { outputFile: "test-results/results.json" }],
  ],

  use: {
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    trace: "on-first-retry",
  },

  projects: [
    {
      name: "api",
      testDir: "./tests/api",
      use: {
        baseURL: env.apiBaseUrl,
      },
    },
    {
      name: "ui",
      testDir: "./tests/ui",
      use: {
        ...devices["Desktop Chrome"],
        baseURL: env.uiBaseUrl,
      },
    },
  ],
});
