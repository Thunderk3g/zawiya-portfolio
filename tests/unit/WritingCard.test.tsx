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

import { WritingCard } from "@/components/cards/WritingCard";

const mockPost = {
  slug: "hello-world",
  title: "Hello World",
  summary: "A test post about the world.",
  date: "2025-01-15T00:00:00.000Z",
  readTime: "5 min read",
  tags: ["essay"],
  body: "<p>body</p>",
  raw: "raw text",
  permalink: "/writing/hello-world",
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
} as any;

describe("WritingCard", () => {
  it("renders the post title and summary", () => {
    render(<WritingCard post={mockPost} />);
    expect(screen.getByRole("heading", { name: "Hello World" })).toBeInTheDocument();
    expect(screen.getByText("A test post about the world.")).toBeInTheDocument();
  });

  it("renders a formatted date and the read time", () => {
    render(<WritingCard post={mockPost} />);
    expect(screen.getByText(/Jan 15, 2025/)).toBeInTheDocument();
    expect(screen.getByText(/5 min read/)).toBeInTheDocument();
  });

  it("links to the post slug", () => {
    render(<WritingCard post={mockPost} />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/writing/hello-world");
  });

  it("uses the first tag as eyebrow when present", () => {
    render(<WritingCard post={mockPost} />);
    expect(screen.getByText("ESSAY")).toBeInTheDocument();
  });

  it("falls back to ESSAY eyebrow when no tags", () => {
    const noTagPost = { ...mockPost, tags: [] };
    render(<WritingCard post={noTagPost} />);
    expect(screen.getByText("ESSAY")).toBeInTheDocument();
  });
});
