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

import AboutPage from "@/app/about/page";

describe("AboutPage", () => {
  it("renders the About eyebrow", () => {
    render(<AboutPage />);
    expect(screen.getByText("About")).toBeInTheDocument();
  });

  it("renders the personal positioning headline", () => {
    render(<AboutPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: /find the bugs/i }),
    ).toBeInTheDocument();
  });

  it("renders the Approach hairline section", () => {
    render(<AboutPage />);
    expect(screen.getByRole("separator", { name: /approach/i })).toBeInTheDocument();
  });

  it("renders certifications from velite content", () => {
    render(<AboutPage />);
    expect(screen.getByText("OSCP")).toBeInTheDocument();
  });
});
