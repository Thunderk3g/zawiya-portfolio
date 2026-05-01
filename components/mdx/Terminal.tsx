import * as React from "react";

import { cn } from "@/lib/utils";

export interface TerminalProps {
  prompt?: string;
  children?: React.ReactNode;
  className?: string;
}

export const Terminal: React.FC<TerminalProps> = ({
  prompt = "$",
  children,
  className,
}) => {
  return (
    <div
      data-terminal=""
      className={cn(
        "my-6 border border-mist rounded-sm bg-ink overflow-hidden font-mono text-sm",
        className,
      )}
    >
      <div className="flex gap-1.5 px-3 py-2 border-b border-mist/20">
        <span className="w-3 h-3 rounded-full bg-mist/40" aria-hidden="true" />
        <span className="w-3 h-3 rounded-full bg-mist/40" aria-hidden="true" />
        <span className="w-3 h-3 rounded-full bg-mist/40" aria-hidden="true" />
      </div>
      <pre className="px-4 py-3 text-paper whitespace-pre-wrap">
        <span className="text-sand mr-2">{prompt}</span>
        {children}
      </pre>
    </div>
  );
};
Terminal.displayName = "Terminal";

export default Terminal;
