"use client";
import { Popover } from "@base-ui/react/popover";
import { type ComponentPropsWithoutRef, forwardRef, useState } from "react";
import { cn } from "../lib/utils";
import { Icon } from "./internal/icon";
import "./theme.css";

export type DateRange = { minutes: number } | { start: Date; end: Date };
export type DateRangePickerProps = Omit<
  ComponentPropsWithoutRef<"button">,
  "children" | "value" | "defaultValue"
> & {
  value?: DateRange;
  defaultValue?: DateRange;
  onValueChange?: (value: DateRange) => void;
};
function localDate(date: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
function dates(range: DateRange) {
  const end = new Date();
  return "minutes" in range
    ? { start: new Date(end.getTime() - range.minutes * 60000), end }
    : range;
}
const presets = [60, 1440, 10080, 43200];
function describe(range: DateRange) {
  if ("start" in range) return `${localDate(range.start)} – ${localDate(range.end)}`;
  const n = range.minutes;
  if (n === 60) return "Last hour";
  if (n === 1440) return "Last 24 hours";
  return n % 1440 === 0 ? `Last ${n / 1440} days` : `Last ${n} minutes`;
}
export const DateRangePicker = forwardRef<HTMLButtonElement, DateRangePickerProps>(
  function DateRangePicker(
    { value, defaultValue = { minutes: 10080 }, onValueChange, className, ...props },
    ref,
  ) {
    const [local, setLocal] = useState(defaultValue);
    const current = value ?? local;
    const [open, setOpen] = useState(false);
    const [start, setStart] = useState("");
    const [end, setEnd] = useState("");
    const invalid = !start || !end || start > end;
    function select(range: DateRange) {
      if (value === undefined) setLocal(range);
      onValueChange?.(range);
      setOpen(false);
    }
    return (
      <Popover.Root
        open={open}
        onOpenChange={(next) => {
          if (next) {
            const bounds = dates(current);
            setStart(localDate(bounds.start));
            setEnd(localDate(bounds.end));
          }
          setOpen(next);
        }}
      >
        <Popover.Trigger
          {...props}
          ref={ref}
          className={cn(
            "id-action bg-(--id-surface) text-(--id-card-fg) shadow-(--id-shadow) font-(family-name:--id-font)",
            className,
          )}
        >
          <Icon name="calendar" />
          <span key={describe(current)} className="id-change">
            {describe(current)}
          </span>
          <span className="id-chevron">
            <Icon name="next" />
          </span>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner
            sideOffset={8}
            collisionPadding={12}
            className="z-50 w-[min(22rem,calc(100vw-24px))]"
          >
            <Popover.Popup className="id-panel id-popup max-h-(--available-height) overflow-y-auto">
              <Popover.Title className="id-title">Date range</Popover.Title>
              <div className="grid grid-cols-2 gap-2">
                {presets.map((minutes) => (
                  <button
                    type="button"
                    key={minutes}
                    className="id-action"
                    aria-pressed={"minutes" in current && current.minutes === minutes}
                    onClick={() => select({ minutes })}
                  >
                    {describe({ minutes })}
                  </button>
                ))}
              </div>
              <div className="id-row">
                <label className="min-w-0 flex-1 basis-32">
                  Start
                  <input
                    type="date"
                    className="id-field"
                    value={start}
                    onChange={(e) => setStart(e.target.value)}
                  />
                </label>
                <label className="min-w-0 flex-1 basis-32">
                  End
                  <input
                    type="date"
                    className="id-field"
                    min={start}
                    value={end}
                    onChange={(e) => setEnd(e.target.value)}
                  />
                </label>
              </div>
              {invalid && <p role="alert">Choose both dates in chronological order.</p>}
              <div className="id-row justify-end">
                <Popover.Close className="id-action">Cancel</Popover.Close>
                <button
                  className="id-solid"
                  type="button"
                  disabled={invalid}
                  onClick={() =>
                    select({
                      start: new Date(`${start}T00:00:00`),
                      end: new Date(`${end}T23:59:59.999`),
                    })
                  }
                >
                  Apply dates
                </button>
              </div>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    );
  },
);
