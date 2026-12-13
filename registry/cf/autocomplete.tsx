"use client";
import { Autocomplete as Base } from "@base-ui/react/autocomplete";
import { type ComponentPropsWithoutRef, forwardRef, useState } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type AutocompleteProps = Omit<
  ComponentPropsWithoutRef<"input">,
  "value" | "defaultValue"
> & {
  items: string[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};

export const Autocomplete = forwardRef<HTMLInputElement, AutocompleteProps>(function Autocomplete(
  { className, items, value, defaultValue, onValueChange, name, disabled, onBlur, ...props },
  ref,
) {
  const [open, setOpen] = useState(false);
  const [local, setLocal] = useState(defaultValue ?? "");
  function change(text: string) {
    if (value === undefined) setLocal(text);
    onValueChange?.(text);
  }
  return (
    <Base.Root
      open={open}
      onOpenChange={setOpen}
      items={items}
      value={value ?? local}
      onValueChange={change}
      name={name}
      disabled={disabled}
    >
      <div className="relative w-full">
        <Base.Input
          ref={ref}
          onBlur={(event) => {
            onBlur?.(event);
            setOpen(false);
          }}
          className={cn("cf-control", className)}
          {...props}
        />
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
                    onClick={() => change(item)}
                    value={item}
                    className="cf-option data-selected:text-(--cf-link)"
                  >
                    {item}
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
