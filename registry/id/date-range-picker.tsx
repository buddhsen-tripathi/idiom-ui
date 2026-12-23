"use client";
import { Popover } from "@base-ui/react/popover";
import {
  type ComponentPropsWithoutRef,
  forwardRef,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { useScope } from "../lib/scope";
import { cn } from "../lib/utils";
import { Dropdown } from "./dropdown";
import { CalendarIcon } from "./icons/calendar";
import { NextIcon } from "./icons/next";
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
const dateLabel = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
});

function localDate(date: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
type Period = { start: Date; end: Date | null };
function shift(date: Date, days: number) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}
function pageMonth(date: Date, delta: number) {
  const year = date.getFullYear();
  const month = date.getMonth() + delta;
  const last = new Date(year, month + 1, 0).getDate();
  return new Date(year, month, Math.min(last, date.getDate()));
}
function short(date: Date) {
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}
function Calendar({ period, change }: { period: Period; change: (period: Period) => void }) {
  const [cursor, setCursor] = useState(period.end ?? period.start);
  const [hover, setHover] = useState<Date | null>(null);
  const focus = useRef(false);
  const active = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    if (focus.current) active.current?.focus();
    focus.current = false;
  });
  const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
  const gridStart = shift(first, -((first.getDay() + 6) % 7));
  const today = shift(new Date(), 0);
  const { start, end } = period;
  const until = end ?? hover ?? cursor;
  const lo = Math.min(+start, +until);
  const hi = Math.max(+start, +until);
  const month = first.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  function navigate(date: Date, withFocus = false) {
    focus.current = withFocus;
    setHover(null);
    setCursor(date);
  }
  return (
    <div className="grid gap-2">
      <div className="id-row justify-between">
        <button
          type="button"
          aria-label="Previous month"
          className="id-action px-2"
          onClick={() => navigate(pageMonth(cursor, -1))}
        >
          <span className="rotate-180">
            <NextIcon size={16} />
          </span>
        </button>
        <strong aria-live="polite">{month}</strong>
        <button
          type="button"
          aria-label="Next month"
          className="id-action px-2"
          onClick={() => navigate(pageMonth(cursor, 1))}
        >
          <NextIcon size={16} />
        </button>
      </div>
      <fieldset
        className="grid min-w-0 grid-cols-7 text-center text-xs"
        aria-label="Calendar days"
        onPointerLeave={() => setHover(null)}
      >
        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
          <span key={d} aria-hidden="true" className="id-note py-1">
            {d}
          </span>
        ))}
        {Array.from({ length: 42 }, (_, i) => shift(gridStart, i)).map((date) => {
          const selected = +date === +start || (end && +date === +end);
          const within = +date >= lo && +date <= hi;
          const current = +date === +cursor;
          return (
            <button
              key={localDate(date)}
              type="button"
              tabIndex={current ? 0 : -1}
              ref={current ? active : null}
              aria-label={dateLabel.format(date)}
              aria-current={+today === +date ? "date" : undefined}
              aria-pressed={end ? within : +date === +start}
              className={cn(
                "group relative grid h-8 cursor-pointer place-items-center tabular-nums motion-safe:transition-colors focus-visible:z-10",
                within && "bg-(--id-info-bg) text-(--id-info-fg)",
                +date === lo && "rounded-l-full",
                +date === hi && "rounded-r-full",
                !within && date.getMonth() !== first.getMonth() && "text-(--id-muted)",
              )}
              onPointerEnter={() => {
                if (!end) setHover(date);
              }}
              onKeyDown={(e) => {
                const offsets: Record<string, number> = {
                  ArrowLeft: -1,
                  ArrowRight: 1,
                  ArrowUp: -7,
                  ArrowDown: 7,
                  Home: -(date.getDay() + 6) % 7,
                  End: 6 - ((date.getDay() + 6) % 7),
                };
                const days = offsets[e.key];
                if (days !== undefined) {
                  e.preventDefault();
                  navigate(shift(date, days), true);
                }
                if (e.key === "PageUp" || e.key === "PageDown") {
                  e.preventDefault();
                  navigate(
                    pageMonth(date, (e.key === "PageUp" ? -1 : 1) * (e.shiftKey ? 12 : 1)),
                    true,
                  );
                }
              }}
              onClick={() => {
                navigate(date, true);
                change(
                  end
                    ? { start: date, end: null }
                    : date < start
                      ? { start: date, end: start }
                      : { start, end: date },
                );
              }}
            >
              <span
                className={cn(
                  "grid size-8 place-items-center rounded-full motion-safe:transition-colors",
                  selected
                    ? "bg-(--id-primary) text-(--id-on-primary)"
                    : "group-hover:ring-1 group-hover:ring-(--id-focus)",
                  +today === +date && "underline underline-offset-4",
                )}
              >
                {date.getDate()}
              </span>
            </button>
          );
        })}
      </fieldset>
      <div className="id-row justify-between">
        <span role="status" className="text-[13px] font-medium">
          {short(start)} → {end ? short(end) : "Choose end date"}
        </span>
        <button
          type="button"
          className="id-action border-0 text-xs"
          onClick={() => navigate(today, true)}
        >
          Today
        </button>
      </div>
    </div>
  );
}
const minute = { label: "Minutes", factor: 1 };
const hour = { label: "Hours", factor: 60 };
const day = { label: "Days", factor: 1440 };
const units = [minute, hour, day];
function unitFor(minutes: number) {
  if (minutes % day.factor === 0) return day;
  if (minutes % hour.factor === 0) return hour;
  return minute;
}
const presets = [60, 1440, 10080, 43200];
function describe(range: DateRange) {
  if ("start" in range) return `${localDate(range.start)} – ${localDate(range.end)}`;
  const n = range.minutes;
  if (n === 60) return "Last hour";
  if (n === 1440) return "Last 24 hours";
  if (n % 1440 === 0) return `Last ${n / 1440} days`;
  if (n % 60 === 0) return `Last ${n / 60} hours`;
  return n === 1 ? "Last minute" : `Last ${n} minutes`;
}
export const DateRangePicker = forwardRef<HTMLButtonElement, DateRangePickerProps>(
  function DateRangePicker(
    { value, defaultValue = { minutes: 10080 }, onValueChange, className, ...props },
    ref,
  ) {
    const scope = useScope();
    const [local, setLocal] = useState(defaultValue);
    const current = value ?? local;
    const [open, setOpen] = useState(false);
    const [calendar, setCalendar] = useState(false);
    const [period, setPeriod] = useState<Period | null>(null);
    const [unit, setUnit] = useState(day);
    const [amount, setAmount] = useState(7);
    const valid = Number.isInteger(amount) && amount > 0 && amount <= 9999;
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
            setCalendar("start" in current);
            const minutes = "minutes" in current ? current.minutes : 10080;
            const initialUnit = unitFor(minutes);
            setAmount(minutes / initialUnit.factor);
            setUnit(initialUnit);
            const today = shift(new Date(), 0);
            setPeriod(
              "start" in current
                ? { start: shift(current.start, 0), end: shift(current.end, 0) }
                : { start: shift(today, 1 - Math.ceil(minutes / 1440)), end: today },
            );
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
          <CalendarIcon size={16} />
          <span key={describe(current)} className="id-change">
            {describe(current)}
          </span>
          <span className="id-chevron">
            <NextIcon size={16} />
          </span>
        </Popover.Trigger>
        <Popover.Portal {...scope}>
          <Popover.Positioner
            sideOffset={8}
            collisionPadding={12}
            className="z-50 w-[min(22rem,calc(100vw-24px))]"
          >
            <Popover.Popup className="id-panel id-popup max-h-(--available-height) overflow-y-auto gap-2 p-3">
              <Popover.Title className="sr-only">Date range</Popover.Title>
              <div className="relative isolate grid grid-cols-2 rounded-(--id-radius) bg-(--id-subtle) p-1">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-y-1 left-1 -z-10 w-[calc(50%-4px)] rounded-(--id-radius) bg-(--id-surface) shadow-(--id-shadow) motion-safe:transition-transform motion-safe:duration-300",
                    calendar && "translate-x-full",
                  )}
                />
                {["Rolling", "Calendar"].map((label, i) => (
                  <button
                    type="button"
                    key={label}
                    className="h-8 cursor-pointer text-[13px] font-medium"
                    aria-pressed={calendar === Boolean(i)}
                    onClick={() => setCalendar(Boolean(i))}
                  >
                    {label}
                  </button>
                ))}
              </div>
              {calendar && period ? (
                <Calendar period={period} change={setPeriod} />
              ) : (
                <div className="grid gap-3">
                  <div className="grid grid-cols-2 gap-2">
                    {presets.map((minutes) => (
                      <button
                        type="button"
                        key={minutes}
                        className="id-action"
                        aria-pressed={minutes === amount * unit.factor}
                        onClick={() => select({ minutes })}
                      >
                        {describe({ minutes })}
                      </button>
                    ))}
                  </div>
                  <div className="id-row flex-nowrap border-t border-(--id-line) pt-3">
                    <span className="text-[13px]">Last</span>
                    <input
                      type="number"
                      aria-label="Window length"
                      min={1}
                      max={9999}
                      step={1}
                      value={amount || ""}
                      aria-invalid={!valid}
                      className="id-field min-w-0 flex-1 tabular-nums"
                      onChange={(e) => setAmount(Number(e.target.value))}
                    />
                    <Dropdown
                      aria-label={`Window unit, ${unit.label}`}
                      className="w-36 shrink-0"
                      selected={unit.label}
                      items={units.map((option) => ({
                        label: option.label,
                        onSelect: () => setUnit(option),
                      }))}
                    />
                  </div>
                  <span className="id-note">
                    {valid
                      ? "This window moves with the current time."
                      : "Use a whole number from 1 to 9,999."}
                  </span>
                </div>
              )}
              <div className="id-row sticky -bottom-3 justify-end bg-(--id-surface) py-1">
                <Popover.Close className="id-action">Cancel</Popover.Close>
                <button
                  className="id-solid"
                  type="button"
                  disabled={calendar ? !period?.end : !valid}
                  onClick={() => {
                    if (!calendar) select({ minutes: amount * unit.factor });
                    else if (period?.end)
                      select({ start: period.start, end: new Date(+shift(period.end, 1) - 1) });
                  }}
                >
                  {calendar ? "Apply dates" : "Apply window"}
                </button>
              </div>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    );
  },
);
