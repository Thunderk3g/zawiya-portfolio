import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

vi.mock("next/navigation", () => ({
  usePathname: () => "/about",
}));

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

import { SiteHeader } from "@/components/layout/SiteHeader";
import { siteConfig } from "@/lib/site-config";

describe("SiteHeader", () => {
  beforeEach(() => {
    // ensure window.scrollY exists
    Object.defineProperty(window, "scrollY", { value: 0, writable: true });
  });

  it("renders the site name as a home link", () => {
    render(<SiteHeader />);
    const home = screen.getByRole("link", { name: siteConfig.name });
    expect(home).toHaveAttribute("href", "/");
  });

  it("renders all primary nav links", () => {
    render(<SiteHeader />);
    const nav = screen.getByRole("navigation", { name: /primary/i });
    expect(nav).toBeInTheDocument();
    for (const label of ["About", "Work", "Writing", "Talks", "Résumé", "Contact"]) {
      const links = screen.getAllByRole("link", { name: label });
      expect(links.length).toBeGreaterThan(0);
    }
  });

  it("marks the active route with oxblood underline", () => {
    render(<SiteHeader />);
    // pathname is mocked as /about, About should be active
    const aboutLinks = screen.getAllByRole("link", { name: "About" });
    const activeAbout = aboutLinks.find((a) =>
      a.getAttribute("aria-current") === "page",
    );
    expect(activeAbout).toBeDefined();
    expect(activeAbout).toHaveClass("text-oxblood");
    expect(activeAbout).toHaveClass("underline");
    expect(activeAbout).toHaveClass("underline-offset-4");
  });

  it("renders a hamburger button for mobile breakpoint", () => {
    render(<SiteHeader />);
    const button = screen.getByRole("button", { name: /open menu/i });
    expect(button).toBeInTheDocument();
  });

  it("is sticky and z-index 50", () => {
    const { container } = render(<SiteHeader />);
    const header = container.querySelector("header");
    expect(header).not.toBeNull();
    expect(header).toHaveClass("sticky");
    expect(header).toHaveClass("top-0");
    expect(header).toHaveClass("z-50");
  });
});
