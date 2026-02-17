import fs from "fs";
import path from "path";
import yaml from "js-yaml";
import { test, expect } from "@playwright/test";

type Config = { loginUrl: string; username: string; password: string; expectedPortfolioValue?: number };
const config = yaml.load(fs.readFileSync(path.join(__dirname, "../config/config.yaml"), "utf8")) as Config;

test("User can log in and assert value is correct", async ({ page }) => {
  await page.goto(config.loginUrl, { waitUntil: "domcontentloaded" });

  await page.locator('input[name="username"]').fill(config.username);
  await page.locator('input[name="password"]').fill(config.password);
  await page.getByRole("button", { name: /continue/i }).click();

  await expect(
    page.locator('[data-testid="portfolio-value"] .sr-only')
  ).toBeVisible();

  const rawValue = await page
    .locator('[data-testid="portfolio-value"] .sr-only')
    .innerText();
  const numericValue = parseFloat(rawValue.replace(/,/g, ""));

  const expected = config.expectedPortfolioValue ?? 0;
  expect(numericValue).toBe(expected);
});
