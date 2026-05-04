import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("next/link", () => ({
  __esModule: true,
  default: ({
    href,
    children,
    ...rest
  }: {
    href: string;
    children: React.ReactNode;
  } & React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={typeof href === "string" ? href : String(href)} {...rest}>
      {children}
    </a>
  ),
}));

vi.mock("#site/content", () => ({
  work: [
    {
      slug: "sample-work",
      title: "Sample Engagement",
      summary: "A sample summary.",
      client: "Acme",
      sector: "fintech",
      type: "pentest",
      year: 2025,
      featured: true,
      tools: [],
      body: "<p>body</p>",
      permalink: "/work/sample-work",
    },
  ],
  writing: [
    {
      slug: "sample-post",
      title: "Sample Post",
      summary: "A sample post summary.",
      date: "2025-03-01T00:00:00.000Z",
      readTime: "3 min read",
      tags: ["essay"],
      body: "<p>body</p>",
      raw: "raw",
      permalink: "/writing/sample-post",
    },
  ],
  talks: [
    {
      slug: "sample-talk",
      title: "Sample Talk",
      summary: "A sample talk summary.",
      conference: "DEF CON",
      location: "Las Vegas",
      date: "2025-08-01T00:00:00.000Z",
      body: "<p>body</p>",
      permalink: "/talks/sample-talk",
    },
  ],
  certs: { items: [] },
}));

import HomePage from "@/app/page";

describe("HomePage", () => {
  it("renders the hero headline", () => {
    render(<HomePage />);
    expect(
      screen.getByRole("heading", { name: /Security work, written down\./i }),
    ).toBeInTheDocument();
  });

  it("renders mocked featured work", () => {
    render(<HomePage />);
    expect(
      screen.getByRole("heading", { name: "Sample Engagement" }),
    ).toBeInTheDocument();
  });

  it("renders the closing call-to-action links", () => {
    render(<HomePage />);
    expect(screen.getByRole("link", { name: /Get in touch/i })).toHaveAttribute(
      "href",
      "/contact",
    );
    expect(screen.getByRole("link", { name: /Read the résumé/i })).toHaveAttribute(
      "href",
      "/resume",
    );
  });
});
