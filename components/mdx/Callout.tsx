import * as React from "react";
import { AlertTriangle, BookOpen, Info } from "lucide-react";

import { cn } from "@/lib/utils";

export type CalloutType = "info" | "warning" | "note";

const ICONS = {
  info: Info,
  warning: AlertTriangle,
  note: BookOpen,
} as const;

const ICON_LABELS: Record<CalloutType, string> = {
  info: "Info",
  warning: "Warning",
  note: "Note",
};

export interface CalloutProps {
  type?: CalloutType;
  title?: string;
  children?: React.ReactNode;
  className?: string;
}

export const Callout: React.FC<CalloutProps> = ({
  type = "note",
  title,
  children,
  className,
}) => {
  const Icon = ICONS[type];
  return (
    <aside
      data-callout-type={type}
      className={cn(
        "border border-mist bg-cream p-5 rounded-sm flex gap-4 my-6",
        type === "warning" && "border-l-4 border-l-oxblood",
        className,
      )}
    >
      <div className="shrink-0 pt-0.5">
        <Icon
          aria-label={ICON_LABELS[type]}
          role="img"
          className="text-oxblood"
          width={20}
          height={20}
        />
      </div>
      <div className="min-w-0 flex-1">
        {title ? (
          <p className="font-display text-lg text-ink mb-1">{title}</p>
        ) : null}
        <div className="text-slate text-base leading-relaxed">{children}</div>
      </div>
    </aside>
  );
};
Callout.displayName = "Callout";

export default Callout;
