import Link from "next/link";
import type { Writing } from "#site/content";

import { cn } from "@/lib/utils";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

function formatDate(value: string | Date): string {
  const date = value instanceof Date ? value : new Date(value);
  return dateFormatter.format(date);
}

function toIsoString(value: string | Date): string {
  return value instanceof Date ? value.toISOString() : value;
}

export interface WritingCardProps {
  post: Writing;
  className?: string;
}

export function WritingCard({ post, className }: WritingCardProps) {
  const firstTag = post.tags[0];
  const eyebrowLabel = (firstTag ?? "Essay").toUpperCase();

  return (
    <Link href={`/writing/${post.slug}`} className={cn("block", className)}>
      <article className="group flex flex-col gap-3 py-6 border-b border-mist hover:border-oxblood transition-colors">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-oxblood">
          {eyebrowLabel}
        </span>
        <h3 className="font-display text-2xl md:text-3xl text-ink group-hover:text-oxblood transition-colors leading-tight">
          {post.title}
        </h3>
        <p className="text-slate text-base leading-relaxed line-clamp-2">
          {post.summary}
        </p>
        <div className="flex items-center gap-3 text-xs font-mono text-slate">
          <time dateTime={toIsoString(post.date)}>
            {formatDate(post.date)}
          </time>
          <span aria-hidden="true">·</span>
          <span>{post.readTime}</span>
        </div>
      </article>
    </Link>
  );
}

export default WritingCard;
