"use client";
import { Dialog } from "@base-ui/react/dialog";
import type { ReactElement, ReactNode } from "react";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type LayerDialogProps = ComponentPropsWithoutRef<"div"> & {
  heading: string;
  trigger: ReactElement;
  footer?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export const LayerDialog = forwardRef<HTMLDivElement, LayerDialogProps>(function LayerDialog(
  { className, heading, trigger, children, footer, open, defaultOpen, onOpenChange, ...props },
  ref,
) {
  return (
    <Dialog.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <Dialog.Trigger render={trigger} />
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/40" />
        <Dialog.Popup
          ref={ref}
          className={cn(
            "cf-panel cf-popup fixed top-1/2 left-1/2 z-50 max-h-[90dvh] w-[min(30rem,92vw)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto bg-(--cf-subtle) shadow-xl",
            className,
          )}
          {...props}
        >
          <div className="flex items-center justify-between px-5 py-3">
            <Dialog.Title className="text-lg font-semibold">{heading}</Dialog.Title>
            <Dialog.Close
              aria-label="Close dialog"
              className="cf-focus size-8 cursor-pointer text-xl"
            >
              ×
            </Dialog.Close>
          </div>
          <div className="cf-panel cf-popup border-x-0 p-5">{children}</div>
          {footer && <div className="flex justify-end gap-2 px-5 py-3">{footer}</div>}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
});
