import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

const sizes = { sm: "h-8 px-2 text-xs", md: "h-10 px-3 text-sm", lg: "h-11 px-4 text-base" };

export type InputProps = Omit<ComponentPropsWithoutRef<"input">, "size"> & {
  size?: keyof typeof sizes;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, size = "md", ...props },
  ref,
) {
  return (
    <input
      ref={ref}
      className={cn(
        "w-full min-w-0 rounded-(--cf-radius) border border-(--cf-control) bg-(--cf-field) font-(family-name:--cf-font) text-(--cf-fg) shadow-(--cf-shadow) placeholder:text-(--cf-muted) focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--cf-focus) aria-invalid:border-(--cf-danger) aria-invalid:outline-(--cf-danger) disabled:cursor-not-allowed disabled:opacity-50",
        sizes[size],
        className,
      )}
      {...props}
    />
  );
});
