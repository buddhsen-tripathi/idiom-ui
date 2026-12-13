import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

const sizes = {
  sm: "h-8 px-2 text-sm",
  md: "h-[34px] px-2.5 text-[13px]",
  lg: "h-10 rounded-[calc(var(--id-radius)+2px)] px-4 text-base",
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
        "w-full min-w-0 rounded-(--id-radius) border border-(--id-control) bg-(--id-field) font-(family-name:--id-font) text-(--id-fg) shadow-xs transition-shadow focus:border-(--id-focus) focus:ring-2 focus:ring-(--id-focus)/20 placeholder:text-(--id-muted) focus:outline-none forced-colors:focus:outline-auto aria-invalid:border-(--id-danger) aria-invalid:focus:ring-(--id-danger-bg) disabled:cursor-not-allowed disabled:opacity-50",
        sizes[size],
        className,
      )}
      {...props}
    />
  );
});
