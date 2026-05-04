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
      title: "Older Featured Engagement",
      slug: "older-featured",
      summary: "Older featured summary.",
      client: "Client A",
      sector: "finance",
      type: "audit",
      year: 2023,
      featured: true,
      tools: ["BloodHound"],
      body: "return { default: () => null };",
      permalink: "/work/older-featured",
    },
    {
      title: "Newer Non-Featured Engagement",
      slug: "newer-plain",
      summary: "Newer non-featured summary.",
      client: "Client B",
      sector: "SaaS",
      type: "pentest",
      year: 2025,
      featured: false,
      tools: ["Sliver"],
      body: "return { default: () => null };",
      permalink: "/work/newer-plain",
    },
  ],
}));

import WorkIndexPage from "@/app/work/page";

describe("/work index", () => {
  it("renders the page heading and dek", () => {
    render(<WorkIndexPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: /Selected engagements/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Work/)).toBeInTheDocument();
  });

  it("renders both work items from the seeded data", () => {
    render(<WorkIndexPage />);
    expect(
      screen.getByRole("heading", { name: "Older Featured Engagement" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Newer Non-Featured Engagement" }),
    ).toBeInTheDocument();
  });

  it("orders featured items before non-featured items", () => {
    render(<WorkIndexPage />);
    const headings = screen
      .getAllByRole("heading")
      .filter((h) => h.tagName === "H3")
      .map((h) => h.textContent);
    expect(headings).toEqual([
      "Older Featured Engagement",
      "Newer Non-Featured Engagement",
    ]);
  });
});
