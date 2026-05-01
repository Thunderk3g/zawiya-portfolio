import * as React from "react";
import { cn } from "@/lib/utils";

export type EyebrowProps<T extends React.ElementType = "p"> = {
  as?: T;
  className?: string;
  children?: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

export function Eyebrow<T extends React.ElementType = "p">({
  as,
  className,
  children,
  ...rest
}: EyebrowProps<T>) {
  const Component = (as ?? "p") as React.ElementType;
  return (
    <Component
      className={cn(
        "text-slate font-mono text-xs tracking-[0.2em] uppercase md:text-sm",
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}

export default Eyebrow;
