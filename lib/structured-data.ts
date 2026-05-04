import { siteConfig } from "@/lib/site-config";

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.author,
    description: siteConfig.description,
    url: siteConfig.url,
    sameAs: [siteConfig.social.github, siteConfig.social.linkedin].filter(
      Boolean,
    ),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
  };
}

export function blogPostingSchema(post: {
  title: string;
  summary: string;
  slug: string;
  date: string;
  tags?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    author: { "@type": "Person", name: siteConfig.author },
    url: `${siteConfig.url}/writing/${post.slug}`,
    keywords: post.tags?.join(", "),
  };
}

export function articleSchema(item: {
  title: string;
  summary: string;
  slug: string;
  year: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: item.title,
    description: item.summary,
    datePublished: `${item.year}-01-01`,
    author: { "@type": "Person", name: siteConfig.author },
    url: `${siteConfig.url}/work/${item.slug}`,
  };
}
