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
      className={cn("font-(family-name:--vc-font) text-sm text-(--vc-fg)", className)}
      defaultValue={defaultValue ?? items.find((item) => !item.disabled)?.id}
      value={value}
      onValueChange={(next) => {
        if (typeof next === "string") onValueChange?.(next);
      }}
      {...props}
    >
      <Base.List aria-label={label} className="flex gap-5 border-b border-(--vc-line)">
        {items.map((item) => (
          <Base.Tab
            key={item.id}
            value={item.id}
            disabled={item.disabled}
            className="group h-[50px] cursor-pointer border-b-2 border-transparent font-normal text-(--vc-muted) aria-selected:border-(--vc-primary) aria-selected:text-(--vc-fg) focus-visible:outline-2 focus-visible:outline-(--vc-focus) aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
          >
            <span className="rounded-(--vc-radius) px-0.5 py-1.5 group-hover:group-aria-[disabled=false]:bg-(--vc-subtle)">
              {item.label}
            </span>
          </Base.Tab>
        ))}
      </Base.List>
      {items.map((item) => (
        <Base.Panel
          key={item.id}
          value={item.id}
          className="data-[ending-style]:hidden pt-4 focus-visible:outline-(--vc-focus)"
        >
          {item.content}
        </Base.Panel>
      ))}
    </Base.Root>
  );
});
