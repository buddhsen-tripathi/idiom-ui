"use client";
import { Menu } from "@base-ui/react/menu";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { useScope } from "../lib/scope";
import { cn } from "../lib/utils";
import { CheckIcon } from "./icons/check";
import { NextIcon } from "./icons/next";
import "./theme.css";

export type DropdownProps = ComponentPropsWithoutRef<"button"> & {
  items: { label: string; onSelect: () => void; disabled?: boolean }[];
  selected?: string;
};

export const Dropdown = forwardRef<HTMLButtonElement, DropdownProps>(function Dropdown(
  { items, selected, children, disabled, className, ...props },
  ref,
) {
  const label = children ?? selected ?? "Choose";
  const scope = useScope();
  return (
    <Menu.Root>
      <Menu.Trigger
        {...props}
        ref={ref}
        disabled={disabled || !items.length}
        className={cn("id-action id-dropdown", className)}
      >
        <span key={selected} className="id-change truncate">
          {label}
        </span>
        <span className="id-chevron">
          <NextIcon size={16} />
        </span>
      </Menu.Trigger>
      <Menu.Portal {...scope} role="region" aria-label="Menu options">
        <Menu.Positioner align="start" sideOffset={6} collisionPadding={10} className="z-50">
          <Menu.Popup className="id-popup id-menu">
            {items.map((item, index) => (
              <Menu.Item
                key={item.label}
                style={{ animationDelay: `${Math.min(index, 6) * 24}ms` }}
                label={item.label}
                aria-current={item.label === selected ? true : undefined}
                disabled={item.disabled}
                onClick={item.onSelect}
                className="id-option"
              >
                {item.label}
                {item.label === selected && <CheckIcon size={16} />}
              </Menu.Item>
            ))}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
});
