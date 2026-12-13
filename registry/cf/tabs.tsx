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
      className={cn("text-sm text-(--cf-fg)", className)}
      defaultValue={defaultValue ?? items.find((item) => !item.disabled)?.id}
      value={value}
      onValueChange={(next) => {
        if (typeof next === "string") onValueChange?.(next);
      }}
      {...props}
    >
      <Base.List aria-label={label} className="flex gap-4 border-b border-(--cf-line)">
        {items.map((item) => (
          <Base.Tab
            key={item.id}
            value={item.id}
            disabled={item.disabled}
            className="cf-focus cursor-pointer border-b-2 border-transparent px-1 py-2 text-(--cf-muted) aria-selected:border-(--cf-primary) aria-selected:text-(--cf-link) aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
          >
            {item.label}
          </Base.Tab>
        ))}
      </Base.List>
      {items.map((item) => (
        <Base.Panel
          key={item.id}
          value={item.id}
          className="data-[ending-style]:hidden cf-focus pt-3"
        >
          {item.content}
        </Base.Panel>
      ))}
    </Base.Root>
  );
});
