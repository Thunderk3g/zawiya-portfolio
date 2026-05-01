import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

import { Eyebrow } from "@/components/editorial/Eyebrow";

describe("Eyebrow", () => {
  it("renders a paragraph by default with monospace, uppercase, slate tracking", () => {
    render(<Eyebrow>Essay</Eyebrow>);
    const el = screen.getByText("Essay");
    expect(el.tagName).toBe("P");
    expect(el).toHaveClass("font-mono");
    expect(el).toHaveClass("uppercase");
    expect(el).toHaveClass("text-slate");
    expect(el).toHaveClass("tracking-[0.2em]");
  });

  it("respects the `as` prop", () => {
    render(<Eyebrow as="span">Case Study</Eyebrow>);
    const el = screen.getByText("Case Study");
    expect(el.tagName).toBe("SPAN");
  });

  it("merges custom className", () => {
    render(<Eyebrow className="mb-2">Talk</Eyebrow>);
    const el = screen.getByText("Talk");
    expect(el).toHaveClass("mb-2");
    expect(el).toHaveClass("font-mono");
  });
});
