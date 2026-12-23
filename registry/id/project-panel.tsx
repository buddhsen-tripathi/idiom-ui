"use client";
import {
  type ComponentPropsWithoutRef,
  forwardRef,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { cn } from "../lib/utils";
import { BranchIcon } from "./icons/branch";
import { GripIcon } from "./icons/grip";
import { PanelIcon } from "./icons/panel";
import "./theme.css";

export type PanelActions = { docked: boolean; close: () => void };

export type ProjectPanelProps = ComponentPropsWithoutRef<"div"> & {
  label: string;
  panel: ReactNode | ((actions: PanelActions) => ReactNode);
  panelLabel?: string;
  defaultDocked?: boolean;
  onDockChange?: (docked: boolean) => void;
  disabled?: boolean;
};

export const ProjectPanel = forwardRef<HTMLDivElement, ProjectPanelProps>(function ProjectPanel(
  {
    label,
    panel,
    panelLabel = "Project files",
    defaultDocked = false,
    onDockChange,
    disabled,
    children,
    className,
    ...props
  },
  ref,
) {
  const [docked, setDocked] = useState(defaultDocked);
  const [open, setOpen] = useState(true);
  const drag = useRef<{ id: number; x: number; offset: number } | null>(null);
  const [distance, setDistance] = useState<number | null>(null);
  const panelId = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const moving = distance !== null && !disabled;
  const offset = docked ? 0 : 24;
  const snap = moving && distance <= 10;
  function dock(next: boolean) {
    if (disabled || next === docked) return;
    setDocked(next);
    onDockChange?.(next);
  }
  const cancel = useCallback(() => {
    drag.current = null;
    setDistance(null);
  }, []);
  function close() {
    cancel();
    setOpen(false);
    trigger.current?.focus();
  }

  useEffect(() => {
    if (!moving) return;
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") cancel();
    }
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [moving, cancel]);

  return (
    <div
      ref={ref}
      className={cn(
        "id-panel @container relative isolate max-w-3xl gap-0 overflow-hidden p-0",
        className,
      )}
      {...props}
    >
      <div className="id-row border-b border-(--id-line) px-3 py-2">
        <span className="id-title">
          <BranchIcon size={16} />
          {label}
        </span>
        <button
          type="button"
          className="id-action min-h-7 gap-1.5 px-2 text-xs"
          disabled={disabled}
          ref={trigger}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => (open ? close() : setOpen(true))}
        >
          <PanelIcon size={16} />
          Resources
        </button>
      </div>
      <div className="relative min-h-96 bg-(--id-subtle)">
        {open && !docked && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-7 top-11 h-72 -rotate-6 rounded-xl border border-(--id-line) bg-(--id-surface) shadow-(--id-shadow) before:absolute before:inset-1 before:rotate-12 before:rounded-xl before:border before:border-(--id-line) before:bg-(--id-surface) @min-[26rem]:hidden"
          />
        )}
        <div
          className={cn(
            "p-4 motion-safe:transition-[padding] motion-safe:duration-200",
            open && docked && "@min-[26rem]:pr-[16rem]",
            open && !docked && "@max-[26rem]:invisible",
          )}
        >
          {children}
        </div>
        {snap && (
          <div
            aria-hidden="true"
            className="id-snap pointer-events-none absolute inset-y-0 right-0 w-[min(15rem,100%)] border-l border-dashed border-(--id-primary) bg-(--id-primary)/10"
          />
        )}
        <div
          id={panelId}
          inert={!open}
          data-open={open}
          data-dragging={moving}
          data-docked={docked}
          className={cn(
            "id-drawer z-10 flex flex-col bg-(--id-surface) text-(--id-card-fg)",
            !open && "invisible pointer-events-none",
            docked && !moving
              ? "relative w-full border-t border-(--id-line) @min-[26rem]:absolute @min-[26rem]:inset-y-0 @min-[26rem]:right-0 @min-[26rem]:w-60 @min-[26rem]:border-t-0 @min-[26rem]:border-l"
              : "absolute top-4 max-h-[calc(100%-2rem)] w-[min(15rem,calc(100%-2rem))] rounded-[calc(var(--id-radius)+4px)] border border-(--id-line) shadow-[0_8px_24px_#0002,0_1px_4px_#0001]",
            snap && "border-(--id-primary)",
            !open && "absolute top-0 right-0",
          )}
          style={
            !docked || moving
              ? {
                  right: `clamp(0px, ${moving ? distance : offset}px, 100% - min(15rem, 100% - 2rem) - 16px)`,
                }
              : undefined
          }
        >
          <div className="flex items-center gap-1 border-b border-(--id-line) px-2 py-1.5">
            <div
              className={cn(
                "flex min-h-8 min-w-0 flex-1 items-center gap-1.5 text-[13px] font-semibold select-none",
                !disabled && "touch-none cursor-grab active:cursor-grabbing",
              )}
              onPointerDown={(event) => {
                if (disabled || event.button !== 0 || !event.isPrimary) return;
                event.currentTarget.setPointerCapture(event.pointerId);
                drag.current = { id: event.pointerId, x: event.clientX, offset };
              }}
              onPointerMove={(event) => {
                const start = drag.current;
                if (!start || start.id !== event.pointerId || disabled) return;
                const dx = event.clientX - start.x;
                if (Math.abs(dx) > 3 || moving) setDistance(start.offset - dx);
              }}
              onPointerUp={(event) => {
                if (event.pointerId !== drag.current?.id) return;
                if (moving) dock(drag.current.offset - (event.clientX - drag.current.x) <= 10);
                cancel();
              }}
              onLostPointerCapture={cancel}
              onPointerCancel={cancel}
            >
              <GripIcon size={16} />
              <span className="truncate">
                {moving ? (snap ? "Release to dock" : "Release to float") : panelLabel}
              </span>
            </div>
            <button
              type="button"
              className="id-action min-h-7 gap-1 border-0 px-2 text-xs"
              disabled={disabled}
              onClick={() => dock(!docked)}
            >
              <PanelIcon size={16} />
              {docked ? "Float" : "Dock"}
            </button>
          </div>
          <div className="min-h-0 overflow-y-auto overscroll-contain p-2">
            {typeof panel === "function" ? panel({ docked, close }) : panel}
          </div>
        </div>
      </div>
    </div>
  );
});
