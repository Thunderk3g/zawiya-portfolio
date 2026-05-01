import * as React from "react";
import { cn } from "@/lib/utils";

const variantClass = {
  reading: "container-reading",
  default: "container-default",
  wide: "container-wide",
} as const;

export type ContainerVariant = keyof typeof variantClass;

export type ContainerProps<T extends React.ElementType = "div"> = {
  variant?: ContainerVariant;
  as?: T;
  className?: string;
  children?: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

export function Container<T extends React.ElementType = "div">({
  variant = "default",
  as,
  className,
  children,
  ...rest
}: ContainerProps<T>) {
  const Component = (as ?? "div") as React.ElementType;
  return (
    <Component
      className={cn(variantClass[variant], "mx-auto px-6 md:px-8", className)}
      {...rest}
    >
      {children}
    </Component>
  );
}

export default Container;
