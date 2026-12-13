"use client";
import { Tooltip as Base } from "@base-ui/react/tooltip";
import { type ComponentPropsWithoutRef, forwardRef, type ReactNode, useId } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type TooltipProps = Omit<ComponentPropsWithoutRef<"button">, "content"> & {
  content: ReactNode;
  side?: "top" | "bottom" | "left" | "right";
};

export const Tooltip = forwardRef<HTMLButtonElement, TooltipProps>(function Tooltip(
  { className, children, content, side = "top", ...props },
  ref,
) {
  const descriptionId = useId();
  return (
    <Base.Root>
      <Base.Trigger
        aria-describedby={descriptionId}
        ref={ref}
        className={cn("cf-action", className)}
        {...props}
      >
        {children}
      </Base.Trigger>
      <Base.Portal role="region" aria-label="Help">
        <Base.Positioner side={side} sideOffset={7} className="z-50">
          <Base.Popup
            id={descriptionId}
            role="tooltip"
            className="max-w-64 rounded bg-(--cf-fg) px-2 py-1 text-xs text-(--cf-surface) shadow"
          >
            {content}
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  );
});
