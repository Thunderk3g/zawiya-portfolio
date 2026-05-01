import * as React from "react";
import { cn } from "@/lib/utils";

type HeadingLevel = "h1" | "h2" | "h3";
type HeadingSize = "hero" | "lg" | "md";

export interface DisplayHeadingProps
  extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingLevel;
  size?: HeadingSize;
  dropCap?: boolean;
  className?: string;
  children?: React.ReactNode;
}

const sizeClass: Record<HeadingSize, string> = {
  hero: "text-5xl md:text-7xl leading-[1.05] tracking-tight font-semibold",
  lg: "text-3xl md:text-5xl leading-[1.1] font-medium",
  md: "text-2xl md:text-3xl leading-tight font-medium",
};

const dropCapClass =
  "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-7xl first-letter:leading-none first-letter:text-oxblood";

export function DisplayHeading({
  as = "h2",
  size = "lg",
  dropCap = false,
  className,
  children,
  ...rest
}: DisplayHeadingProps) {
  const Component = as;
  return (
    <Component
      className={cn(
        "font-display text-oxblood",
        sizeClass[size],
        dropCap && dropCapClass,
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}

export default DisplayHeading;
