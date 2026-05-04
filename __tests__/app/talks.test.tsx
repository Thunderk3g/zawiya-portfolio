import { describe, it, expect, vi } from "vitest";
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
  talks: [
    {
      title: "Test Talk",
      slug: "test",
      conference: "Conf 2024",
      location: "Las Vegas",
      date: "2024-01-01",
      summary: "x",
      body: "<p>hi</p>",
      permalink: "/talks/test",
    },
  ],
}));

import TalksPage from "@/app/talks/page";

describe("TalksPage", () => {
  it("renders the Talks eyebrow", () => {
    render(<TalksPage />);
    expect(screen.getByText("Talks")).toBeInTheDocument();
  });

  it("renders the headline", () => {
    render(<TalksPage />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /selected speaking engagements/i,
      }),
    ).toBeInTheDocument();
  });

  it("renders the mocked talk title", () => {
    render(<TalksPage />);
    expect(
      screen.getByRole("heading", { name: "Test Talk" }),
    ).toBeInTheDocument();
  });
});
