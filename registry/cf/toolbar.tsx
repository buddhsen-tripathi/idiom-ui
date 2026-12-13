"use client";
import { Toolbar as Base } from "@base-ui/react/toolbar";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type ToolbarProps = ComponentPropsWithoutRef<"div"> & {
  label: string;
  items: { label: string; onClick: () => void; pressed?: boolean; disabled?: boolean }[];
};

export const Toolbar = forwardRef<HTMLDivElement, ToolbarProps>(function Toolbar(
  { className, items, label, ...props },
  ref,
) {
  return (
    <Base.Root
      ref={ref}
      aria-label={label}
      className={cn("cf-panel inline-flex flex-wrap gap-0.5 p-0.5", className)}
      {...props}
    >
      {items.map((item) => (
        <Base.Button
          type="button"
          key={item.label}
          disabled={item.disabled}
          aria-pressed={item.pressed}
          onClick={item.onClick}
          className="cf-option cf-focus rounded-[calc(var(--cf-radius)-2px)] border border-transparent px-3 py-1.5 text-(--cf-muted) hover:text-(--cf-fg) aria-pressed:border-(--cf-line) aria-pressed:bg-(--cf-subtle) aria-pressed:text-(--cf-fg) aria-pressed:shadow-sm"
        >
          {item.label}
        </Base.Button>
      ))}
    </Base.Root>
  );
});
