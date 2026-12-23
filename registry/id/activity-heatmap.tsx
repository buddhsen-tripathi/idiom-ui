"use client";
import {
  type ComponentPropsWithoutRef,
  type CSSProperties,
  forwardRef,
  useId,
  useState,
} from "react";
import { cn } from "../lib/utils";
import { CalendarIcon } from "./icons/calendar";
import { NextIcon } from "./icons/next";
import "./theme.css";
import "./activity-heatmap.css";

export type ActivityDay = { date: string; counts: Record<string, number> };
export type ActivityHeatmapProps = ComponentPropsWithoutRef<"div"> & {
  days: ActivityDay[];
  label?: string;
  defaultTerrain?: boolean;
  onSelectDay?: (day: ActivityDay) => void;
  disabled?: boolean;
};
const dateFormat = new Intl.DateTimeFormat("en", {
  weekday: "short",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

export const ActivityHeatmap = forwardRef<HTMLDivElement, ActivityHeatmapProps>(
  function ActivityHeatmap(
    {
      label = "Activity",
      days,
      defaultTerrain = false,
      onSelectDay,
      disabled,
      className,
      ...props
    },
    ref,
  ) {
    const viewName = useId();
    const [terrain, setTerrain] = useState(defaultTerrain);
    const [selected, setSelected] = useState("");
    const [hover, setHover] = useState("");
    const values = days.map((day) => Object.values(day.counts).reduce((a, b) => a + b, 0));
    const total = values.reduce((a, b) => a + b, 0);
    const max = Math.max(1, ...values);
    const index = days.findIndex((day) => day.date === selected);
    const current = index < 0 ? days.length - 1 : index;
    const day = days[current];
    const hovered = days.findIndex((item) => item.date === hover);
    const preview = hovered < 0 ? current : hovered;
    const offset = days[0] ? (new Date(days[0].date).getUTCDay() + 6) % 7 : 0;
    const columns = Math.ceil((offset + days.length) / 7);
    const events = (count: number) =>
      `${count.toLocaleString("en")} ${count === 1 ? "event" : "events"}`;
    const summary = (i: number) =>
      `${dateFormat.format(new Date(days[i]?.date ?? 0))} · ${events(values[i] ?? 0)}`;
    function select(i: number) {
      const next = days[i];
      if (!next || disabled) return;
      setSelected(next.date);
      setHover("");
      onSelectDay?.(next);
    }
    return (
      <div ref={ref} className={cn("id-panel @container", className)} {...props}>
        <div className="id-row">
          <div className="mr-auto">
            <strong className="id-title">
              <CalendarIcon size={16} /> {label}
            </strong>
            <div className="id-note mt-0.5 tabular-nums">{events(total)}</div>
          </div>
          {day && (
            <fieldset
              aria-label="Activity view"
              className="flex rounded-[calc(var(--id-radius)+3px)] bg-(--id-subtle) p-[3px]"
            >
              {["Grid", "Terrain"].map((name) => (
                <label
                  key={name}
                  className="relative grid min-h-7 cursor-pointer place-items-center rounded-(--id-radius) px-2 text-xs font-medium text-(--id-muted) has-checked:bg-(--id-surface) has-checked:text-(--id-card-fg) has-checked:shadow-(--id-shadow) has-focus-visible:outline-2 has-focus-visible:outline-(--id-focus)"
                >
                  <input
                    type="radio"
                    className="absolute inset-0 size-full cursor-pointer opacity-0"
                    disabled={disabled}
                    name={viewName}
                    checked={terrain === (name === "Terrain")}
                    onChange={() => setTerrain(name === "Terrain")}
                  />
                  {name}
                </label>
              ))}
            </fieldset>
          )}
        </div>
        {day ? (
          <>
            <fieldset aria-label={label} className="id-map min-w-0" data-terrain={terrain}>
              <div
                className="id-landscape"
                style={
                  {
                    gridTemplateColumns: `repeat(${columns},var(--tile))`,
                    "--tile": `min(6.6cqw, ${88 / columns}cqw)`,
                  } as CSSProperties
                }
                onPointerLeave={() => setHover("")}
              >
                {days.map((item, i) => {
                  const amount = values[i] ?? 0;
                  const level = amount ? Math.ceil((4 * amount) / max) : 0;
                  const week = Math.floor((i + offset) / 7);
                  const weekday = (i + offset) % 7;
                  return (
                    <button
                      type="button"
                      key={item.date}
                      className="id-column"
                      style={
                        {
                          gridRow: weekday + 1,
                          gridColumn: week + 1,
                          "--rise": `${1 + (12 * amount) / max}cqw`,
                          "--lag": `${(week / columns) * 155 + weekday * 9}ms`,
                        } as CSSProperties
                      }
                      disabled={disabled}
                      aria-label={summary(i)}
                      aria-pressed={current === i}
                      tabIndex={current === i ? 0 : -1}
                      onPointerEnter={() => !disabled && setHover(item.date)}
                      onClick={() => select(i)}
                      onKeyDown={(event) => {
                        const next = {
                          ArrowUp: i - 1,
                          ArrowDown: i + 1,
                          ArrowLeft: i - 7,
                          ArrowRight: i + 7,
                          Home: 0,
                          End: days.length - 1,
                        }[event.key];
                        if (next === undefined) return;
                        event.preventDefault();
                        if (!days[next]) return;
                        select(next);
                        const button = event.currentTarget.parentElement?.children[next];
                        if (button instanceof HTMLElement) button.focus({ preventScroll: true });
                      }}
                    >
                      <span className="id-day" aria-hidden="true" data-level={level}>
                        <span />
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
            <div className="id-row id-note">
              <span className="mr-auto tabular-nums" role="status">
                {summary(preview)}
              </span>
              <span className="flex items-center gap-1" aria-hidden="true">
                Less
                {[0, 1, 2, 3, 4].map((n) => (
                  <span key={n} className="id-day size-2" data-level={n} />
                ))}
                More
              </span>
            </div>
            <details className="border-t border-(--id-line) pt-3">
              <summary className="id-row cursor-pointer list-none text-[13px] font-semibold">
                Selected day by source
                <span className="id-disclosure ml-auto">
                  <NextIcon size={16} />
                </span>
              </summary>
              <div key={day.date} className="id-change mt-2 grid gap-2">
                {Object.entries(day.counts)
                  .sort(([, a], [, b]) => b - a)
                  .map(([source, count]) => (
                    <div
                      key={source}
                      className="grid grid-cols-[1fr_2fr_auto] items-center gap-3 text-xs"
                    >
                      <span>{source}</span>
                      <span className="overflow-hidden rounded-full bg-(--id-subtle)">
                        <span
                          className="block h-1 rounded-full bg-(--id-series)"
                          style={{ width: `${(100 * count) / (values[current] || 1)}%` }}
                        />
                      </span>
                      <span className="text-right tabular-nums">{count}</span>
                    </div>
                  ))}
                {!Object.keys(day.counts).length && <p className="id-note">No events</p>}
              </div>
            </details>
          </>
        ) : (
          <p className="id-note">No activity yet</p>
        )}
      </div>
    );
  },
);
