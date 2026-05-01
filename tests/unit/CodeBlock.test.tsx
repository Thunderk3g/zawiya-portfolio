import * as React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, act, fireEvent } from "@testing-library/react";

import { CodeBlock } from "@/components/mdx/CodeBlock";

const writeText = vi.fn().mockResolvedValue(undefined);

describe("CodeBlock", () => {
  beforeEach(() => {
    writeText.mockClear();
    Object.assign(navigator, { clipboard: { writeText } });
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders a filename header when filename is provided", () => {
    render(<CodeBlock filename="server.ts" code="const x = 1;" />);
    expect(screen.getByText("server.ts")).toBeInTheDocument();
  });

  it("falls back to language when filename is absent", () => {
    render(<CodeBlock language="ts" code="const x = 1;" />);
    expect(screen.getByText("ts")).toBeInTheDocument();
  });

  it("renders raw code in a <pre>", () => {
    const { container } = render(<CodeBlock code="hello world" />);
    const pre = container.querySelector("pre");
    expect(pre).not.toBeNull();
    expect(pre!.textContent).toContain("hello world");
  });

  it("renders pre-highlighted children when code prop is absent", () => {
    const { container } = render(
      <CodeBlock>
        <code className="hl">pre-highlighted</code>
      </CodeBlock>,
    );
    expect(container.querySelector("code.hl")).not.toBeNull();
  });

  it("copies code to clipboard on click and toggles to 'Copied'", async () => {
    render(<CodeBlock filename="ex.ts" code="const x = 42;" />);
    const button = screen.getByRole("button", { name: /copy code/i });

    await act(async () => {
      fireEvent.click(button);
      // Allow the awaited writeText promise to resolve.
      await Promise.resolve();
    });

    expect(writeText).toHaveBeenCalledWith("const x = 42;");
    expect(screen.getByRole("button", { name: /copied/i })).toBeInTheDocument();

    // After 1.5s the button reverts.
    await act(async () => {
      vi.advanceTimersByTime(1600);
    });
    expect(
      screen.getByRole("button", { name: /copy code/i }),
    ).toBeInTheDocument();
  });
});
