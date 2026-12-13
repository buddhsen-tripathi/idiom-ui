import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type ButtonGroupProps = ComponentPropsWithoutRef<"fieldset"> & { label: string };

export const ButtonGroup = forwardRef<HTMLFieldSetElement, ButtonGroupProps>(function ButtonGroup(
  { className, label, ...props },
  ref,
) {
  return (
    <fieldset
      ref={ref}
      aria-label={label}
      className={cn(
        "inline-flex min-w-0 items-stretch -space-x-px [&>button]:relative [&>button:focus-visible]:z-10 [&>button:not(:first-child)]:rounded-l-none [&>button:not(:last-child)]:rounded-r-none",
        className,
      )}
      {...props}
    />
  );
});
