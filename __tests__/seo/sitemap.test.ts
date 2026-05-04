import { describe, expect, it, vi } from "vitest";

vi.mock("#site/content", () => ({
  writing: [
    {
      slug: "essay-one",
      title: "Essay One",
      summary: "Summary",
      date: "2025-03-01T00:00:00.000Z",
      tags: [],
      body: "",
      raw: "",
      permalink: "/writing/essay-one",
    },
  ],
  work: [
    {
      slug: "engagement-one",
      title: "Engagement One",
      summary: "Summary",
      client: "Acme",
      sector: "fintech",
      type: "pentest",
      year: 2025,
      featured: false,
      tools: [],
      body: "",
      permalink: "/work/engagement-one",
    },
  ],
}));

import sitemap from "@/app/sitemap";
import { siteConfig } from "@/lib/site-config";

describe("sitemap()", () => {
  it("returns an array of routes", () => {
    const result = sitemap();
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
  });

  it("includes all expected static routes", () => {
    const result = sitemap();
    const urls = result.map((r) => r.url);
    const base = siteConfig.url;
    expect(urls).toContain(`${base}`);
    expect(urls).toContain(`${base}/about`);
    expect(urls).toContain(`${base}/work`);
    expect(urls).toContain(`${base}/writing`);
    expect(urls).toContain(`${base}/talks`);
    expect(urls).toContain(`${base}/resume`);
    expect(urls).toContain(`${base}/contact`);
  });

  it("includes dynamic writing and work routes", () => {
    const result = sitemap();
    const urls = result.map((r) => r.url);
    expect(urls).toContain(`${siteConfig.url}/writing/essay-one`);
    expect(urls).toContain(`${siteConfig.url}/work/engagement-one`);
  });

  it("each entry has the required shape", () => {
    const result = sitemap();
    for (const entry of result) {
      expect(entry).toHaveProperty("url");
      expect(entry).toHaveProperty("lastModified");
      expect(entry).toHaveProperty("changeFrequency");
      expect(entry).toHaveProperty("priority");
      expect(typeof entry.url).toBe("string");
    }
  });

  it("home page has priority 1, other pages have lower priority", () => {
    const result = sitemap();
    const home = result.find((r) => r.url === siteConfig.url);
    expect(home?.priority).toBe(1);
    const about = result.find((r) => r.url === `${siteConfig.url}/about`);
    expect(about?.priority).toBeLessThan(1);
  });
});
