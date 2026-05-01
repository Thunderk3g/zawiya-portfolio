import * as React from "react";
import { cn } from "@/lib/utils";

export interface HairlineProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string;
  className?: string;
}

export function Hairline({ label, className, ...rest }: HairlineProps) {
  if (label) {
    return (
      <div
        role="separator"
        aria-label={label}
        className={cn("flex w-full items-center gap-4", className)}
        {...rest}
      >
        <span className="bg-mist h-px flex-1" />
        <span className="text-slate font-mono text-xs tracking-[0.2em] uppercase">
          {label}
        </span>
        <span className="bg-mist h-px flex-1" />
      </div>
    );
  }

  return (
    <div
      role="separator"
      className={cn("bg-mist h-px w-full", className)}
      {...rest}
    />
  );
}

export default Hairline;
