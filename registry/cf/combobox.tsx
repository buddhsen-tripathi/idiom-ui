"use client";
import { Combobox as Base } from "@base-ui/react/combobox";
import { type ComponentPropsWithoutRef, forwardRef, useState } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type ComboboxProps = Omit<ComponentPropsWithoutRef<"input">, "value" | "defaultValue"> & {
  items: string[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
};

export const Combobox = forwardRef<HTMLInputElement, ComboboxProps>(function Combobox(
  { className, items, value, defaultValue, onValueChange, name, disabled, onBlur, ...props },
  ref,
) {
  const [open, setOpen] = useState(false);
  const [local, setLocal] = useState(defaultValue ?? null);
  const [query, setQuery] = useState<string | null>(null);
  const selected = value === undefined ? local : value;
  return (
    <Base.Root
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setQuery(null);
      }}
      inputValue={open && query !== null ? query : (selected ?? "")}
      onInputValueChange={setQuery}
      items={items}
      value={selected}
      onValueChange={(next) => {
        if (value === undefined) setLocal(next);
        onValueChange?.(next);
      }}
      name={name}
      disabled={disabled}
    >
      <div className="relative w-full">
        <Base.Input
          ref={ref}
          onBlur={(event) => {
            onBlur?.(event);
            setOpen(false);
            setQuery(null);
          }}
          className={cn("cf-control pr-9", className)}
          {...props}
        />
        <Base.Trigger
          aria-label="Show options"
          className="cf-focus absolute inset-y-0 right-0 cursor-pointer px-3"
        >
          ⌄
        </Base.Trigger>
      </div>
      {open && (
        <Base.Portal role="region" aria-label="Suggestions">
          <Base.Positioner sideOffset={4} className="z-50 w-(--anchor-width)">
            <div className="cf-panel cf-popup max-h-[min(16rem,var(--available-height))] overflow-auto p-1 shadow-lg">
              <Base.Empty className="px-2 text-(--cf-muted) not-empty:py-2">No matches</Base.Empty>
              <Base.List>
                {(item: string) => (
                  <Base.Item
                    key={item}
                    value={item}
                    className="cf-option justify-between data-selected:bg-(--cf-subtle)"
                  >
                    {item}
                    <Base.ItemIndicator aria-hidden="true">✓</Base.ItemIndicator>
                  </Base.Item>
                )}
              </Base.List>
            </div>
          </Base.Positioner>
        </Base.Portal>
      )}
    </Base.Root>
  );
});
