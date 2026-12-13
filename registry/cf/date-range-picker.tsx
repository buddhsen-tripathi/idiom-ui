"use client";
import { Popover } from "@base-ui/react/popover";
import { type ComponentPropsWithoutRef, forwardRef, useEffect, useState } from "react";
import { cn } from "../lib/utils";
import { Calendar, CalendarIcon } from "./internal/calendar";
import { Select } from "./select";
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

type Zone = "local" | "utc";
const presets = [30, 60, 360, 720, 1440, 10080, 43200];

function duration(minutes: number) {
  const [amount, unit] =
    minutes > 1440 && minutes % 1440 === 0
      ? [minutes / 1440, "day"]
      : minutes % 60 === 0
        ? [minutes / 60, "hour"]
        : [minutes, "minute"];
  return `Last ${amount} ${unit}${amount === 1 ? "" : "s"}`;
}

function parseDuration(text: string) {
  const match = /^(?:last\s+)?(\d{1,6})\s*(m|min(?:ute)?s?|h|hrs?|hours?|d|days?|w|weeks?)$/i.exec(
    text.trim(),
  );
  if (!match) return 0;
  const unit = match[2]?.toLowerCase();
  return (
    Number(match[1]) *
    (unit?.startsWith("w") ? 10080 : unit?.startsWith("d") ? 1440 : unit?.startsWith("h") ? 60 : 1)
  );
}

function stamp(date: Date, zone: Zone) {
  const offset = zone === "utc" ? 0 : date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60000).toISOString().slice(0, 16).replace("T", " ");
}

function parseStamp(text: string, zone: Zone) {
  if (!/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(text)) return null;
  const date = new Date(text.replace(" ", "T") + (zone === "utc" ? "Z" : ""));
  // Round-trip to reject overflow dates and times skipped by daylight saving.
  return Number.isFinite(date.getTime()) && stamp(date, zone) === text ? date : null;
}

function fields(value: DateRange, zone: Zone, now: Date) {
  const range =
    "minutes" in value
      ? { start: new Date(now.getTime() - value.minutes * 60000), end: now }
      : value;
  return { start: stamp(range.start, zone), end: stamp(range.end, zone) };
}

function localZoneName(now: Date) {
  const name = (format: "short" | "long") =>
    new Intl.DateTimeFormat("en-US", { timeZoneName: format })
      .formatToParts(now)
      .find((part) => part.type === "timeZoneName")?.value;
  return name("short") === "UTC" ? "Local time (UTC)" : `${name("long")} (${name("short")})`;
}

