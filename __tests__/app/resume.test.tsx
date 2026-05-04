import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("#site/content", () => ({
  certs: {
    items: [
      {
        name: "OSCP",
        issuer: "Offensive Security",
        year: 2018,
      },
    ],
  },
}));

import ResumePage from "@/app/resume/page";
import { siteConfig } from "@/lib/site-config";

describe("ResumePage", () => {
  it("renders the site name as the heading", () => {
    render(<ResumePage />);
    expect(
      screen.getByRole("heading", { level: 1, name: siteConfig.name }),
    ).toBeInTheDocument();
  });

  it("renders the Experience hairline section", () => {
    render(<ResumePage />);
    expect(
      screen.getByRole("separator", { name: /experience/i }),
    ).toBeInTheDocument();
  });

  it("renders the contact email link", () => {
    render(<ResumePage />);
    const links = screen.getAllByRole("link", {
      name: siteConfig.social.email,
    });
    expect(links.length).toBeGreaterThan(0);
    expect(links[0]).toHaveAttribute(
      "href",
      `mailto:${siteConfig.social.email}`,
    );
  });

  it("renders the Download PDF link", () => {
    render(<ResumePage />);
    const link = screen.getByRole("link", { name: /download pdf/i });
    expect(link).toHaveAttribute("href", "/resume.pdf");
  });
});
