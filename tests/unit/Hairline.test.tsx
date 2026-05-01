import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

import { Hairline } from "@/components/layout/Hairline";

describe("Hairline", () => {
  it("renders a 1px divider without a label", () => {
    const { container } = render(<Hairline />);
    const el = container.firstChild as HTMLElement;
    expect(el).toBeInTheDocument();
    expect(el).toHaveAttribute("role", "separator");
    expect(el).toHaveClass("h-px");
    expect(el).toHaveClass("bg-mist");
    expect(el).toHaveClass("w-full");
  });

  it("renders flanking lines and a centered label when label is provided", () => {
    render(<Hairline label="Section" />);
    const labelEl = screen.getByText("Section");
    expect(labelEl).toBeInTheDocument();
    expect(labelEl).toHaveClass("font-mono");
    expect(labelEl).toHaveClass("uppercase");
    expect(labelEl).toHaveClass("text-slate");
    expect(labelEl).toHaveClass("tracking-[0.2em]");

    const wrapper = screen.getByRole("separator", { name: "Section" });
    expect(wrapper).toHaveClass("flex");
    // two flanking spans inside
    const spans = wrapper.querySelectorAll("span.bg-mist.h-px.flex-1");
    expect(spans.length).toBe(2);
  });

  it("forwards className", () => {
    const { container } = render(<Hairline className="my-8" />);
    const el = container.firstChild as HTMLElement;
    expect(el).toHaveClass("my-8");
  });
});
