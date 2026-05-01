import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { Aside } from "@/components/mdx/Aside";

describe("Aside", () => {
  it("renders children", () => {
    render(<Aside>margin note</Aside>);
    expect(screen.getByText("margin note")).toBeInTheDocument();
  });

  it("applies italic styling and a sand left border", () => {
    const { container } = render(<Aside>x</Aside>);
    const aside = container.querySelector("aside");
    expect(aside).not.toBeNull();
    expect(aside!.className).toContain("italic");
    expect(aside!.className).toContain("border-sand");
    expect(aside!.className).toContain("border-l-4");
  });

  it("applies the desktop float utilities", () => {
    const { container } = render(<Aside>x</Aside>);
    const aside = container.querySelector("aside");
    expect(aside!.className).toContain("md:float-right");
    expect(aside!.className).toContain("md:w-64");
    expect(aside!.className).toContain("md:ml-8");
  });

  it("forwards a className prop", () => {
    const { container } = render(<Aside className="extra-class">x</Aside>);
    const aside = container.querySelector("aside");
    expect(aside!.className).toContain("extra-class");
  });
});
