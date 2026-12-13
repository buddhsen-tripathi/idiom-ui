import type { ReactNode } from "react";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type RadioProps = Omit<ComponentPropsWithoutRef<"input">, "type"> & { label?: ReactNode };

export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { className, label, ...props },
  ref,
) {
  return (
    <label className="inline-flex items-center gap-2 font-(family-name:--vc-font) text-sm text-(--vc-fg) has-disabled:opacity-60">
      <input
        ref={ref}
        type="radio"
        className={cn(
          "grid size-4 shrink-0 cursor-pointer appearance-none place-items-center border border-(--vc-control) bg-(--vc-field) text-(--vc-on-primary) checked:bg-(--vc-primary) checked:border-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--vc-focus) forced-colors:appearance-auto forced-colors:after:hidden disabled:cursor-not-allowed motion-safe:transition-colors rounded-full checked:after:size-1.5 after:rounded-full after:bg-current",
          className,
        )}
        {...props}
      />
      {label}
    </label>
  );
});
