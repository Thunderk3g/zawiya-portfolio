import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

import { Dek } from "@/components/editorial/Dek";

describe("Dek", () => {
  it("renders a paragraph with secondary text classes", () => {
    render(<Dek>A short summary line.</Dek>);
    const el = screen.getByText("A short summary line.");
    expect(el.tagName).toBe("P");
    expect(el).toHaveClass("text-slate");
    expect(el).toHaveClass("text-lg");
    expect(el).toHaveClass("md:text-xl");
    expect(el).toHaveClass("font-sans");
    expect(el).toHaveClass("leading-relaxed");
  });

  it("merges custom className", () => {
    render(<Dek className="mt-4">Dek</Dek>);
    const el = screen.getByText("Dek");
    expect(el).toHaveClass("mt-4");
    expect(el).toHaveClass("text-lg");
  });
});
