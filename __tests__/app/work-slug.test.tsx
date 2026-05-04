import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("next/link", () => ({
  __esModule: true,
  default: ({
    href,
    children,
    ...rest
  }: {
    href: string;
    children: React.ReactNode;
  } & React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={typeof href === "string" ? href : String(href)} {...rest}>
      {children}
    </a>
  ),
}));

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
}));

vi.mock("#site/content", () => ({
  work: [
    {
      title: "Test Engagement",
      slug: "test",
      summary: "A test engagement summary.",
      client: "Test Client",
      sector: "finance",
      type: "audit",
      year: 2024,
      featured: true,
      tools: ["Ghidra", "BloodHound"],
      body: "const {jsx} = arguments[0]; return { default: () => jsx('p', { children: 'mdx body content' }) };",
      permalink: "/work/test",
    },
  ],
}));

import WorkSlugPage, {
  generateStaticParams,
  generateMetadata,
} from "@/app/work/[slug]/page";

describe("/work/[slug] route", () => {
  it("generateStaticParams returns one param per work item", async () => {
    const params = await generateStaticParams();
    expect(params).toEqual([{ slug: "test" }]);
  });

  it("generateMetadata returns the post title and summary", async () => {
    const meta = await generateMetadata({
      params: Promise.resolve({ slug: "test" }),
    });
    expect(meta.title).toBe("Test Engagement");
    expect(meta.description).toBe("A test engagement summary.");
  });

  it("generateMetadata returns empty for unknown slug", async () => {
    const meta = await generateMetadata({
      params: Promise.resolve({ slug: "missing" }),
    });
    expect(meta).toEqual({});
  });

  it("renders the post header and MDX body", async () => {
    const ui = await WorkSlugPage({
      params: Promise.resolve({ slug: "test" }),
    });
    render(ui);
    expect(
      screen.getByRole("heading", { level: 1, name: "Test Engagement" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("A test engagement summary."),
    ).toBeInTheDocument();
    expect(screen.getByText("Ghidra")).toBeInTheDocument();
    expect(screen.getByText("BloodHound")).toBeInTheDocument();
    expect(screen.getByText("mdx body content")).toBeInTheDocument();
  });

  it("calls notFound for unknown slug", async () => {
    await expect(
      WorkSlugPage({ params: Promise.resolve({ slug: "missing" }) }),
    ).rejects.toThrow("NEXT_NOT_FOUND");
  });
});
