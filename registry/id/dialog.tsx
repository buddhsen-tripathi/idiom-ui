"use client";

import { Dialog as Base } from "@base-ui/react/dialog";
import { forwardRef, type ReactElement, type ReactNode } from "react";
import { useScope } from "../lib/scope";
import { cn } from "../lib/utils";
import "./theme.css";

export type DialogProps = Pick<Base.Root.Props, "open" | "defaultOpen" | "onOpenChange"> & {
  trigger: ReactElement;
  title: string;
  description?: ReactNode;
  children?: ReactNode;
  className?: string;
  size?: "sm" | "md";
};

export const DialogClose = Base.Close;

export const Dialog = forwardRef<HTMLDivElement, DialogProps>(function Dialog(
  { trigger, title, description, children, size = "md", className, ...props },
  ref,
) {
  const scope = useScope();
  return (
    <Base.Root {...props}>
      <Base.Trigger render={trigger} />
      <Base.Portal {...scope}>
        <Base.Backdrop className="fixed inset-0 z-50 bg-black/30 motion-safe:transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Base.Popup
          ref={ref}
          className={cn(
            "fixed top-1/2 left-1/2 z-50 max-h-[90dvh] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-[calc(var(--id-radius)+6px)] motion-safe:transition-[opacity,filter] data-starting-style:blur-[2px] data-starting-style:opacity-0 data-ending-style:blur-[2px] data-ending-style:opacity-0 border border-(--id-line) bg-(--id-popover) p-5 font-(family-name:--id-font) text-sm text-(--id-popover-fg) shadow-xl",
            size === "sm" ? "max-w-sm" : "max-w-lg",
            className,
          )}
        >
          <Base.Title className="pr-8 text-base font-semibold tracking-tight">{title}</Base.Title>
          {description && (
            <Base.Description className="mt-2 leading-6 text-(--id-muted)">
              {description}
            </Base.Description>
          )}
          <Base.Close
            aria-label="Close dialog"
            className="absolute top-5 right-4 grid size-8 cursor-pointer place-items-center rounded-(--id-radius) hover:bg-(--id-subtle) focus-visible:outline-2 focus-visible:outline-(--id-focus)"
          >
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="m3 3 10 10M3 13 13 3" />
            </svg>
          </Base.Close>
          {children}
        </Base.Popup>
      </Base.Portal>
    </Base.Root>
  );
});
