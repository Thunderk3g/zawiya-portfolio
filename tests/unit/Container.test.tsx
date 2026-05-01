import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

import { Container } from "@/components/layout/Container";

describe("Container", () => {
  it("renders children with default `default` variant", () => {
    render(
      <Container data-testid="c">
        <span>hello</span>
      </Container>,
    );
    const el = screen.getByTestId("c");
    expect(el).toBeInTheDocument();
    expect(el).toHaveClass("container-default");
    expect(el).toHaveClass("mx-auto");
    expect(el).toHaveClass("px-6");
    expect(el).toHaveClass("md:px-8");
    expect(screen.getByText("hello")).toBeInTheDocument();
  });

  it("applies the `reading` variant class", () => {
    render(<Container variant="reading" data-testid="c">x</Container>);
    expect(screen.getByTestId("c")).toHaveClass("container-reading");
  });

  it("applies the `default` variant class", () => {
    render(<Container variant="default" data-testid="c">x</Container>);
    expect(screen.getByTestId("c")).toHaveClass("container-default");
  });

  it("applies the `wide` variant class", () => {
    render(<Container variant="wide" data-testid="c">x</Container>);
    expect(screen.getByTestId("c")).toHaveClass("container-wide");
  });

  it("respects the `as` prop to render alternate elements", () => {
    render(
      <Container as="section" data-testid="c">
        section content
      </Container>,
    );
    const el = screen.getByTestId("c");
    expect(el.tagName).toBe("SECTION");
  });

  it("merges custom className alongside variant classes", () => {
    render(
      <Container className="bg-cream" data-testid="c">
        x
      </Container>,
    );
    const el = screen.getByTestId("c");
    expect(el).toHaveClass("container-default");
    expect(el).toHaveClass("bg-cream");
  });
});
