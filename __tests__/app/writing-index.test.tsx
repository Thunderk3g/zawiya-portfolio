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
  writing: [
    {
      title: "Test Essay",
      slug: "test",
      summary: "A short summary for testing.",
      date: "2024-01-01T00:00:00.000Z",
      readTime: "3 min read",
      tags: ["security"],
      body: "<p>hi</p>",
      raw: "hi",
      permalink: "/writing/test",
    },
  ],
}));

import WritingIndexPage from "@/app/writing/page";

describe("/writing index page", () => {
  it("renders the page heading and the test essay title", () => {
    render(<WritingIndexPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: /Notes from the field/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/^Writing$/)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Test Essay" }),
    ).toBeInTheDocument();
    expect(screen.getByText("2024")).toBeInTheDocument();
  });
});
