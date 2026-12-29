import { defineConfig } from "@playwright/test";

// Uses the locally installed Google Chrome (no browser download).
// Tests the production static export: run `npm run build` first. The preview server (scripts/serve.mjs: same
// headers and 404 behaviour as Netlify) is started automatically, or set BASE_URL to test any running copy.
// (Not `next dev`: it rewrites a managed block in AGENTS.md on startup.)
const baseURL = process.env.BASE_URL || "http://localhost:4000";
const widths = [320, 375, 768, 1024, 1280, 1440];

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : 3,
  reporter: [["list"], ["html", { open: "never" }]],
  timeout: 60_000,
  use: {
    baseURL,
    channel: "chrome",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "desktop", testMatch: /portfolio\.spec\.ts/, use: { viewport: { width: 1280, height: 800 } } },
    ...widths.map((width) => ({
      name: `w${width}`,
      testMatch: /responsive\.spec\.ts/,
      use: { viewport: { width, height: width < 768 ? 740 : 900 } },
    })),
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : { command: "npm run preview", url: baseURL, reuseExistingServer: true, timeout: 120_000 },
});
