import * as React from "react";

import { cn } from "@/lib/utils";

export interface AsideProps {
  children?: React.ReactNode;
  className?: string;
}

export const Aside: React.FC<AsideProps> = ({ children, className }) => {
  return (
    <aside
      data-mdx-aside=""
      className={cn(
        "border-l-4 border-sand pl-4 my-6 text-sm text-slate font-sans italic",
        "md:float-right md:w-64 md:ml-8 md:my-2 md:border-l-4 md:border-sand md:pl-4",
        className,
      )}
    >
      {children}
    </aside>
  );
};
Aside.displayName = "Aside";

export default Aside;
