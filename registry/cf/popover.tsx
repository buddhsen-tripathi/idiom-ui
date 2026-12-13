"use client";
import { Popover as Base } from "@base-ui/react/popover";
import type { ReactNode } from "react";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type PopoverProps = Omit<ComponentPropsWithoutRef<"button">, "content"> & {
  content: ReactNode;
  popupLabel?: string;
  side?: "top" | "bottom" | "left" | "right";
};

export const Popover = forwardRef<HTMLButtonElement, PopoverProps>(function Popover(
  { className, children, content, popupLabel, side = "top", ...props },
  ref,
) {
  return (
    <Base.Root>
      <Base.Trigger ref={ref} className={cn("cf-action", className)} {...props}>
        {children}
      </Base.Trigger>
      <Base.Portal>
        <Base.Positioner side={side} sideOffset={7} className="z-50">
          <Base.Popup
            aria-label={popupLabel ?? (typeof children === "string" ? children : "Details")}
            className="cf-panel cf-popup max-h-(--available-height) max-w-[min(20rem,90vw)] overflow-auto p-4 shadow-lg"
          >
            {content}
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  );
});
