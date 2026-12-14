import { type ComponentPropsWithoutRef, forwardRef, type ReactNode } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type CardProps = ComponentPropsWithoutRef<"div"> & {
  reverse?: ReactNode;
  flipped?: boolean;
  variant?: "default" | "subtle";
};

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { variant = "default", children, reverse, flipped = false, className, ...props },
  ref,
) {
  const doubleSided = reverse != null;
  return (
    <div
      ref={ref}
      className={cn(
        "rounded-[calc(var(--id-radius)+6px)] border border-(--id-line) p-4 [background-image:var(--id-texture,none)] font-(family-name:--id-font) text-sm text-(--id-card-fg)",
        variant === "default" ? "bg-(--id-surface) shadow-(--id-shadow)" : "bg-(--id-subtle)",
        doubleSided && "id-card-turn",
        className,
      )}
      data-flipped={doubleSided ? flipped : undefined}
      {...props}
    >
      {doubleSided ? (
        <>
          <div inert={flipped} aria-hidden={flipped}>
            {children}
          </div>
          <div inert={!flipped} aria-hidden={!flipped}>
            {reverse}
          </div>
        </>
      ) : (
        children
      )}
    </div>
  );
});
