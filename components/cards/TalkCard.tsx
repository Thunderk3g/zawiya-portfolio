import type { Talks } from "#site/content";

import { buttonVariants } from "@/components/ui/button";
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

export type Talk = Talks;

export interface TalkCardProps {
  talk: Talks;
  className?: string;
}

export function TalkCard({ talk, className }: TalkCardProps) {
  return (
    <article
      className={cn(
        "group flex flex-col gap-3 py-6 border-b border-mist transition-colors",
        className,
      )}
    >
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-oxblood">
        TALK
      </span>
      <h3 className="font-display text-2xl md:text-3xl text-ink leading-tight">
        {talk.title}
      </h3>
      <p className="text-slate font-sans">
        {talk.conference} — {talk.location} —{" "}
        <time dateTime={toIsoString(talk.date)}>{formatDate(talk.date)}</time>
      </p>
      {(talk.video || talk.slides) && (
        <div className="flex items-center gap-2 mt-1">
          {talk.video && (
            <a
              href={talk.video}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ variant: "link", size: "sm" })}
            >
              Watch
            </a>
          )}
          {talk.slides && (
            <a
              href={talk.slides}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ variant: "link", size: "sm" })}
            >
              Slides
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export default TalkCard;
