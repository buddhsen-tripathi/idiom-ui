import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type EmptyProps = ComponentPropsWithoutRef<"div"> & {
  heading: string;
  description?: string;
};

export const Empty = forwardRef<HTMLDivElement, EmptyProps>(function Empty(
  { className, heading, description, children, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn(
        "cf-panel flex flex-col items-center gap-2 border-dashed p-5 text-center text-(--cf-muted)",
        className,
      )}
      {...props}
    >
      <strong className="text-base text-(--cf-fg)">{heading}</strong>
      {description && <p>{description}</p>}
      {children}
    </div>
  );
});
