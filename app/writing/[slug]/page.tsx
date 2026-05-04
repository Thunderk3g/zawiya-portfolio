import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import * as runtime from "react/jsx-runtime";
import { writing } from "#site/content";

import { Container } from "@/components/layout/Container";
import { Hairline } from "@/components/layout/Hairline";
import { Eyebrow } from "@/components/editorial/Eyebrow";
import { DisplayHeading } from "@/components/editorial/DisplayHeading";
import { Dek } from "@/components/editorial/Dek";
import { getMDXComponents } from "@/lib/mdx-components";
import { JsonLd } from "@/components/JsonLd";
import { blogPostingSchema } from "@/lib/structured-data";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

type MDXModule = {
  default: React.ComponentType<{
    components?: Record<string, React.ComponentType<unknown>>;
  }>;
};

function getMDXComponent(code: string): MDXModule["default"] {
  const fn = new Function(code) as (
    runtime: typeof import("react/jsx-runtime"),
  ) => MDXModule;
  return fn(runtime).default;
}

export async function generateStaticParams() {
  return writing.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = writing.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
  };
}

export default async function WritingPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = writing.find((p) => p.slug === slug);
  if (!post) {
    notFound();
  }

  const MDXContent = getMDXComponent(post.body);
  const formattedDate = dateFormatter.format(new Date(post.date));

  return (
    <Container variant="reading" as="article" className="py-12 md:py-20">
      <JsonLd
        data={blogPostingSchema({
          title: post.title,
          summary: post.summary,
          slug: post.slug,
          date: post.date,
          tags: post.tags,
        })}
      />
      <header className="flex flex-col gap-6">
        <Eyebrow>
          <time dateTime={new Date(post.date).toISOString()}>
            {formattedDate}
          </time>
          {" · "}
          {post.readTime}
        </Eyebrow>
        <DisplayHeading as="h1" size="hero">
          {post.title}
        </DisplayHeading>
        <Dek>{post.summary}</Dek>
        {post.tags.length > 0 && (
          <ul className="flex flex-wrap items-center gap-2 list-none p-0 m-0">
            {post.tags.map((tag) => (
              <li key={tag}>
                <span className="font-mono text-xs uppercase tracking-wider px-2 py-1 bg-mist/40 text-ink/80">
                  {tag}
                </span>
              </li>
            ))}
          </ul>
        )}
      </header>

      <div className="mt-10">
        <Hairline />
      </div>

      <div className="mt-10 space-y-6 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:mt-12 [&_h2]:mb-4 [&_h3]:font-display [&_h3]:text-xl [&_h3]:mt-8 [&_h3]:mb-3 [&_p]:leading-relaxed [&_p]:text-ink/90 [&_p]:my-4 [&_a]:underline [&_a]:underline-offset-4 [&_a]:decoration-sand [&_li]:my-1 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_blockquote]:border-l-2 [&_blockquote]:border-sand [&_blockquote]:pl-4 [&_blockquote]:italic [&_code]:font-mono [&_code]:text-sm [&_code]:bg-mist/40 [&_code]:px-1 [&_code]:rounded">
        <MDXContent components={getMDXComponents() as Record<string, React.ComponentType<unknown>>} />
      </div>

      <div className="mt-16">
        <Hairline />
        <p className="mt-8 font-mono text-xs tracking-[0.2em] uppercase">
          <Link
            href="/writing"
            className="text-oxblood hover:text-ink underline underline-offset-4 transition-colors"
          >
            ← Back to writing
          </Link>
        </p>
      </div>
    </Container>
  );
}
