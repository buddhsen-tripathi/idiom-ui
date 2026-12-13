import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type LoaderProps = ComponentPropsWithoutRef<"span"> & {
  label?: string;
  showLabel?: boolean;
};

export const Loader = forwardRef<HTMLSpanElement, LoaderProps>(function Loader(
  { className, label = "Loading", showLabel, ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      role="status"
      className={cn("inline-flex items-center gap-2 text-sm text-(--cf-muted)", className)}
      {...props}
    >
      <span
        aria-hidden="true"
        className="size-5 rounded-full border-2 border-(--cf-line) border-t-(--cf-primary) motion-safe:animate-spin"
      />
      <span className={showLabel ? undefined : "sr-only"}>{label}</span>
    </span>
  );
});
