import { type ComponentPropsWithoutRef, forwardRef, type ReactNode } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type SwitchProps = Omit<ComponentPropsWithoutRef<"input">, "type"> & { label?: ReactNode };

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { className, label, ...props },
  ref,
) {
  return (
    <label className="inline-flex items-center gap-2 font-(family-name:--vc-font) text-sm text-(--vc-fg) has-disabled:opacity-60">
      <input
        ref={ref}
        type="checkbox"
        role="switch"
        aria-checked={props.checked}
        className={cn(
          "relative h-5 w-8 shrink-0 cursor-pointer appearance-none rounded-full bg-(--vc-muted) after:absolute after:inset-y-0.5 after:start-0.5 after:size-4 after:rounded-full after:bg-white after:shadow-sm checked:bg-(--vc-series) checked:after:translate-x-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--vc-focus) rtl:checked:after:-translate-x-3 disabled:cursor-not-allowed motion-safe:after:transition-transform forced-colors:appearance-auto forced-colors:after:hidden",
          className,
        )}
        {...props}
      />
      {label}
    </label>
  );
});
