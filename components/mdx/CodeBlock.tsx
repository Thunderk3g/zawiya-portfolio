"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";

import { cn } from "@/lib/utils";

export interface CodeBlockProps {
  filename?: string;
  language?: string;
  code?: string;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Wraps a pre-highlighted `<pre>` (e.g. emitted by `@shikijs/rehype` at build
 * time) with editorial chrome: an optional filename / language header bar and
 * a copy-to-clipboard button.
 *
 * When mapped from MDX (`pre` -> `CodeBlock`) the children are the entire
 * `<code>` subtree. We attach a ref to the outer `<pre>` and read its
 * `innerText` for clipboard copy.
 */
export const CodeBlock: React.FC<CodeBlockProps> = ({
  filename,
  language,
  code,
  className,
  children,
}) => {
  const preRef = React.useRef<HTMLPreElement | null>(null);
  const [copied, setCopied] = React.useState(false);

  const handleCopy = React.useCallback(async () => {
    const text = code ?? preRef.current?.innerText ?? "";
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard may be unavailable (e.g. http context). Fail silently.
    }
  }, [code]);

  const headerLabel = filename ?? language;

  return (
    <div
      className={cn(
        "my-6 overflow-hidden border border-mist rounded-sm bg-cream",
        className,
      )}
      data-codeblock=""
    >
      <div className="flex items-center justify-between px-4 py-2 border-b border-mist bg-paper font-mono text-xs text-slate">
        <span data-codeblock-filename className="truncate">
          {headerLabel ?? ""}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Copied" : "Copy code"}
          className="inline-flex items-center gap-1 text-slate hover:text-oxblood transition-colors focus-visible:outline-none focus-visible:text-oxblood"
        >
          {copied ? (
            <Check aria-hidden="true" width={14} height={14} />
          ) : (
            <Copy aria-hidden="true" width={14} height={14} />
          )}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <pre
        ref={preRef}
        className="overflow-x-auto p-4 font-mono text-sm"
        data-language={language}
      >
        {code ? <code>{code}</code> : children}
      </pre>
    </div>
  );
};
CodeBlock.displayName = "CodeBlock";

export default CodeBlock;
