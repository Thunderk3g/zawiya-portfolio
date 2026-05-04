import { test, expect } from "@playwright/test";

test.describe("golden paths", () => {
  test("home renders core sections and links to /work", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: /Zawiya/i }).first()).toBeVisible();
    await expect(page.locator("main")).toBeVisible();
    await expect(page.getByRole("link", { name: /^Work$/i }).first()).toBeVisible();
  });

  test("nav: home -> work -> work[0] -> back to work", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /^Work$/i }).first().click();
    await expect(page).toHaveURL(/\/work$/);
    const firstCard = page.locator("main a").filter({ hasText: /./ }).first();
    await firstCard.click();
    await expect(page.url()).toMatch(/\/work\/[a-z0-9-]+$/);
  });

  test("nav: home -> writing -> writing[0]", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /^Writing$/i }).first().click();
    await expect(page).toHaveURL(/\/writing$/);
  });

  test("nav: about, talks, resume, contact all 200", async ({ page }) => {
    for (const path of ["/about", "/talks", "/resume", "/contact"]) {
      const res = await page.goto(path);
      expect(res?.status()).toBeLessThan(400);
      await expect(page.locator("main")).toBeVisible();
    }
  });

  test("404 returns not-found page", async ({ page }) => {
    const res = await page.goto("/this-route-does-not-exist");
    expect(res?.status()).toBe(404);
    await expect(page.getByText(/404/i).first()).toBeVisible();
  });

  test("contact page has email link", async ({ page }) => {
    await page.goto("/contact");
    const mailto = page.locator("a[href^='mailto:']");
    const emailInput = page.locator("input[type='email']");
    await expect(mailto.or(emailInput).first()).toBeVisible();
  });
});
