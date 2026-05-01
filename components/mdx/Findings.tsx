import * as React from "react";

import { cn } from "@/lib/utils";

export type FindingSeverity = "low" | "medium" | "high" | "critical";

const SEVERITY_CLASSES: Record<FindingSeverity, string> = {
  low: "border-sand/25",
  medium: "border-sand/50",
  high: "border-sand/75",
  critical: "border-oxblood",
};

const SEVERITY_LABELS: Record<FindingSeverity, string> = {
  low: "LOW",
  medium: "MEDIUM",
  high: "HIGH",
  critical: "CRITICAL",
};

const SEVERITY_PREFIX_RE =
  /^\s*severity\s*:\s*(low|medium|high|critical)\s*(?:—|--|-|:)?\s*/i;

const isFindingsItem = (
  node: React.ReactNode,
): node is React.ReactElement<FindingsItemProps> =>
  React.isValidElement(node) &&
  (node.type as { displayName?: string })?.displayName === "FindingsItem";

const isUlElement = (
  node: React.ReactNode,
): node is React.ReactElement<{ children?: React.ReactNode }> =>
  React.isValidElement(node) && node.type === "ul";

const isLiElement = (
  node: React.ReactNode,
): node is React.ReactElement<{ children?: React.ReactNode }> =>
  React.isValidElement(node) && node.type === "li";

/**
 * Walk the children of an `<li>` and return [severity, remaining children].
 * If the leading text node matches `severity: <level> —`, the severity is
 * extracted and stripped; otherwise severity defaults to `medium`.
 */
function parseLi(li: React.ReactElement<{ children?: React.ReactNode }>): {
  severity: FindingSeverity;
  body: React.ReactNode;
} {
  const original = React.Children.toArray(li.props.children);
  let severity: FindingSeverity = "medium";
  let consumed = false;

  const transformed: React.ReactNode[] = [];
  for (const child of original) {
    if (!consumed && typeof child === "string") {
      const match = SEVERITY_PREFIX_RE.exec(child);
      if (match) {
        severity = match[1]!.toLowerCase() as FindingSeverity;
        const remainder = child.slice(match[0].length);
        if (remainder.length > 0) transformed.push(remainder);
        consumed = true;
        continue;
      }
    }
    transformed.push(child);
  }

  return { severity, body: transformed };
}

export interface FindingsItemProps {
  severity: FindingSeverity;
  title?: string;
  children?: React.ReactNode;
  /** Injected by `<Findings>`; do not pass directly. */
  index?: number;
}

export const FindingsItem: React.FC<FindingsItemProps> = ({
  severity,
  title,
  children,
  index,
}) => {
  const isCritical = severity === "critical";
  return (
    <li
      className={cn(
        "grid grid-cols-[auto_1fr] gap-4 border-l-4 pl-4 py-3",
        SEVERITY_CLASSES[severity],
      )}
      data-severity={severity}
    >
      <span className="font-mono text-2xl text-slate w-8 text-right tabular-nums">
        {typeof index === "number" ? index : ""}
      </span>
      <div>
        <span
          className={cn(
            "font-mono text-xs uppercase tracking-[0.2em]",
            isCritical ? "text-oxblood" : "text-slate",
          )}
        >
          {SEVERITY_LABELS[severity]}
        </span>
        {title ? (
          <h3 className="font-display text-xl text-ink">{title}</h3>
        ) : null}
        <div className="text-base text-slate mt-1">{children}</div>
      </div>
    </li>
  );
};
FindingsItem.displayName = "FindingsItem";

export interface FindingsProps {
  children?: React.ReactNode;
  className?: string;
}

interface FindingsComponent extends React.FC<FindingsProps> {
  Item: typeof FindingsItem;
}

const FindingsBase: React.FC<FindingsProps> = ({ children, className }) => {
  // Collect raw items from any of the supported child shapes.
  const rawItems: React.ReactElement<FindingsItemProps>[] = [];

  React.Children.forEach(children, (child) => {
    if (isFindingsItem(child)) {
      rawItems.push(child);
      return;
    }
    if (isUlElement(child)) {
      // MDX-rendered `<ul><li>severity: critical — text</li>...</ul>`.
      React.Children.forEach(child.props.children, (li) => {
        if (isLiElement(li)) {
          const { severity, body } = parseLi(li);
          rawItems.push(
            <FindingsItem severity={severity} key={rawItems.length}>
              {body}
            </FindingsItem>,
          );
        }
      });
      return;
    }
    if (isLiElement(child)) {
      const { severity, body } = parseLi(child);
      rawItems.push(
        <FindingsItem severity={severity} key={rawItems.length}>
          {body}
        </FindingsItem>,
      );
    }
  });

  const numbered = rawItems.map((item, i) =>
    React.cloneElement(item, { index: i + 1, key: item.key ?? i }),
  );

  return (
    <ol className={cn("space-y-4 my-8 list-none p-0", className)}>{numbered}</ol>
  );
};
FindingsBase.displayName = "Findings";

const Findings = FindingsBase as FindingsComponent;
Findings.Item = FindingsItem;

export { Findings };
export default Findings;
