import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { CertGrid } from "@/components/cards/CertGrid";

const certsWithLink = [
  {
    name: "OSCP",
    issuer: "Offensive Security",
    year: 2018,
    link: "https://www.offsec.com/courses/pen-200/",
  },
  {
    name: "CISSP",
    issuer: "ISC2",
    year: 2021,
  },
];

describe("CertGrid", () => {
  it("renders all certs with name, issuer, and year", () => {
    render(<CertGrid certs={certsWithLink} />);
    expect(screen.getByText("OSCP")).toBeInTheDocument();
    expect(screen.getByText("Offensive Security")).toBeInTheDocument();
    expect(screen.getByText("2018")).toBeInTheDocument();
    expect(screen.getByText("CISSP")).toBeInTheDocument();
    expect(screen.getByText("ISC2")).toBeInTheDocument();
    expect(screen.getByText("2021")).toBeInTheDocument();
  });

  it("renders an external link with target=_blank when link is provided", () => {
    render(<CertGrid certs={certsWithLink} />);
    const link = screen.getByRole("link", { name: /OSCP/ });
    expect(link).toHaveAttribute(
      "href",
      "https://www.offsec.com/courses/pen-200/",
    );
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", expect.stringContaining("noreferrer"));
  });

  it("does not wrap a cert without a link in an anchor", () => {
    render(<CertGrid certs={certsWithLink} />);
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(screen.queryByRole("link", { name: /CISSP/ })).not.toBeInTheDocument();
  });

  it("renders the right number of list items", () => {
    render(<CertGrid certs={certsWithLink} />);
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(2);
  });
});
