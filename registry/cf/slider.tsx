import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type SliderProps = Omit<ComponentPropsWithoutRef<"input">, "type">;

export const Slider = forwardRef<HTMLInputElement, SliderProps>(function Slider(
  { className, ...props },
  ref,
) {
  return (
    <input
      ref={ref}
      type="range"
      className={cn(
        "cf-focus w-full cursor-pointer accent-(--cf-primary) disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
});
