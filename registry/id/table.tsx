"use client";
import {
  type ComponentPropsWithoutRef,
  forwardRef,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
} from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type TableProps = ComponentPropsWithoutRef<"table"> & {
  density?: "compact" | "normal";
};

export const Table = forwardRef<HTMLTableElement, TableProps>(function Table(
  { density = "normal", className, ...props },
  ref,
) {
  const table = useRef<HTMLTableElement>(null);
  const rows = useRef(new Map<HTMLTableRowElement, number>());
  useImperativeHandle(ref, () => table.current as HTMLTableElement, []);
  // Compare layout positions, which exclude any in-flight visual translation.
  useLayoutEffect(() => {
    const root = table.current;
    if (!root || !window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches) return;
    const positions = new Map<HTMLTableRowElement, number>();
    for (const body of root.tBodies) for (const row of body.rows) positions.set(row, row.offsetTop);
    for (const [row, top] of positions) {
      const previous = rows.current.get(row);
      if (previous === undefined || previous === top) continue;
      const shift = Number.parseFloat(getComputedStyle(row).translate.split(" ")[1] ?? "0") || 0;
      for (const anim of row.getAnimations()) if (anim.id === "id-sort") anim.cancel();
      row.animate([{ translate: `0 ${previous - top + shift}px` }, { translate: "0 0" }], {
        id: "id-sort",
        duration: 440,
        easing: "cubic-bezier(.2,.75,.2,1)",
      });
    }
    rows.current = positions;
  });
  return (
    <table
      ref={table}
      className={cn(
        "w-full border-separate border-spacing-0 bg-(--id-surface) text-left font-(family-name:--id-font) text-[13px] text-(--id-fg) [&_th]:font-medium [&_th]:border-b [&_th]:border-(--id-line) [&_th]:text-(--id-muted) [&_td]:border-b [&_td]:border-(--id-line) [&_tr:last-child_td]:border-0 [&_tbody_tr:hover_td]:bg-(--id-subtle) [&_:is(th,td)]:px-3",
        density === "normal" ? "[&_th]:py-2 [&_td]:py-2" : "[&_:is(th,td)]:py-1.5",
        className,
      )}
      {...props}
    />
  );
});
