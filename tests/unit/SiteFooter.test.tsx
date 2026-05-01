import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...rest
  }: {
    href: string;
    children: React.ReactNode;
  } & React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={typeof href === "string" ? href : "#"} {...rest}>
      {children}
    </a>
  ),
}));

import { SiteFooter } from "@/components/layout/SiteFooter";
import { siteConfig } from "@/lib/site-config";

describe("SiteFooter", () => {
  it("renders the site name and current year copyright", () => {
    render(<SiteFooter />);
    const year = new Date().getFullYear();
    expect(
      screen.getByText(`© ${year} ${siteConfig.name}`),
    ).toBeInTheDocument();
  });

  it("renders email, github, and linkedin links", () => {
    render(<SiteFooter />);
    expect(screen.getByRole("link", { name: /email/i })).toBeInTheDocument();
    const github = screen.getByRole("link", { name: /github/i });
    expect(github).toHaveAttribute("href", siteConfig.social.github);
    const linkedin = screen.getByRole("link", { name: /linkedin/i });
    expect(linkedin).toHaveAttribute("href", siteConfig.social.linkedin);
  });

  it("renders system text with last build and commit", () => {
    render(<SiteFooter />);
    expect(screen.getByText(/last build:/i)).toBeInTheDocument();
    expect(screen.getByText(/commit:/i)).toBeInTheDocument();
  });

  it("uses a top border", () => {
    const { container } = render(<SiteFooter />);
    const footer = container.querySelector("footer");
    expect(footer).not.toBeNull();
    expect(footer).toHaveClass("border-t");
    expect(footer).toHaveClass("border-mist");
    expect(footer).toHaveClass("py-12");
  });
});
