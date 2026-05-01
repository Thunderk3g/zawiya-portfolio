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

import { WorkCard } from "@/components/cards/WorkCard";

const mockWork = {
  slug: "firmware-pentest",
  title: "Firmware pentest of an industrial gateway",
  client: "Anonymized OEM",
  sector: "hardware",
  type: "pentest",
  year: 2024,
  summary: "Black-box assessment of a BACnet/IP gateway.",
  tools: ["Ghidra"],
  featured: false,
  body: "<p>body</p>",
  permalink: "/work/firmware-pentest",
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
} as any;

describe("WorkCard", () => {
  it("renders the title and summary", () => {
    render(<WorkCard item={mockWork} />);
    expect(
      screen.getByRole("heading", {
        name: "Firmware pentest of an industrial gateway",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Black-box assessment of a BACnet/IP gateway."),
    ).toBeInTheDocument();
  });

  it("renders the type uppercased as eyebrow", () => {
    render(<WorkCard item={mockWork} />);
    expect(screen.getByText("PENTEST")).toBeInTheDocument();
  });

  it("renders client, sector, and year in the footer", () => {
    render(<WorkCard item={mockWork} />);
    expect(screen.getByText("Anonymized OEM")).toBeInTheDocument();
    expect(screen.getByText("hardware")).toBeInTheDocument();
    expect(screen.getByText("2024")).toBeInTheDocument();
  });

  it("links to the work slug", () => {
    render(<WorkCard item={mockWork} />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/work/firmware-pentest");
  });
});
