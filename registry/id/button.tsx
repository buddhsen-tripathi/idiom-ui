import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

const variants = {
  primary:
    "shadow-(--id-shadow) bg-(--id-primary) text-(--id-on-primary) enabled:hover:bg-(--id-primary-hover)",
  secondary:
    "border border-(--id-control) shadow-xs bg-(--id-secondary) text-(--id-secondary-fg) enabled:hover:bg-(--id-subtle)",
  danger:
    "shadow-(--id-shadow) bg-(--id-danger) text-(--id-on-solid) enabled:hover:bg-(--id-danger-hover)",
};
const sizes = {
  sm: "h-8 px-2.5 text-xs",
  md: "h-[34px] px-3 text-[13px]",
  lg: "h-10 rounded-[calc(var(--id-radius)+2px)] px-5 text-base",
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
        "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-(--id-radius) font-(family-name:--id-font) font-[550] motion-safe:transition-colors motion-safe:duration-150 enabled:active:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--id-focus) disabled:cursor-not-allowed disabled:bg-(--id-subtle) disabled:text-(--id-muted) disabled:shadow-none",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
});
