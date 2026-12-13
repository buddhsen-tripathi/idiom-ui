import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type CardProps = ComponentPropsWithoutRef<"div"> & {
  variant?: "default" | "subtle";
};

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { variant = "default", className, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn(
        "rounded-[calc(var(--id-radius)+6px)] border border-(--id-line) p-4 [background-image:var(--id-texture,none)] font-(family-name:--id-font) text-sm text-(--id-card-fg)",
        variant === "default" ? "bg-(--id-surface) shadow-(--id-shadow)" : "bg-(--id-subtle)",
        className,
      )}
      {...props}
    />
  );
});
