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
        "w-full border-collapse bg-(--cf-surface) text-left font-(family-name:--cf-font) text-sm text-(--cf-fg) [&_th]:font-medium [&_thead]:bg-(--cf-background) [&_thead_th+th]:relative [&_thead_th+th]:before:absolute [&_thead_th+th]:before:start-0 [&_thead_th+th]:before:inset-y-1/4 [&_thead_th+th]:before:w-px [&_thead_th+th]:before:bg-(--cf-line) [&_thead]:text-(--cf-muted) [&_tr]:border-b [&_tr]:border-(--cf-line) [&_tbody_tr:hover]:bg-(--cf-subtle) [&_:is(th,td)]:px-3",
        density === "normal" ? "[&_:is(th,td)]:py-3.5" : "[&_:is(th,td)]:py-1.5",
        className,
      )}
      {...props}
    />
  );
});
