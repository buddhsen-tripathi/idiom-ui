"use client";
import { Menu } from "@base-ui/react/menu";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { useScope } from "../lib/scope";
import { cn } from "../lib/utils";
import "./theme.css";

export type DropdownProps = ComponentPropsWithoutRef<"button"> & {
  selected?: string;
  items: { label: string; onSelect: () => void; disabled?: boolean }[];
};

export const Dropdown = forwardRef<HTMLButtonElement, DropdownProps>(function Dropdown(
  { className, items, selected, children, disabled, ...props },
  ref,
) {
  const scope = useScope();
  return (
    <Menu.Root>
      <Menu.Trigger
        ref={ref}
        disabled={disabled || !items.length}
        className={cn(
          "inline-flex h-9 items-center gap-3 rounded-(--vc-radius) border border-(--vc-control) bg-(--vc-secondary) px-3 text-sm font-medium text-(--vc-secondary-fg) shadow-xs hover:bg-(--vc-subtle) disabled:opacity-50",
          className,
        )}
        {...props}
      >
        {children ?? selected ?? "Choose"}
        <span aria-hidden="true">▾</span>
      </Menu.Trigger>
      <Menu.Portal {...scope} role="region" aria-label="Actions">
        <Menu.Positioner align="start" sideOffset={5} className="z-50">
          <Menu.Popup className="rounded-[calc(var(--vc-radius)+4px)] border border-(--vc-line) bg-(--vc-popover) font-(family-name:--vc-font) text-sm text-(--vc-popover-fg) motion-safe:transition-opacity data-starting-style:opacity-0 data-ending-style:opacity-0 max-h-(--available-height) min-w-40 overflow-y-auto p-1 shadow-lg">
            {items.map((item) => (
              <Menu.Item
                key={item.label}
                label={item.label}
                aria-current={item.label === selected ? true : undefined}
                disabled={item.disabled}
                onClick={item.onSelect}
                className="cursor-pointer rounded-(--vc-radius) px-2 py-1.5 outline-none data-highlighted:bg-(--vc-highlight) data-disabled:opacity-50 aria-current:font-semibold"
              >
                {item.label}
              </Menu.Item>
            ))}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
});
