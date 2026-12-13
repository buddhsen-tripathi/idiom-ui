import type { ReactNode } from "react";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type LayerCardProps = ComponentPropsWithoutRef<"section"> & {
  heading: ReactNode;
  action?: ReactNode;
};

export const LayerCard = forwardRef<HTMLElement, LayerCardProps>(function LayerCard(
  { className, heading, action, children, ...props },
  ref,
) {
  return (
    <section
      ref={ref}
      className={cn("cf-panel overflow-hidden bg-(--cf-background)", className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-3 px-4 py-3 font-medium text-(--cf-muted)">
        {heading}
        {action}
      </div>
      <div className="rounded-t-(--cf-radius) border-t border-(--cf-line) bg-(--cf-surface) p-4">
        {children}
      </div>
    </section>
  );
});
