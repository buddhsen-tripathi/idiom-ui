"use client";
import { Menu } from "@base-ui/react/menu";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { useScope } from "../lib/scope";
import { cn } from "../lib/utils";
import "./theme.css";

const colors = {
  Ready: "bg-(--vc-success)",
  Error: "bg-(--vc-danger)",
  Building: "bg-(--vc-warning)",
  Queued: "bg-(--vc-link)",
  Canceled: "bg-(--vc-muted)",
};
export type DeploymentStatus = keyof typeof colors;
export const deploymentStatuses = Object.keys(colors) as DeploymentStatus[];
export type StatusFilterProps = Omit<ComponentPropsWithoutRef<"button">, "value" | "children"> & {
  value: DeploymentStatus[];
  onValueChange: (statuses: DeploymentStatus[]) => void;
};

export const StatusFilter = forwardRef<HTMLButtonElement, StatusFilterProps>(function StatusFilter(
  { value, onValueChange, disabled, className, ...props },
  ref,
) {
  const scope = useScope();
  const selected = deploymentStatuses.filter((s) => value.includes(s));
  const all = selected.length === deploymentStatuses.length;
  return (
    <Menu.Root>
      <Menu.Trigger
        {...props}
        ref={ref}
        disabled={disabled}
        className={cn(
          "group inline-flex min-h-9 max-w-full cursor-pointer items-center gap-2 rounded-(--vc-radius) border border-(--vc-control) bg-(--vc-secondary) px-3 font-(family-name:--vc-font) text-sm font-medium text-(--vc-secondary-fg) shadow-xs hover:bg-(--vc-subtle) focus-visible:outline-2 focus-visible:outline-(--vc-focus) disabled:opacity-50",
          className,
        )}
      >
        <span aria-hidden="true" className="flex -space-x-1">
          {selected.map((status) => (
            <span
              className={cn("size-2.5 rounded-full border border-(--vc-secondary)", colors[status])}
              key={status}
            />
          ))}
        </span>
        Status
        <span className="rounded-full border border-(--vc-line) px-1.5 text-xs tabular-nums">
          {selected.length}/{deploymentStatuses.length}
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          width="14"
          height="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="group-aria-expanded:rotate-180 motion-safe:transition-transform"
        >
          <path d="m3 6 5 5 5-5" />
        </svg>
      </Menu.Trigger>
      <Menu.Portal {...scope} role="region" aria-label="Status filter">
        <Menu.Positioner align="start" sideOffset={6} collisionPadding={10} className="z-50">
          <Menu.Popup className="max-h-(--available-height) min-w-44 overflow-y-auto rounded-[calc(var(--vc-radius)+4px)] border border-(--vc-line) bg-(--vc-popover) p-1 font-(family-name:--vc-font) text-sm text-(--vc-popover-fg) shadow-lg motion-safe:transition-opacity data-starting-style:opacity-0 data-ending-style:opacity-0">
            {deploymentStatuses.map((status) => (
              <Menu.CheckboxItem
                key={status}
                closeOnClick={false}
                checked={selected.includes(status)}
                disabled={disabled}
                onCheckedChange={(next) =>
                  onValueChange(
                    deploymentStatuses.filter((s) => (s === status ? next : selected.includes(s))),
                  )
                }
                className="flex cursor-pointer items-center gap-2 rounded-(--vc-radius) px-2 py-2 outline-none data-highlighted:bg-(--vc-highlight)"
              >
                <span className={cn("size-2 rounded-full", colors[status])} />
                {status}
                <Menu.CheckboxItemIndicator className="ml-auto">
                  <svg
                    aria-hidden="true"
                    width="15"
                    height="15"
                    viewBox="0 0 16 16"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                  >
                    <path d="m2 8 4 4 8-8" />
                  </svg>
                </Menu.CheckboxItemIndicator>
              </Menu.CheckboxItem>
            ))}
            <Menu.Separator className="my-1 border-t border-(--vc-line)" />
            <Menu.Item
              disabled={disabled}
              closeOnClick={false}
              className="cursor-pointer rounded-(--vc-radius) px-2 py-2 text-xs font-medium outline-none data-highlighted:bg-(--vc-highlight)"
              onClick={() => onValueChange(all ? [] : [...deploymentStatuses])}
            >
              {all ? "Clear all" : "Select all"}
            </Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
});
