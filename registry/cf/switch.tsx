import { type ComponentPropsWithoutRef, forwardRef, type ReactNode } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type SwitchProps = Omit<ComponentPropsWithoutRef<"input">, "type"> & { label?: ReactNode };

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { className, label, ...props },
  ref,
) {
  return (
    <label className="inline-flex items-center gap-2 font-(family-name:--cf-font) text-sm text-(--cf-fg) has-disabled:opacity-60">
      <input
        ref={ref}
        type="checkbox"
        role="switch"
        aria-checked={props.checked}
        className={cn(
          "cf-focus relative h-[22px] w-[42px] shrink-0 cursor-pointer appearance-none rounded-md border border-(--cf-control) bg-(--cf-track) after:absolute after:inset-y-0 after:start-0 after:size-5 after:rounded-[5px] after:bg-(--cf-thumb) after:shadow-sm checked:border-(--cf-focus) checked:bg-(--cf-primary) checked:after:translate-x-full checked:after:bg-(--cf-thumb-checked) rtl:checked:after:-translate-x-full disabled:cursor-not-allowed motion-safe:after:transition-transform forced-colors:appearance-auto forced-colors:after:hidden",
          className,
        )}
        {...props}
      />
      {label}
    </label>
  );
});
