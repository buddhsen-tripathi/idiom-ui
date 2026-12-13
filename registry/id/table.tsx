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
        "w-full border-separate border-spacing-0 bg-(--id-surface) text-left font-(family-name:--id-font) text-[13px] text-(--id-fg) [&_th]:font-medium [&_th]:border-b [&_th]:border-(--id-line) [&_th]:text-(--id-muted) [&_td]:border-b [&_td]:border-(--id-line) [&_tr:last-child_td]:border-0 [&_tbody_tr:hover_td]:bg-(--id-subtle) [&_:is(th,td)]:px-3",
        density === "normal" ? "[&_th]:py-2 [&_td]:py-2" : "[&_:is(th,td)]:py-1.5",
        className,
      )}
      {...props}
    />
  );
});
