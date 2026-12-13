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
        "rounded-(--cf-radius) border border-(--cf-line) p-(--cf-space) [background-image:var(--cf-texture,none)] font-(family-name:--cf-font) text-sm text-(--cf-card-fg)",
        variant === "default" ? "bg-(--cf-surface) shadow-(--cf-shadow)" : "bg-(--cf-subtle)",
        className,
      )}
      {...props}
    />
  );
});
