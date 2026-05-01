import { defineConfig, defineCollection, s } from "velite";
import rehypeShiki from "@shikijs/rehype";

const computeReadTime = (body: string): string => {
  const words = body.trim().split(/\s+/g).length;
  const minutes = Math.max(1, Math.round(words / 220));
  return `${minutes} min read`;
};

const work = defineCollection({
  name: "Work",
  pattern: "work/**/*.mdx",
  schema: s
    .object({
      title: s.string().max(120),
      client: s.string(),
      sector: s.string(),
      type: s.enum(["pentest", "audit", "tool", "research"]),
      year: s.number().int().min(1990).max(2100),
      summary: s.string().max(280),
      tools: s.array(s.string()).default([]),
      heroImage: s.string().optional(),
      featured: s.boolean().default(false),
      slug: s.path(),
      body: s.mdx(),
    })
    .transform((data) => ({
      ...data,
      slug: data.slug.replace(/^work\//, ""),
      permalink: `/work/${data.slug.replace(/^work\//, "")}`,
    })),
});

const writing = defineCollection({
  name: "Writing",
  pattern: "writing/**/*.mdx",
  schema: s
    .object({
      title: s.string().max(160),
      date: s.isodate(),
      summary: s.string().max(280),
      tags: s.array(s.string()).default([]),
      slug: s.path(),
      body: s.mdx(),
      raw: s.raw(),
    })
    .transform((data) => ({
      ...data,
      slug: data.slug.replace(/^writing\//, ""),
      permalink: `/writing/${data.slug.replace(/^writing\//, "")}`,
      readTime: computeReadTime(data.raw),
    })),
});

const talks = defineCollection({
  name: "Talks",
  pattern: "talks/**/*.mdx",
  schema: s
    .object({
      title: s.string().max(160),
      conference: s.string(),
      date: s.isodate(),
      location: s.string(),
      video: s.string().url().optional(),
      slides: s.string().url().optional(),
      summary: s.string().max(280),
      slug: s.path(),
      body: s.mdx(),
    })
    .transform((data) => ({
      ...data,
      slug: data.slug.replace(/^talks\//, ""),
      permalink: `/talks/${data.slug.replace(/^talks\//, "")}`,
    })),
});

const certs = defineCollection({
  name: "Certs",
  pattern: "certs.json",
  single: true,
  schema: s.object({
    items: s.array(
      s.object({
        name: s.string(),
        issuer: s.string(),
        year: s.number().int(),
        link: s.string().url().optional(),
      }),
    ),
  }),
});

export default defineConfig({
  root: "content",
  output: {
    data: ".velite",
    assets: "public/static",
    base: "/static/",
    name: "[name]-[hash:6].[ext]",
    clean: true,
  },
  collections: { work, writing, talks, certs },
  mdx: {
    rehypePlugins: [
      [
        rehypeShiki,
        {
          theme: "github-light",
        },
      ],
    ],
  },
});
