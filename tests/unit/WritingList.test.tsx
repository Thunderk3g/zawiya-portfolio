import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";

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

import { WritingList } from "@/components/cards/WritingList";

function makePost(overrides: Record<string, unknown>) {
  return {
    slug: "post",
    title: "Title",
    summary: "Summary",
    date: "2025-01-01T00:00:00.000Z",
    readTime: "1 min read",
    tags: [],
    body: "",
    raw: "",
    permalink: "/writing/post",
    ...overrides,
  };
}

describe("WritingList", () => {
  it("groups posts by year with year dividers", () => {
    const posts = [
      makePost({
        slug: "older-2024",
        title: "Older 2024 post",
        date: "2024-03-10T00:00:00.000Z",
      }),
      makePost({
        slug: "newer-2025",
        title: "Newer 2025 post",
        date: "2025-06-02T00:00:00.000Z",
      }),
    ];

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    render(<WritingList posts={posts as any} />);

    expect(screen.getByText("2024")).toBeInTheDocument();
    expect(screen.getByText("2025")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Older 2024 post" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Newer 2025 post" }),
    ).toBeInTheDocument();
  });

  it("sorts posts in reverse-chronological order across years", () => {
    const posts = [
      makePost({
        slug: "a",
        title: "A 2023",
        date: "2023-05-01T00:00:00.000Z",
      }),
      makePost({
        slug: "b",
        title: "B 2025",
        date: "2025-05-01T00:00:00.000Z",
      }),
      makePost({
        slug: "c",
        title: "C 2024",
        date: "2024-05-01T00:00:00.000Z",
      }),
    ];

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    render(<WritingList posts={posts as any} />);

    const headings = screen.getAllByRole("heading");
    const titles = headings.map((h) => h.textContent);
    expect(titles).toEqual(["B 2025", "C 2024", "A 2023"]);
  });

  it("groups multiple posts within the same year", () => {
    const posts = [
      makePost({
        slug: "early-2025",
        title: "Early 2025",
        date: "2025-01-15T00:00:00.000Z",
      }),
      makePost({
        slug: "late-2025",
        title: "Late 2025",
        date: "2025-12-01T00:00:00.000Z",
      }),
    ];

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    render(<WritingList posts={posts as any} />);

    const yearLabels = screen.getAllByText("2025");
    expect(yearLabels).toHaveLength(1);
  });

  it("renders post links to /writing/{slug}", () => {
    const posts = [
      makePost({
        slug: "hello",
        title: "Hello",
        date: "2025-01-15T00:00:00.000Z",
      }),
    ];

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    render(<WritingList posts={posts as any} />);

    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/writing/hello");

    // Date should be rendered as MMM D (no year)
    const time = within(link).getByText(/Jan 15/);
    expect(time.textContent).not.toMatch(/2025/);
  });
});
