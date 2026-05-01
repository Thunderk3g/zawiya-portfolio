import * as React from "react";
import { cn } from "@/lib/utils";

export interface DekProps extends React.HTMLAttributes<HTMLParagraphElement> {
  className?: string;
  children?: React.ReactNode;
}

export function Dek({ className, children, ...rest }: DekProps) {
  return (
    <p
      className={cn(
        "text-slate font-sans text-lg leading-relaxed md:text-xl",
        className,
      )}
      {...rest}
    >
      {children}
    </p>
  );
}

export default Dek;
