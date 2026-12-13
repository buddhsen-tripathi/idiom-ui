import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type TableProps = ComponentPropsWithoutRef<"table"> & {
  density?: "compact" | "normal";
};

export const Table = forwardRef<HTMLTableElement, TableProps>(function Table(
  { density = "normal", className, ...props },
  ref,
) {
  return (
    <table
      ref={ref}
      className={cn(
        "w-full border-separate border-spacing-0 bg-(--vc-surface) text-left font-(family-name:--vc-font) text-sm text-(--vc-fg) [&_th]:font-medium [&_th]:bg-(--vc-subtle) [&_th]:text-(--vc-muted) [&_tr>:first-child]:rounded-s-(--vc-radius) [&_tr>:last-child]:rounded-e-(--vc-radius) [&_tbody_tr:hover_td]:bg-(--vc-subtle) [&_:is(th,td)]:px-3",
        density === "normal" ? "[&_th]:py-2 [&_td]:py-2.5" : "[&_:is(th,td)]:py-1.5",
        className,
      )}
      {...props}
    />
  );
});
