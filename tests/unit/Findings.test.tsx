import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";

import { Findings, FindingsItem } from "@/components/mdx/Findings";

describe("Findings", () => {
  it("renders an <ol> wrapper", () => {
    const { container } = render(
      <Findings>
        <FindingsItem severity="low" title="One">first</FindingsItem>
      </Findings>,
    );
    const ol = container.querySelector("ol");
    expect(ol).not.toBeNull();
  });

  it("numbers items sequentially starting at 1", () => {
    render(
      <Findings>
        <FindingsItem severity="low" title="Alpha">a</FindingsItem>
        <FindingsItem severity="medium" title="Beta">b</FindingsItem>
        <FindingsItem severity="high" title="Gamma">c</FindingsItem>
      </Findings>,
    );
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(3);
    expect(items[0]!.textContent).toContain("1");
    expect(items[1]!.textContent).toContain("2");
    expect(items[2]!.textContent).toContain("3");
  });

  it("renders the correct severity label per item", () => {
    render(
      <Findings>
        <FindingsItem severity="low" title="L">x</FindingsItem>
        <FindingsItem severity="medium" title="M">x</FindingsItem>
        <FindingsItem severity="high" title="H">x</FindingsItem>
        <FindingsItem severity="critical" title="C">x</FindingsItem>
      </Findings>,
    );
    expect(screen.getByText("LOW")).toBeInTheDocument();
    expect(screen.getByText("MEDIUM")).toBeInTheDocument();
    expect(screen.getByText("HIGH")).toBeInTheDocument();
    expect(screen.getByText("CRITICAL")).toBeInTheDocument();
  });

  it("colors the critical label oxblood", () => {
    render(
      <Findings>
        <FindingsItem severity="critical" title="C">body</FindingsItem>
      </Findings>,
    );
    const label = screen.getByText("CRITICAL");
    expect(label.className).toContain("text-oxblood");
  });

  it("uses sand opacity for non-critical and oxblood for critical via data attribute", () => {
    render(
      <Findings>
        <FindingsItem severity="low" title="L">x</FindingsItem>
        <FindingsItem severity="critical" title="C">x</FindingsItem>
      </Findings>,
    );
    const items = screen.getAllByRole("listitem");
    expect(items[0]!.getAttribute("data-severity")).toBe("low");
    expect(items[0]!.className).toContain("border-sand/25");
    expect(items[1]!.getAttribute("data-severity")).toBe("critical");
    expect(items[1]!.className).toContain("border-oxblood");
  });

  it("parses MDX-shaped <ul>/<li> children with severity prefix", () => {
    render(
      <Findings>
        <ul>
          <li>severity: critical — Persistence across reset.</li>
          <li>severity: high — Bootloader root in seconds.</li>
          <li>severity: medium — Cookie key derived from MAC.</li>
        </ul>
      </Findings>,
    );
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(3);
    expect(within(items[0]!).getByText("CRITICAL")).toBeInTheDocument();
    expect(within(items[1]!).getByText("HIGH")).toBeInTheDocument();
    expect(within(items[2]!).getByText("MEDIUM")).toBeInTheDocument();
    expect(items[0]!.textContent).toContain("Persistence across reset.");
  });
});
