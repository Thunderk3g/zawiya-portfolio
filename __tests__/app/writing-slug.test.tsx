import { describe, expect, it, vi } from "vitest";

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
  writing: [
    {
      title: "Test Essay",
      slug: "test",
      summary: "A short summary for testing.",
      date: "2024-01-15T00:00:00.000Z",
      readTime: "3 min read",
      tags: ["security", "ops"],
      body:
        "const{Fragment:e,jsx:t,jsxs:n}=arguments[0];" +
        "function _C(){return t('p',{children:'Hello from MDX body.'})}" +
        "return{default:function(p){return _C(p)}};",
      raw: "Hello from MDX body.",
      permalink: "/writing/test",
    },
  ],
}));

import WritingPostPage, {
  generateStaticParams,
  generateMetadata,
} from "@/app/writing/[slug]/page";
import { render, screen } from "@testing-library/react";

describe("/writing/[slug] page", () => {
  it("generateStaticParams returns one entry per writing item", async () => {
    const params = await generateStaticParams();
    expect(params).toEqual([{ slug: "test" }]);
  });

  it("generateMetadata returns title and description for a known slug", async () => {
    const metadata = await generateMetadata({
      params: Promise.resolve({ slug: "test" }),
    });
    expect(metadata.title).toBe("Test Essay");
    expect(metadata.description).toBe("A short summary for testing.");
  });

  it("generateMetadata returns empty object for unknown slug", async () => {
    const metadata = await generateMetadata({
      params: Promise.resolve({ slug: "nope" }),
    });
    expect(metadata).toEqual({});
  });

  it("renders the essay header, tags, and MDX body content", async () => {
    const ui = await WritingPostPage({
      params: Promise.resolve({ slug: "test" }),
    });
    render(ui);

    expect(
      screen.getByRole("heading", { level: 1, name: "Test Essay" }),
    ).toBeInTheDocument();
    expect(screen.getByText("A short summary for testing.")).toBeInTheDocument();
    expect(screen.getByText("security")).toBeInTheDocument();
    expect(screen.getByText("ops")).toBeInTheDocument();
    expect(screen.getByText(/3 min read/)).toBeInTheDocument();
    expect(screen.getByText("Hello from MDX body.")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Back to writing/i }),
    ).toHaveAttribute("href", "/writing");
  });

  it("calls notFound() when slug does not exist", async () => {
    await expect(
      WritingPostPage({ params: Promise.resolve({ slug: "missing" }) }),
    ).rejects.toThrow("NEXT_NOT_FOUND");
  });
});
