import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./src",
  timeout: 30_000,
  expect: { timeout: 10_000 },
  use: {
    headless: true,
    browserName: "chromium",
    trace: "on-first-retry",
  },
  retries: process.env.CI ? 2 : 0,
});
