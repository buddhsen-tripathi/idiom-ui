import type { ReactNode } from "react";
import { type ComponentPropsWithoutRef, forwardRef, useId } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type RadioProps = Omit<ComponentPropsWithoutRef<"input">, "type"> & { label?: ReactNode };

export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { className, label, ...props },
  ref,
) {
  return (
    <label className="inline-flex items-center gap-2 font-(family-name:--id-font) text-[13px] text-(--id-fg) has-disabled:opacity-60">
      <input
        ref={ref}
        type="radio"
        className={cn(
          "grid size-[17px] shrink-0 cursor-pointer appearance-none place-items-center border border-(--id-control) bg-(--id-field) text-(--id-on-primary) checked:bg-(--id-primary) checked:border-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--id-focus) forced-colors:appearance-auto forced-colors:after:hidden disabled:cursor-not-allowed motion-safe:transition-colors rounded-full after:size-2 after:rounded-full after:bg-current after:scale-0 checked:after:scale-100 motion-safe:after:transition-transform motion-safe:after:duration-250 motion-safe:after:ease-out enabled:active:after:scale-50",
          className,
        )}
        {...props}
      />
      {label}
    </label>
  );
});

const layouts = ["Board", "Grid", "List"] as const;
export type Layout = (typeof layouts)[number];
export type LayoutSelectorProps = Omit<ComponentPropsWithoutRef<"div">, "onChange"> & {
  value: Layout;
  onValueChange: (layout: Layout) => void;
  disabled?: boolean;
};
export const LayoutSelector = forwardRef<HTMLDivElement, LayoutSelectorProps>(
  function LayoutSelector({ value, onValueChange, disabled, className, ...props }, ref) {
    const layout = layouts.indexOf(value);
    const group = useId();
    return (
      <div {...props} ref={ref} className={cn("id-panel", className)}>
        <div aria-hidden="true" className="relative h-32">
          {Array.from({ length: 6 }, (_, i) => i).map((i) => {
            const cols = [3, 2, 1][layout] ?? 1;
            const rows = 6 / cols;
            return (
              <div
                key={i}
                className="absolute flex items-center gap-2 rounded-(--id-radius) border border-(--id-line) bg-(--id-subtle) px-2 motion-safe:transition-[top,left,width,height] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)]"
                style={{
                  left: `${(100 * (i % cols)) / cols}%`,
                  top: `${(100 * Math.floor(i / cols)) / rows}%`,
                  width: `calc(${100 / cols}% - 4px)`,
                  height: `calc(${100 / rows}% - 4px)`,
                }}
              >
                <span
                  className="size-2 shrink-0 rounded-full bg-(--id-series)"
                  style={{ opacity: 1 - i * 0.12 }}
                />
                <span
                  style={{ width: `${30 + i * 6}%` }}
                  className="h-1 rounded-full bg-(--id-control)"
                />
              </div>
            );
          })}
        </div>
        <fieldset className="flex flex-wrap justify-around gap-2" aria-label="Layout">
          {layouts.map((item) => (
            <Radio
              key={item}
              name={group}
              disabled={disabled}
              label={item}
              value={item}
              checked={value === item}
              onChange={() => onValueChange(item)}
            />
          ))}
        </fieldset>
      </div>
    );
  },
);
