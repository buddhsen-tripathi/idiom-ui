import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type ChartProps = ComponentPropsWithoutRef<"figure"> & { caption: string };

export const Chart = forwardRef<HTMLElement, ChartProps>(function Chart(
  { className, caption, children, ...props },
  ref,
) {
  return (
    <figure ref={ref} className={cn("cf-panel p-3 text-sm", className)} {...props}>
      <figcaption className="mb-2 font-medium">{caption}</figcaption>
      {children}
    </figure>
  );
});
