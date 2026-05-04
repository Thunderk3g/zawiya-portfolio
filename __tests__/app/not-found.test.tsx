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

import NotFound from "@/app/not-found";

describe("NotFound", () => {
  it("renders the 404 eyebrow", () => {
    render(<NotFound />);
    expect(screen.getByText(/404 · Not Found/i)).toBeInTheDocument();
  });

  it("renders the editorial headline", () => {
    render(<NotFound />);
    expect(
      screen.getByRole("heading", { name: /This route returned no signal\./i }),
    ).toBeInTheDocument();
  });

  it("links back to the home page", () => {
    render(<NotFound />);
    const link = screen.getByRole("link", { name: /Return to the index/i });
    expect(link).toHaveAttribute("href", "/");
  });
});
