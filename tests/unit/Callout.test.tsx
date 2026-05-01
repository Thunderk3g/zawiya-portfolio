import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { Callout } from "@/components/mdx/Callout";

describe("Callout", () => {
  it("renders children", () => {
    render(<Callout>Body content</Callout>);
    expect(screen.getByText("Body content")).toBeInTheDocument();
  });

  it("renders the title when provided", () => {
    render(<Callout title="Heads up">body</Callout>);
    expect(screen.getByText("Heads up")).toBeInTheDocument();
  });

  it("defaults to type='note' and renders the BookOpen icon", () => {
    const { container } = render(<Callout>note body</Callout>);
    expect(container.querySelector("[data-callout-type='note']")).not.toBeNull();
    expect(screen.getByRole("img", { name: "Note" })).toBeInTheDocument();
  });

  it("renders the Info icon for type='info'", () => {
    const { container } = render(<Callout type="info">info body</Callout>);
    expect(container.querySelector("[data-callout-type='info']")).not.toBeNull();
    expect(screen.getByRole("img", { name: "Info" })).toBeInTheDocument();
  });

  it("renders the AlertTriangle icon for type='warning' and uses heavier left border", () => {
    const { container } = render(<Callout type="warning">warn body</Callout>);
    const root = container.querySelector("[data-callout-type='warning']");
    expect(root).not.toBeNull();
    expect(root!.className).toContain("border-l-oxblood");
    expect(screen.getByRole("img", { name: "Warning" })).toBeInTheDocument();
  });

  it("uses a monochrome background regardless of type", () => {
    const { container } = render(<Callout type="info">x</Callout>);
    const root = container.querySelector("aside");
    expect(root!.className).toContain("bg-cream");
  });
});
