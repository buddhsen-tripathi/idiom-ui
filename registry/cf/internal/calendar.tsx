"use client";
import { type KeyboardEvent, type RefObject, useRef } from "react";
import { cn } from "../../lib/utils";

const day = 86400000;
export const iso = (date: Date) => date.toISOString().slice(0, 10);
const addDays = (date: Date, n: number) => new Date(date.getTime() + n * day);
const monthLabel = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
export const dateLabel = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

function shiftMonth(date: Date, amount: number) {
  const next = new Date(date);
  next.setUTCMonth(date.getUTCMonth() + amount + 1, 0);
  next.setUTCDate(Math.min(date.getUTCDate(), next.getUTCDate()));
  return next;
}

export function CalendarIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <rect x="2" y="3" width="12" height="11" rx="2" />
      <path d="M2 6.5h12M5 1v4m6-4v4" />
    </svg>
  );
}

type CalendarProps = {
  selected: string;
  end?: string;
  today: string;
  lower?: string;
  upper?: string;
  cursor: string;
  setCursor: (next: string) => void;
  choose: (date: string) => void;
  initialFocus?: RefObject<HTMLButtonElement | null>;
};

export function Calendar({
  selected,
  end,
  today,
  lower = "0001-01-01",
  upper = "9999-12-31",
  cursor,
  setCursor,
  choose,
  initialFocus,
}: CalendarProps) {
  const dayRef = useRef<HTMLButtonElement>(null);
  const active = initialFocus ?? dayRef;
  const clamp = (date: string) => (date < lower ? lower : date > upper ? upper : date);
  const current = new Date(cursor);
  const first = addDays(current, 1 - current.getUTCDate());
  const start = addDays(first, -first.getUTCDay());
  const weeks = Math.ceil((first.getUTCDay() + addDays(shiftMonth(first, 1), -1).getUTCDate()) / 7);

  function move(event: KeyboardEvent<HTMLButtonElement>) {
    const weekday = current.getUTCDay();
    const offsets: Record<string, number> = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -7,
      ArrowDown: 7,
      Home: -weekday,
      End: 6 - weekday,
    };
    const delta = offsets[event.key];
    const months = event.shiftKey ? 12 : 1;
    const next =
      delta !== undefined
        ? addDays(current, delta)
        : event.key === "PageUp"
          ? shiftMonth(current, -months)
          : event.key === "PageDown"
            ? shiftMonth(current, months)
            : null;
    if (!next) return;
    event.preventDefault();
    if (next.getUTCFullYear() < 1 || next.getUTCFullYear() > 9999) return;
    setCursor(clamp(iso(next)));
    requestAnimationFrame(() => active.current?.focus());
  }

  return (
    <>
      <div className="flex items-center gap-1">
        <span className="me-auto font-medium" aria-live="polite">
          {monthLabel.format(current)}
        </span>
        {[-1, 1].map((amount) => {
          const month = shiftMonth(current, amount);
          const outside = month.getUTCFullYear() < 1 || month.getUTCFullYear() > 9999;
          const next = outside ? cursor : clamp(iso(month));
          return (
            <button
              type="button"
              key={amount}
              aria-label={amount < 0 ? "Previous month" : "Next month"}
              disabled={next.slice(0, 7) === cursor.slice(0, 7)}
              className="cf-focus grid size-8 cursor-pointer place-items-center rounded-md hover:bg-(--cf-highlight) disabled:cursor-not-allowed disabled:opacity-35"
              onClick={() => setCursor(next)}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "size-2 rotate-45",
                  amount < 0 ? "border-b border-l" : "border-t border-r",
                )}
              />
            </button>
          );
        })}
      </div>
      <table
        aria-label={monthLabel.format(current)}
        className="mt-1 w-full table-fixed text-center"
      >
        <thead>
          <tr>
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((name) => (
              <th key={name} scope="col" className="h-8 text-xs font-normal text-(--cf-muted)">
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: weeks }, (_, week) => {
            const sunday = addDays(start, week * 7);
            return (
              <tr key={iso(sunday)}>
                {Array.from({ length: 7 }, (_, index) => {
                  const date = addDays(sunday, index);
                  const key = iso(date);
                  const unavailable =
                    date.getUTCFullYear() < 1 ||
                    date.getUTCFullYear() > 9999 ||
                    key < lower ||
                    key > upper;
                  const inside = Boolean(end && key > selected && key < end);
                  const endpoint = key === selected || key === end;
                  return (
                    <td key={key} className="h-10">
                      <div
                        className={cn(
                          "grid h-8 place-items-center",
                          inside && "bg-(--cf-highlight)",
                        )}
                      >
                        <button
                          type="button"
                          ref={key === cursor ? active : undefined}
                          disabled={unavailable}
                          aria-label={dateLabel.format(date)}
                          aria-pressed={endpoint || inside}
                          aria-current={key === today ? "date" : undefined}
                          tabIndex={key === cursor ? 0 : -1}
                          className={cn(
                            "cf-focus size-8 max-w-full cursor-pointer rounded-md enabled:hover:bg-(--cf-highlight) disabled:cursor-not-allowed disabled:opacity-35",
                            date.getUTCMonth() !== current.getUTCMonth() && "text-(--cf-muted)",
                            key === today && "font-medium text-(--cf-link)",
                            end && selected !== end && key === selected && "rounded-e-none",
                            end && selected !== end && key === end && "rounded-s-none",
                            endpoint &&
                              "bg-(--cf-fg) font-medium text-(--cf-surface) enabled:hover:bg-(--cf-fg)",
                          )}
                          onClick={() => {
                            setCursor(key);
                            choose(key);
                          }}
                          onKeyDown={move}
                        >
                          {date.getUTCDate()}
                        </button>
                      </div>
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}
