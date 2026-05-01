import Link from "next/link";
import type { Writing } from "#site/content";

import { cn } from "@/lib/utils";

const shortDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
});

function toDate(value: string | Date): Date {
  return value instanceof Date ? value : new Date(value);
}

function toIsoString(value: string | Date): string {
  return value instanceof Date ? value.toISOString() : value;
}

function formatShortDate(value: string | Date): string {
  return shortDateFormatter.format(toDate(value));
}

function getYear(value: string | Date): number {
  return toDate(value).getFullYear();
}

export interface WritingListProps {
  posts: Writing[];
  className?: string;
}

export function WritingList({ posts, className }: WritingListProps) {
  const sorted = [...posts].sort(
    (a, b) => toDate(b.date).getTime() - toDate(a.date).getTime(),
  );

  const groups: Array<{ year: number; posts: Writing[] }> = [];
  for (const post of sorted) {
    const year = getYear(post.date);
    const last = groups[groups.length - 1];
    if (last && last.year === year) {
      last.posts.push(post);
    } else {
      groups.push({ year, posts: [post] });
    }
  }

  return (
    <div className={cn("flex flex-col", className)}>
      {groups.map((group) => (
        <section key={group.year} aria-labelledby={`writing-year-${group.year}`}>
          <div className="flex items-center gap-4 my-8">
            <span className="h-px flex-1 bg-mist" aria-hidden="true" />
            <span
              id={`writing-year-${group.year}`}
              className="font-mono text-xs uppercase tracking-[0.2em] text-slate"
            >
              {group.year}
            </span>
            <span className="h-px flex-1 bg-mist" aria-hidden="true" />
          </div>
          <ul className="flex flex-col">
            {group.posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/writing/${post.slug}`}
                  className="group grid grid-cols-[auto_1fr] gap-6 py-4 border-b border-mist last:border-b-0 hover:border-oxblood"
                >
                  <time
                    dateTime={toIsoString(post.date)}
                    className="font-mono text-sm text-slate w-20"
                  >
                    {formatShortDate(post.date)}
                  </time>
                  <div>
                    <h3 className="font-display text-xl md:text-2xl text-ink group-hover:text-oxblood">
                      {post.title}
                    </h3>
                    <p className="text-slate text-sm mt-1 line-clamp-1">
                      {post.summary}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export default WritingList;
