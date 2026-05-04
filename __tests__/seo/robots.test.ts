import { describe, expect, it } from "vitest";

import robots from "@/app/robots";
import { siteConfig } from "@/lib/site-config";

describe("robots()", () => {
  it("returns an object with rules and sitemap", () => {
    const result = robots();
    expect(result).toHaveProperty("rules");
    expect(result).toHaveProperty("sitemap");
  });

  it("allows all user agents", () => {
    const result = robots();
    const rules = Array.isArray(result.rules) ? result.rules : [result.rules];
    const allRule = rules.find((r) => r?.userAgent === "*");
    expect(allRule).toBeDefined();
    expect(allRule?.allow).toBe("/");
  });

  it("points the sitemap at the configured site URL", () => {
    const result = robots();
    expect(result.sitemap).toBe(`${siteConfig.url}/sitemap.xml`);
  });

  it("sets host to the site URL", () => {
    const result = robots();
    expect(result.host).toBe(siteConfig.url);
  });
});
