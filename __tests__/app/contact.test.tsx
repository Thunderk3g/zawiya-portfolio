import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

import ContactPage from "@/app/contact/page";
import { siteConfig } from "@/lib/site-config";

describe("ContactPage", () => {
  it("renders the Get in touch headline", () => {
    render(<ContactPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: /get in touch/i }),
    ).toBeInTheDocument();
  });

  it("renders the email mailto link from site config", () => {
    render(<ContactPage />);
    const link = screen.getByRole("link", { name: siteConfig.social.email });
    expect(link).toHaveAttribute(
      "href",
      `mailto:${siteConfig.social.email}`,
    );
  });
});