export const DateRangePicker = forwardRef<HTMLButtonElement, DateRangePickerProps>(
  function DateRangePicker(
    { value, defaultValue = { minutes: 1440 }, onValueChange, className, ...props },
    ref,
  ) {
    const [local, setLocal] = useState(defaultValue);
    const applied = value ?? local;
    const [open, setOpen] = useState(false);
    // Render absolute timestamps in UTC until the browser's time zone is available.
    const [displayZone, setDisplayZone] = useState<Zone>("utc");
    useEffect(() => setDisplayZone("local"), []);
    const [zone, setZone] = useState<Zone>("local");
    const [now, setNow] = useState<Date | null>(null);
    const [cursor, setCursor] = useState("2000-01-01");
    const [draft, setDraft] = useState({ start: "", end: "" });
    const [minutes, setMinutes] = useState<number | null>(null);
    const [query, setQuery] = useState("");
    const [anchor, setAnchor] = useState("");
    const start = parseStamp(draft.start, zone);
    const end = parseStamp(draft.end, zone);
    const valid = start && end && start <= end;
    const custom = parseDuration(query);
    const canApply = custom > 0 || (valid && !query.trim());
    const ranges = minutes && !presets.includes(minutes) ? [minutes, ...presets] : presets;
    const choices = custom
      ? [custom]
      : ranges.filter((n) => duration(n).toLowerCase().includes(query.trim().toLowerCase()));

    function load(range: DateRange, clock: Date, nextZone: Zone) {
      const next = fields(range, nextZone, clock);
      setDraft(next);
      setCursor(next.end.slice(0, 10));
      setMinutes("minutes" in range ? range.minutes : null);
      setAnchor("");
      setQuery("");
    }

    function choose(date: string) {
      const last = draft.end.slice(0, 10);
      const other = anchor || (!valid ? date : date > last ? draft.start.slice(0, 10) : last);
      const [from, to] = date < other ? [date, other] : [other, date];
      setDraft({ start: `${from} 00:00`, end: `${to} 23:59` });
      setAnchor(anchor ? "" : date);
      setMinutes(null);
      setQuery("");
    }

    function apply() {
      if (!canApply) return;
      const relative = custom || minutes;
      const next = relative ? { minutes: relative } : start && end && { start, end };
      if (!next) return;
      setDisplayZone(zone);
      if (value === undefined) setLocal(next);
      onValueChange?.(next);
      setOpen(false);
    }

    const label =
      "minutes" in applied
        ? duration(applied.minutes)
        : `${stamp(applied.start, displayZone)} – ${stamp(applied.end, displayZone)}`;

    return (
      <Popover.Root
        open={open}
        onOpenChange={(next) => {
          if (next) {
            const clock = new Date();
            setNow(clock);
            setZone(displayZone);
            load(applied, clock, displayZone);
          }
          setOpen(next);
        }}
      >
        <Popover.Trigger
          ref={ref}
          className={cn("cf-action min-h-9 max-w-full gap-1.5 rounded-lg ps-2.5", className)}
          {...props}
        >
          <CalendarIcon />
          <span className="truncate" title={label}>
            {label}
          </span>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Backdrop className="fixed inset-0 z-40 bg-black/30 sm:hidden" />
          <Popover.Positioner
            sideOffset={8}
            collisionPadding={10}
            className="z-50 max-sm:fixed! max-sm:inset-x-0! max-sm:top-auto! max-sm:bottom-2! max-sm:mx-auto max-sm:w-fit max-sm:transform-none!"
          >
            <Popover.Popup
              aria-label="Date range"
              className="cf-panel cf-popup @container w-[min(498px,calc(100vw-20px))] rounded-[14px] bg-(--cf-background) p-1.5 shadow-md"
            >
              <Popover.Arrow className="absolute size-3 rotate-45 border-(--cf-line) bg-(--cf-background) data-[side=bottom]:-top-1.5 data-[side=bottom]:border-t data-[side=bottom]:border-l data-[side=top]:-bottom-1.5 data-[side=top]:border-r data-[side=top]:border-b data-[side=left]:hidden data-[side=right]:hidden max-sm:hidden" />
              {now && (
                <div className="cf-panel cf-popup max-h-[calc(var(--available-height)-16px)] overflow-y-auto rounded-lg max-sm:max-h-[calc(100dvh-32px)]">
                  <input
                    aria-label="Custom range"
                    className="h-[42px] w-full rounded-t-lg focus-visible:-outline-offset-2 focus-visible:outline-2 focus-visible:outline-(--cf-focus) border-b border-(--cf-line) px-3 text-[13px] placeholder:text-(--cf-muted)"
                    placeholder="Custom range: 3h, 3 hours, 30 minutes…"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(event) => {
                      const [first] = choices;
                      if (event.key === "Enter" && query.trim() && first) {
                        event.preventDefault();
                        load({ minutes: first }, now, zone);
                      }
                    }}
                  />
                  <div className="grid @min-[460px]:grid-cols-[284px_1fr]">
                    <div className="mx-auto w-full max-w-[284px] px-4 pt-2 pb-4">
                      <Calendar
                        cursor={cursor}
                        setCursor={setCursor}
                        choose={choose}
                        selected={start ? draft.start.slice(0, 10) : ""}
                        end={end ? draft.end.slice(0, 10) : ""}
                        today={stamp(now, zone).slice(0, 10)}
                      />
                    </div>
                    <fieldset
                      aria-label="Quick ranges"
                      className="flex flex-wrap content-start border-t border-(--cf-line) p-2 @min-[460px]:border-s @min-[460px]:border-t-0"
                    >
                      {choices.map((n) => (
                        <button
                          type="button"
                          key={n}
                          className="cf-focus flex-auto cursor-pointer rounded-md px-2 py-1.5 text-left hover:bg-(--cf-highlight) aria-pressed:bg-(--cf-highlight) @min-[460px]:w-full"
                          aria-pressed={minutes === n}
                          onClick={() => load({ minutes: n }, now, zone)}
                        >
                          {duration(n)}
                        </button>
                      ))}
                      {!choices.length && (
                        <p role="status" className="px-2 text-sm text-(--cf-muted)">
                          Try 3h or 30 minutes.
                        </p>
                      )}
                    </fieldset>
                  </div>
                  <div className="grid gap-3 border-b border-(--cf-line) p-3 @min-[460px]:grid-cols-2">
                    {(["start", "end"] as const).map((side) => (
                      <label
                        key={side}
                        className="flex h-9 min-w-0 items-center rounded-lg border border-(--cf-line) bg-(--cf-field) ps-2 text-xs text-(--cf-muted) focus-within:outline-2 focus-within:outline-(--cf-focus)"
                      >
                        {side === "start" ? "Start" : "End"}
                        <input
                          className="min-w-0 flex-1 px-2 text-sm text-(--cf-fg) outline-none"
                          value={draft[side]}
                          placeholder="YYYY-MM-DD HH:mm"
                          aria-invalid={side === "start" ? !start : !end}
                          onChange={(e) => {
                            const text = e.target.value;
                            setDraft({ ...draft, [side]: text });
                            setAnchor("");
                            setMinutes(null);
                            setQuery("");
                            if (parseStamp(text, zone)) setCursor(text.slice(0, 10));
                          }}
                        />
                      </label>
                    ))}
                    {!valid && (
                      <p role="status" className="col-span-full text-xs text-(--cf-danger)">
                        {start && end
                          ? "End must be after start."
                          : "Enter a valid date and time as YYYY-MM-DD HH:mm."}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-2 px-3 py-4">
                    <div className="min-w-0 max-w-[246px]">
                      <Select
                        aria-label="Time zone"
                        popupClassName="w-[min(18rem,calc(100vw-24px))]"
                        className="min-h-9 border-transparent bg-transparent px-1 text-(--cf-muted) shadow-none hover:bg-(--cf-subtle)"
                        value={zone}
                        disabled={!valid}
                        onValueChange={(next) => {
                          if (!start || !end) return;
                          const nextZone = next === "utc" ? "utc" : "local";
                          setZone(nextZone);
                          load(minutes ? { minutes } : { start, end }, now, nextZone);
                        }}
                      >
                        <option value="local">{localZoneName(now)}</option>
                        <option value="utc">Coordinated Universal Time (UTC)</option>
                      </Select>
                    </div>
                    <button
                      type="button"
                      disabled={!canApply}
                      onClick={apply}
                      className="cf-action cf-primary min-h-9 rounded-lg border-0 bg-(--cf-primary) px-6 text-(--cf-on-primary) enabled:hover:bg-(--cf-primary-hover)"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              )}
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    );
  },
);
