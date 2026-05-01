import * as React from "react";
import { cn } from "@/lib/utils";

export interface FootnoteRefProps {
  n: number;
  className?: string;
}

export function FootnoteRef({ n, className }: FootnoteRefProps) {
  return (
    <sup>
      <a
        href={`#fn-${n}`}
        id={`fnref-${n}`}
        className={cn(
          "bg-sand/60 text-ink ml-0.5 inline-flex items-center justify-center rounded-full px-1 font-mono text-[0.65rem] no-underline",
          className,
        )}
        aria-label={`Footnote ${n}`}
      >
        {n}
      </a>
    </sup>
  );
}

export interface FootnoteProps {
  n: number;
  className?: string;
  children?: React.ReactNode;
}

export function Footnote({ n, className, children }: FootnoteProps) {
  return (
    <aside
      id={`fn-${n}`}
      className={cn(
        "border-mist text-slate mt-3 border-t pt-3 text-sm",
        className,
      )}
    >
      <span className="text-oxblood mr-2 font-mono">{`${n}.`}</span>
      {children}{" "}
      <a
        href={`#fnref-${n}`}
        className="text-oxblood ml-2"
        aria-label={`Back to reference ${n}`}
      >
        {"↩"}
      </a>
    </aside>
  );
}

export default Footnote;
