import type { ReactNode } from "react";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type CollapsibleProps = ComponentPropsWithoutRef<"details"> & { summary: ReactNode };

export const Collapsible = forwardRef<HTMLDetailsElement, CollapsibleProps>(function Collapsible(
  { className, summary, children, ...props },
  ref,
) {
  return (
    <details ref={ref} className={cn("cf-panel open:[&_summary]:border-b", className)} {...props}>
      <summary className="cf-focus flex cursor-pointer list-none items-center gap-2 border-(--cf-line) px-4 py-3 font-medium after:size-1.5 after:-rotate-45 after:border-b after:border-l after:border-(--cf-muted) in-open:after:rotate-[135deg] [&::-webkit-details-marker]:hidden">
        {summary}
      </summary>
      <div className="px-4 py-3 text-(--cf-muted)">{children}</div>
    </details>
  );
});
