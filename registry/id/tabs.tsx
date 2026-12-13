"use client";
import { Tabs as Base } from "@base-ui/react/tabs";
import type { ReactNode } from "react";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type TabsProps = Omit<ComponentPropsWithoutRef<"div">, "defaultValue"> & {
  items: { id: string; label: string; content: ReactNode; disabled?: boolean }[];
  label: string;
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
};

export const Tabs = forwardRef<HTMLDivElement, TabsProps>(function Tabs(
  { className, items, label, defaultValue, value, onValueChange, ...props },
  ref,
) {
  return (
    <Base.Root
      ref={ref}
      className={cn("font-(family-name:--id-font) text-sm text-(--id-fg)", className)}
      defaultValue={defaultValue ?? items.find((item) => !item.disabled)?.id}
      value={value}
      onValueChange={(next) => {
        if (typeof next === "string") onValueChange?.(next);
      }}
      {...props}
    >
      <Base.List
        aria-label={label}
        className="inline-flex max-w-full gap-1 rounded-[calc(var(--id-radius)+3px)] bg-(--id-subtle) p-[3px]"
      >
        {items.map((item) => (
          <Base.Tab
            key={item.id}
            value={item.id}
            disabled={item.disabled}
            className="h-8 cursor-pointer rounded-(--id-radius) px-3 text-[13px] font-medium text-(--id-muted) motion-safe:transition-colors aria-selected:bg-(--id-surface) aria-selected:text-(--id-fg) aria-selected:shadow-(--id-shadow) focus-visible:outline-2 focus-visible:outline-(--id-focus) aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
          >
            {item.label}
          </Base.Tab>
        ))}
      </Base.List>
      {items.map((item) => (
        <Base.Panel
          key={item.id}
          value={item.id}
          className="data-[ending-style]:hidden pt-4 focus-visible:outline-(--id-focus)"
        >
          {item.content}
        </Base.Panel>
      ))}
    </Base.Root>
  );
});
