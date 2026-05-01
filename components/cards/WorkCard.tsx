import Link from "next/link";
import type { Work } from "#site/content";

import { cn } from "@/lib/utils";

export interface WorkCardProps {
  item: Work;
  className?: string;
}

export function WorkCard({ item, className }: WorkCardProps) {
  return (
    <Link href={`/work/${item.slug}`} className={cn("block", className)}>
      <article className="group flex flex-col gap-3 py-6 border-b border-mist hover:border-oxblood transition-colors">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-oxblood">
          {item.type.toUpperCase()}
        </span>
        <h3 className="font-display text-2xl md:text-3xl text-ink group-hover:text-oxblood transition-colors leading-tight">
          {item.title}
        </h3>
        <p className="text-slate text-base leading-relaxed line-clamp-2">
          {item.summary}
        </p>
        <div className="flex items-center gap-3 text-xs font-mono text-slate">
          <span>{item.client}</span>
          <span aria-hidden="true">·</span>
          <span>{item.sector}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={String(item.year)}>{item.year}</time>
        </div>
      </article>
    </Link>
  );
}

export default WorkCard;
