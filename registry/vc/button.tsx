import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

const variants = {
  primary: "bg-(--vc-primary) text-(--vc-on-primary) enabled:hover:bg-(--vc-primary-hover)",
  secondary:
    "border border-(--vc-control) shadow-xs bg-(--vc-secondary) text-(--vc-secondary-fg) enabled:hover:bg-(--vc-subtle)",
  danger:
    "shadow-(--vc-shadow) bg-(--vc-danger) text-(--vc-on-solid) enabled:hover:bg-(--vc-danger-hover)",
};
const sizes = {
  sm: "h-8 px-3 text-sm",
  md: "h-9 px-4 text-sm",
  lg: "h-10 rounded-[calc(var(--vc-radius)+2px)] px-5 text-base",
};

export type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "primary", size = "md", type = "button", ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-(--vc-radius) font-(family-name:--vc-font) font-medium motion-safe:transition-colors enabled:active:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--vc-focus) disabled:cursor-not-allowed disabled:bg-(--vc-subtle) disabled:text-(--vc-muted) disabled:shadow-none",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
});
