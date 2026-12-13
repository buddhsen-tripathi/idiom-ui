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
        className={cn("cf-action", className)}
        {...props}
      >
        {children ?? selected ?? "Choose"}
        <span aria-hidden="true">⌄</span>
      </Menu.Trigger>
      <Menu.Portal {...scope} role="region" aria-label="Actions">
        <Menu.Positioner align="start" sideOffset={5} className="z-50">
          <Menu.Popup className="cf-panel cf-popup max-h-(--available-height) min-w-40 overflow-y-auto p-1 shadow-lg">
            {items.map((item) => (
              <Menu.Item
                key={item.label}
                label={item.label}
                aria-current={item.label === selected ? true : undefined}
                disabled={item.disabled}
                onClick={item.onSelect}
                className="cf-option"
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
