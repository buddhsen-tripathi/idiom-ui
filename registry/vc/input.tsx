import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

const sizes = {
  sm: "h-8 px-3 text-sm",
  md: "h-9 px-3 text-sm",
  lg: "h-10 rounded-[calc(var(--vc-radius)+2px)] px-4 text-base",
};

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
        "w-full min-w-0 rounded-(--vc-radius) border border-(--vc-control) bg-(--vc-field) font-(family-name:--vc-font) text-(--vc-fg) shadow-xs transition-shadow focus:border-(--vc-muted) focus:ring-[3px] focus:ring-(--vc-highlight) placeholder:text-(--vc-muted) focus:outline-none forced-colors:focus:outline-auto aria-invalid:border-(--vc-danger) aria-invalid:focus:ring-(--vc-danger-bg) disabled:cursor-not-allowed disabled:opacity-50",
        sizes[size],
        className,
      )}
      {...props}
    />
  );
});
