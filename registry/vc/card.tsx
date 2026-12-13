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
        "rounded-[calc(var(--vc-radius)*2)] border border-(--vc-line) p-(--vc-space) [background-image:var(--vc-texture,none)] font-(family-name:--vc-font) text-sm text-(--vc-card-fg)",
        variant === "default" ? "bg-(--vc-surface) shadow-(--vc-shadow)" : "bg-(--vc-subtle)",
        className,
      )}
      {...props}
    />
  );
});
