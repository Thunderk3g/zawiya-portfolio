import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

import { PullQuote } from "@/components/editorial/PullQuote";

describe("PullQuote", () => {
  it("renders a blockquote with editorial styling", () => {
    render(<PullQuote>Words as architecture.</PullQuote>);
    const quote = screen.getByText("Words as architecture.");
    const wrapper = quote.closest("blockquote");
    expect(wrapper).not.toBeNull();
    expect(wrapper).toHaveClass("border-l-4");
    expect(wrapper).toHaveClass("border-oxblood");
    expect(wrapper).toHaveClass("bg-sand/30");
    expect(wrapper).toHaveClass("font-display");
    expect(wrapper).toHaveClass("italic");
  });

  it("renders citation with em-dash when `cite` is provided", () => {
    render(
      <PullQuote cite="Zawiya, 2026">
        Security is a posture, not a product.
      </PullQuote>,
    );
    const cite = screen.getByText("— Zawiya, 2026");
    expect(cite).toBeInTheDocument();
    expect(cite.tagName).toBe("CITE");
    expect(cite).toHaveClass("font-mono");
    expect(cite).toHaveClass("text-sm");
    expect(cite).toHaveClass("text-slate");
    expect(cite).toHaveClass("not-italic");
  });

  it("does not render a cite element when `cite` is omitted", () => {
    const { container } = render(<PullQuote>Plain quote.</PullQuote>);
    expect(container.querySelector("cite")).toBeNull();
  });
});
