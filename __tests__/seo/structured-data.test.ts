import { describe, expect, it } from "vitest";

import {
  articleSchema,
  blogPostingSchema,
  personSchema,
  websiteSchema,
} from "@/lib/structured-data";
import { siteConfig } from "@/lib/site-config";

describe("personSchema()", () => {
  it("returns a valid Person schema object", () => {
    const schema = personSchema();
    expect(schema["@context"]).toBe("https://schema.org");
    expect(schema["@type"]).toBe("Person");
    expect(schema.name).toBe(siteConfig.author);
    expect(schema.url).toBe(siteConfig.url);
    expect(schema.description).toBe(siteConfig.description);
    expect(Array.isArray(schema.sameAs)).toBe(true);
  });

  it("includes social links in sameAs", () => {
    const schema = personSchema();
    expect(schema.sameAs).toContain(siteConfig.social.github);
    expect(schema.sameAs).toContain(siteConfig.social.linkedin);
  });
});

describe("websiteSchema()", () => {
  it("returns a valid WebSite schema object", () => {
    const schema = websiteSchema();
    expect(schema["@context"]).toBe("https://schema.org");
    expect(schema["@type"]).toBe("WebSite");
    expect(schema.name).toBe(siteConfig.name);
    expect(schema.url).toBe(siteConfig.url);
    expect(schema.description).toBe(siteConfig.description);
  });
});

describe("blogPostingSchema()", () => {
  it("returns a valid BlogPosting schema with all fields", () => {
    const schema = blogPostingSchema({
      title: "An Essay",
      summary: "Summary text",
      slug: "an-essay",
      date: "2025-03-01T00:00:00.000Z",
      tags: ["security", "ops"],
    });
    expect(schema["@context"]).toBe("https://schema.org");
    expect(schema["@type"]).toBe("BlogPosting");
    expect(schema.headline).toBe("An Essay");
    expect(schema.description).toBe("Summary text");
    expect(schema.datePublished).toBe("2025-03-01T00:00:00.000Z");
    expect(schema.url).toBe(`${siteConfig.url}/writing/an-essay`);
    expect(schema.author).toEqual({
      "@type": "Person",
      name: siteConfig.author,
    });
    expect(schema.keywords).toBe("security, ops");
  });

  it("handles missing tags gracefully", () => {
    const schema = blogPostingSchema({
      title: "An Essay",
      summary: "Summary text",
      slug: "an-essay",
      date: "2025-03-01T00:00:00.000Z",
    });
    expect(schema.keywords).toBeUndefined();
  });
});

describe("articleSchema()", () => {
  it("returns a valid Article schema", () => {
    const schema = articleSchema({
      title: "An Engagement",
      summary: "Engagement summary",
      slug: "an-engagement",
      year: 2024,
    });
    expect(schema["@context"]).toBe("https://schema.org");
    expect(schema["@type"]).toBe("Article");
    expect(schema.headline).toBe("An Engagement");
    expect(schema.description).toBe("Engagement summary");
    expect(schema.datePublished).toBe("2024-01-01");
    expect(schema.url).toBe(`${siteConfig.url}/work/an-engagement`);
    expect(schema.author).toEqual({
      "@type": "Person",
      name: siteConfig.author,
    });
  });
});
