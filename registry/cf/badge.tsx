import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

const variants = {
  primary: "bg-(--cf-fg) text-(--cf-surface)",
  secondary: "bg-(--cf-subtle) text-(--cf-secondary-fg)",
  outline: "border border-(--cf-line) bg-transparent text-(--cf-fg)",
  beta: "border border-dashed border-(--cf-link) text-(--cf-link)",
  error: "bg-(--cf-danger-bg) text-(--cf-danger)",
  neutral: "bg-(--cf-subtle) text-(--cf-muted)",
  success: "bg-(--cf-success-bg) text-(--cf-success)",
  warning: "bg-(--cf-warning-bg) text-(--cf-warning)",
  danger: "bg-(--cf-danger-bg) text-(--cf-danger)",
  info: "bg-(--cf-info-bg) text-(--cf-info-fg)",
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
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 font-(family-name:--cf-font) text-xs font-medium leading-4",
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
