import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

const variants = {
  primary: "bg-(--vc-fg) text-(--vc-surface)",
  secondary: "bg-(--vc-subtle) text-(--vc-secondary-fg)",
  outline: "border border-(--vc-line) bg-transparent text-(--vc-fg)",
  beta: "bg-(--vc-info-bg) text-(--vc-link)",
  error: "bg-(--vc-danger-bg) text-(--vc-danger)",
  neutral: "bg-(--vc-subtle) text-(--vc-muted)",
  success: "bg-(--vc-success-bg) text-(--vc-success)",
  warning: "bg-(--vc-warning-bg) text-(--vc-warning)",
  danger: "bg-(--vc-danger-bg) text-(--vc-danger)",
  info: "bg-(--vc-info-bg) text-(--vc-info-fg)",
};

export type BadgeProps = ComponentPropsWithoutRef<"span"> & {
  variant?: keyof typeof variants;
  dot?: boolean;
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { className, variant = "neutral", dot, children, ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full min-h-6 px-2.5 py-1 font-(family-name:--vc-font) text-xs font-medium tracking-tight leading-4",
        variants[variant],
        className,
      )}
      {...props}
    >
      {dot && <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
});
