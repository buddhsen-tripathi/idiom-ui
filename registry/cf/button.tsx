import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

const variants = {
  primary:
    "cf-primary bg-(--cf-primary) text-(--cf-on-primary) enabled:hover:bg-(--cf-primary-hover)",
  secondary:
    "shadow-(--cf-shadow) border border-(--cf-line) bg-(--cf-secondary) text-(--cf-secondary-fg) enabled:hover:bg-(--cf-subtle)",
  danger:
    "shadow-(--cf-shadow) bg-(--cf-danger) text-(--cf-on-solid) enabled:hover:bg-(--cf-danger-hover)",
};
const sizes = { sm: "h-8 px-3 text-xs", md: "h-10 px-4 text-sm", lg: "h-11 px-5 text-base" };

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
        "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-(--cf-radius) font-(family-name:--cf-font) font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--cf-focus) disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
});
