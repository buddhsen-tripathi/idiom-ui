import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

const variants = {
  primary: "bg-(--id-fg) text-(--id-surface)",
  secondary: "bg-(--id-subtle) text-(--id-secondary-fg)",
  outline: "border border-(--id-line) bg-transparent text-(--id-fg)",
  beta: "bg-(--id-info-bg) text-(--id-link)",
  error: "bg-(--id-danger-bg) text-(--id-danger)",
  neutral: "bg-(--id-subtle) text-(--id-muted)",
  success: "bg-(--id-success-bg) text-(--id-success)",
  warning: "bg-(--id-warning-bg) text-(--id-warning)",
  danger: "bg-(--id-danger-bg) text-(--id-danger)",
  info: "bg-(--id-info-bg) text-(--id-info-fg)",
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
        "inline-flex items-center gap-1.5 rounded-[calc(var(--id-radius)*0.7)] min-h-5 px-1.5 py-0.5 font-(family-name:--id-font) text-xs font-medium tracking-normal leading-4",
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
