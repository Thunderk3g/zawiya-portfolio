import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

import { DisplayHeading } from "@/components/editorial/DisplayHeading";

describe("DisplayHeading", () => {
  it("renders an h2 by default with default `lg` size", () => {
    render(<DisplayHeading>Hello</DisplayHeading>);
    const el = screen.getByText("Hello");
    expect(el.tagName).toBe("H2");
    expect(el).toHaveClass("font-display");
    expect(el).toHaveClass("text-oxblood");
    expect(el).toHaveClass("text-3xl");
    expect(el).toHaveClass("md:text-5xl");
  });

  it("renders alternate heading element via `as`", () => {
    render(<DisplayHeading as="h1">Title</DisplayHeading>);
    const el = screen.getByText("Title");
    expect(el.tagName).toBe("H1");
  });

  it("applies hero size classes", () => {
    render(
      <DisplayHeading as="h1" size="hero">
        Hero Headline
      </DisplayHeading>,
    );
    const el = screen.getByText("Hero Headline");
    expect(el).toHaveClass("text-5xl");
    expect(el).toHaveClass("md:text-7xl");
    expect(el).toHaveClass("font-semibold");
  });

  it("applies md size classes", () => {
    render(<DisplayHeading size="md">Medium</DisplayHeading>);
    const el = screen.getByText("Medium");
    expect(el).toHaveClass("text-2xl");
    expect(el).toHaveClass("md:text-3xl");
  });

  it("applies dropCap first-letter styling", () => {
    render(<DisplayHeading dropCap>Once upon a time</DisplayHeading>);
    const el = screen.getByText("Once upon a time");
    expect(el).toHaveClass("first-letter:float-left");
    expect(el).toHaveClass("first-letter:font-display");
    expect(el).toHaveClass("first-letter:text-7xl");
    expect(el).toHaveClass("first-letter:text-oxblood");
  });

  it("does not apply dropCap class by default", () => {
    render(<DisplayHeading>Plain</DisplayHeading>);
    const el = screen.getByText("Plain");
    expect(el).not.toHaveClass("first-letter:float-left");
  });
});
