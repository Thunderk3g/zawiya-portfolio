import { test, expect } from "@playwright/test";

test("sitemap.xml is served and lists key routes", async ({ request }) => {
  const res = await request.get("/sitemap.xml");
  expect(res.ok()).toBeTruthy();
  const xml = await res.text();
  for (const path of ["/about", "/work", "/writing", "/talks", "/resume", "/contact"]) {
    expect(xml).toContain(path);
  }
});

test("robots.txt is served and references sitemap", async ({ request }) => {
  const res = await request.get("/robots.txt");
  expect(res.ok()).toBeTruthy();
  const txt = await res.text();
  expect(txt.toLowerCase()).toContain("sitemap");
});

test("home page has og:image meta tag", async ({ page }) => {
  await page.goto("/");
  const og = await page
    .locator('meta[property="og:image"]')
    .getAttribute("content");
  expect(og).toBeTruthy();
});
