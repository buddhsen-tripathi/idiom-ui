"use client";
import { Tabs as Base } from "@base-ui/react/tabs";
import type { ReactNode } from "react";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type TabsProps = Omit<ComponentPropsWithoutRef<"div">, "defaultValue"> & {
  items: { id: string; label: ReactNode; content: ReactNode; disabled?: boolean }[];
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
        className="relative isolate inline-flex max-w-full gap-1 rounded-[calc(var(--id-radius)+3px)] bg-(--id-subtle) p-[3px]"
      >
        {items.map((item) => (
          <Base.Tab
            key={item.id}
            value={item.id}
            disabled={item.disabled}
            className="h-8 cursor-pointer rounded-(--id-radius) px-3 text-[13px] font-medium text-(--id-muted) motion-safe:transition-colors aria-selected:text-(--id-card-fg) focus-visible:outline-2 focus-visible:outline-(--id-focus) aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
          >
            {item.label}
          </Base.Tab>
        ))}
        <Base.Indicator className="pointer-events-none absolute -z-10 top-(--active-tab-top) left-(--active-tab-left) h-(--active-tab-height) w-(--active-tab-width) rounded-(--id-radius) bg-(--id-surface) shadow-(--id-shadow) motion-safe:transition-[left,width] motion-safe:duration-300 motion-safe:ease-out" />
      </Base.List>
      {items.map((item) => (
        <Base.Panel
          key={item.id}
          value={item.id}
          className="id-tab-panel data-[ending-style]:hidden pt-4 focus-visible:outline-(--id-focus)"
        >
          {item.content}
        </Base.Panel>
      ))}
    </Base.Root>
  );
});
