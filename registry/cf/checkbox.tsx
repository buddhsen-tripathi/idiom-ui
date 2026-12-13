import type { ReactNode } from "react";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type CheckboxProps = Omit<ComponentPropsWithoutRef<"input">, "type"> & { label?: ReactNode };

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { className, label, ...props },
  ref,
) {
  return (
    <label className="inline-flex items-center gap-2 text-sm text-(--cf-fg) has-disabled:opacity-60">
      <input
        ref={ref}
        type="checkbox"
        className={cn(
          "cf-focus size-4 shrink-0 cursor-pointer accent-(--cf-primary) disabled:opacity-50",
          className,
        )}
        {...props}
      />
      {label}
    </label>
  );
});
