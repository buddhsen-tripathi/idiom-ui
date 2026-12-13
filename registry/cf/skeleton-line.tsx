import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type SkeletonLineProps = ComponentPropsWithoutRef<"span">;

export const SkeletonLine = forwardRef<HTMLSpanElement, SkeletonLineProps>(function SkeletonLine(
  { className, ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={cn("block h-3 rounded-full bg-(--cf-line) motion-safe:animate-pulse", className)}
      {...props}
    />
  );
});
