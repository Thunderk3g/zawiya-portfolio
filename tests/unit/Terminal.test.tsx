import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { Terminal } from "@/components/mdx/Terminal";

describe("Terminal", () => {
  it("renders the default '$' prompt and children", () => {
    render(<Terminal>npm run build</Terminal>);
    expect(screen.getByText("$")).toBeInTheDocument();
    expect(screen.getByText("npm run build")).toBeInTheDocument();
  });

  it("renders a custom prompt", () => {
    render(<Terminal prompt="zawiya:~$">whoami</Terminal>);
    expect(screen.getByText("zawiya:~$")).toBeInTheDocument();
  });

  it("uses the ink (dark) background", () => {
    const { container } = render(<Terminal>x</Terminal>);
    const root = container.querySelector("[data-terminal]");
    expect(root).not.toBeNull();
    expect(root!.className).toContain("bg-ink");
  });

  it("preserves whitespace in output", () => {
    const { container } = render(
      <Terminal prompt="$">{"line1\nline2"}</Terminal>,
    );
    const pre = container.querySelector("pre");
    expect(pre!.className).toContain("whitespace-pre-wrap");
    expect(pre!.textContent).toContain("line1\nline2");
  });
});
