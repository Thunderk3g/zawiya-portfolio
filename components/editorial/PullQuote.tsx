import * as React from "react";
import { cn } from "@/lib/utils";

export interface PullQuoteProps
  extends React.BlockquoteHTMLAttributes<HTMLQuoteElement> {
  cite?: string;
  className?: string;
  children?: React.ReactNode;
}

export function PullQuote({
  cite,
  className,
  children,
  ...rest
}: PullQuoteProps) {
  return (
    <blockquote
      className={cn(
        "border-oxblood bg-sand/30 font-display text-ink border-l-4 p-6 text-2xl leading-snug italic md:p-8 md:text-3xl",
        className,
      )}
      {...rest}
    >
      <p>{children}</p>
      {cite ? (
        <cite className="text-slate mt-4 block font-mono text-sm not-italic">
          {`— ${cite}`}
        </cite>
      ) : null}
    </blockquote>
  );
}

export default PullQuote;
