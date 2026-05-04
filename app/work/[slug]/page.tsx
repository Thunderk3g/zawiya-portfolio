import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import * as jsxRuntime from "react/jsx-runtime";
import { work } from "#site/content";

import { Container } from "@/components/layout/Container";
import { Hairline } from "@/components/layout/Hairline";
import { Eyebrow } from "@/components/editorial/Eyebrow";
import { DisplayHeading } from "@/components/editorial/DisplayHeading";
import { Dek } from "@/components/editorial/Dek";
import { getMDXComponents } from "@/lib/mdx-components";
import { JsonLd } from "@/components/JsonLd";
import { articleSchema } from "@/lib/structured-data";

type WorkPost = (typeof work)[number];

type MDXModule = {
  default: (props: {
    components?: Record<string, unknown>;
  }) => React.ReactElement;
};

function compileMDX(body: string): MDXModule {
  const fn = new Function(body) as (runtime: unknown) => MDXModule;
  return fn(jsxRuntime);
}

export async function generateStaticParams() {
  return work.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = work.find((item) => item.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
  };
}

export default async function WorkSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post: WorkPost | undefined = work.find((item) => item.slug === slug);
  if (!post) {
    notFound();
  }

  const { default: MDXContent } = compileMDX(post.body);

  return (
    <main>
      <JsonLd
        data={articleSchema({
          title: post.title,
          summary: post.summary,
          slug: post.slug,
          year: post.year,
        })}
      />
      <Container variant="reading" as="article" className="py-12 md:py-20">
        <header>
          <Eyebrow>
            {post.type.toUpperCase()} · {post.year}
          </Eyebrow>
          <DisplayHeading as="h1" size="hero" className="mt-4">
            {post.title}
          </DisplayHeading>
          <Dek className="mt-6">{post.summary}</Dek>
          <p className="text-slate mt-4 font-mono text-xs tracking-wider uppercase">
            {post.client} · {post.sector}
          </p>
          {post.tools.length > 0 ? (
            <ul className="mt-6 flex flex-wrap gap-2">
              {post.tools.map((tool) => (
                <li
                  key={tool}
                  className="bg-mist/40 text-ink/80 px-2 py-1 font-mono text-xs uppercase tracking-wider"
                >
                  {tool}
                </li>
              ))}
            </ul>
          ) : null}
        </header>

        <div className="mt-12">
          <Hairline />
        </div>

        <div className="mt-10 space-y-6 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:text-oxblood [&_h2]:mt-12 [&_h2]:mb-4 [&_h3]:font-display [&_h3]:text-xl [&_h3]:text-ink [&_h3]:mt-8 [&_h3]:mb-3 [&_p]:leading-relaxed [&_p]:text-ink/90 [&_p]:text-base [&_a]:underline [&_a]:underline-offset-4 [&_a]:decoration-sand [&_li]:my-1 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_code]:font-mono [&_code]:text-sm [&_code]:bg-mist/40 [&_code]:px-1 [&_code]:py-0.5 [&_code]:rounded">
          <MDXContent components={getMDXComponents()} />
        </div>

        <div className="mt-16">
          <Hairline />
        </div>

        <p className="text-slate mt-8 font-mono text-xs tracking-wider uppercase">
          <Link
            href="/work"
            className="text-oxblood hover:text-ink underline underline-offset-4 transition-colors"
          >
            ← All work
          </Link>
        </p>
      </Container>
    </main>
  );
}
