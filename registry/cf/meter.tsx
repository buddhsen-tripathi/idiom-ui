import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type MeterProps = ComponentPropsWithoutRef<"meter"> & { label: string; value: number };

export const Meter = forwardRef<HTMLMeterElement, MeterProps>(function Meter(
  { className, label, max = 100, ...props },
  ref,
) {
  return (
    <meter
      ref={ref}
      aria-label={label}
      max={max}
      className={cn(
        "block h-3 w-full appearance-none rounded-full bg-(--cf-line) [&::-webkit-meter-bar]:border-0 [&::-webkit-meter-bar]:bg-transparent [&::-webkit-meter-optimum-value]:bg-(--cf-primary) [&::-moz-meter-bar]:bg-(--cf-primary)",
        className,
      )}
      {...props}
    />
  );
});
