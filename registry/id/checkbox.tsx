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
    <label className="inline-flex items-center gap-2 font-(family-name:--id-font) text-[13px] text-(--id-fg) has-disabled:opacity-60">
      <input
        ref={ref}
        type="checkbox"
        className={cn(
          "grid size-[17px] shrink-0 cursor-pointer appearance-none place-items-center border border-(--id-control) bg-(--id-field) text-(--id-on-primary) checked:bg-(--id-primary) checked:border-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--id-focus) forced-colors:appearance-auto forced-colors:after:hidden disabled:cursor-not-allowed motion-safe:transition-colors rounded-[6px] checked:after:block after:hidden after:w-1 after:h-2 after:border-r-2 after:border-b-2 after:rotate-45 after:-mt-0.5",
          className,
        )}
        {...props}
      />
      {label}
    </label>
  );
});
