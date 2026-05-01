import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

import { Footnote, FootnoteRef } from "@/components/editorial/Footnote";

describe("FootnoteRef", () => {
  it("renders a superscript anchor with correct href and id", () => {
    render(<FootnoteRef n={3} />);
    const anchor = screen.getByRole("link", { name: /footnote 3/i });
    expect(anchor).toHaveAttribute("href", "#fn-3");
    expect(anchor).toHaveAttribute("id", "fnref-3");
    expect(anchor.tagName).toBe("A");
    expect(anchor.parentElement?.tagName).toBe("SUP");
    expect(anchor).toHaveClass("font-mono");
    expect(anchor).toHaveClass("bg-sand/60");
    expect(anchor).toHaveClass("rounded-full");
    expect(anchor.textContent).toBe("3");
  });
});

describe("Footnote", () => {
  it("renders an aside with id, number, content, and back-link", () => {
    render(<Footnote n={2}>This is the note body.</Footnote>);
    const aside = document.getElementById("fn-2");
    expect(aside).not.toBeNull();
    expect(aside?.tagName).toBe("ASIDE");
    expect(aside).toHaveClass("border-t");
    expect(aside).toHaveClass("border-mist");
    expect(aside).toHaveClass("text-slate");

    expect(screen.getByText(/This is the note body/)).toBeInTheDocument();
    expect(screen.getByText("2.")).toHaveClass("font-mono");

    const back = screen.getByRole("link", { name: /back to reference 2/i });
    expect(back).toHaveAttribute("href", "#fnref-2");
    expect(back.textContent).toBe("↩");
    expect(back).toHaveClass("text-oxblood");
  });
});
