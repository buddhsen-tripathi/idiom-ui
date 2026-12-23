"use client";
import {
  type ComponentPropsWithoutRef,
  forwardRef,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { cn } from "../lib/utils";
import { PulseIcon } from "./icons/pulse";
import "./theme.css";

export type ChartPoint = { label: string; value: number; event?: string };
export type ParticleChartProps = ComponentPropsWithoutRef<"div"> & {
  label: string;
  detail?: string;
  points: ChartPoint[];
  focusFrom: number;
  focusLabel?: string;
  unit?: string;
  onRangeChange?: (focused: boolean) => void;
  onSelectPoint?: (point: ChartPoint) => void;
  disabled?: boolean;
};

const format = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
function series(points: ChartPoint[], start: number) {
  const visible = points.slice(start);
  if (!visible.length) return { start, line: [], low: 0, high: 0, average: 0 };
  const values = visible.map((point) => point.value);
  const low = values.reduce((a, b) => Math.min(a, b));
  const high = values.reduce((a, b) => Math.max(a, b));
  const line = visible.map((point, i) => ({
    ...point,
    x: visible.length > 1 ? (i * 100) / (visible.length - 1) : 50,
    y: high === low ? 50 : 90 - (80 * (point.value - low)) / (high - low),
  }));
  return { start, line, low, high, average: values.reduce((a, b) => a + b, 0) / values.length };
}
type Series = ReturnType<typeof series>;

// Sample the two polylines at equal horizontal intervals, independent of point count.
function sample({ line }: Series, t: number) {
  const index = t * (line.length - 1);
  const left = Math.floor(index);
  const a = line[left]?.y ?? 50;
  const b = line[left + 1]?.y ?? a;
  return a + (b - a) * (index - left);
}

function dissolve(
  canvas: HTMLCanvasElement,
  trace: HTMLDivElement,
  from: Series,
  to: Series,
  focus: number,
) {
  if (!window.matchMedia) return;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (motion.matches || !from.line.length || !to.line.length) return;
  const { width, height } = canvas.getBoundingClientRect();
  if (!width || !height) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const scale = Math.min(2, window.devicePixelRatio);
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  ctx.scale(scale, scale);
  const ink = getComputedStyle(canvas).color;
  const muted = getComputedStyle(trace).color;
  const size = Math.max(2, Math.min(1600, Math.ceil(width * 3.5)));
  const dust = Array.from({ length: size }, (_, i) => {
    const t = i / (size - 1);
    return {
      t,
      a: (sample(from, t) * height) / 100,
      b: (sample(to, t) * height) / 100,
      dx: (Math.random() - 0.5) * 28,
      dy: (Math.random() - 0.5) * 42,
      radius: 0.45 + Math.random() * 0.65,
      delay: Math.random() * 0.14 + t * 0.09,
    };
  });
  const started = performance.now();
  let frame = 0;
  function finish() {
    cancelAnimationFrame(frame);
    trace.style.opacity = "";
    canvas.style.opacity = "";
  }
  const paint = (now: number) => {
    const progress = (now - started) / 850;
    if (progress >= 1 || motion.matches) return finish();
    const fade = Math.min(1, (1 - progress) * 5);
    trace.style.opacity = String(1 - fade);
    canvas.style.opacity = String(fade);
    ctx.clearRect(0, 0, width, height);
    for (const p of dust) {
      const t = Math.max(0, Math.min(1, (progress - p.delay) / 0.7));
      const eased = t * t * (3 - 2 * t);
      const scatter = Math.sin(Math.PI * t);
      const x = p.t * width + p.dx * scatter;
      const y = p.a + (p.b - p.a) * eased + p.dy * scatter;
      const range = t < 0.5 ? from : to;
      const active = range.start + p.t * (range.line.length - 1) >= focus;
      ctx.fillStyle = active ? ink : muted;
      ctx.globalAlpha = (active ? 1 : 0.55) * (1 - 0.35 * scatter);
      ctx.beginPath();
      ctx.arc(x, y, p.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    frame = requestAnimationFrame(paint);
  };
  paint(started);
  return finish;
}

export const ParticleChart = forwardRef<HTMLDivElement, ParticleChartProps>(function ParticleChart(
  {
    label,
    detail,
    points,
    focusFrom,
    focusLabel = "Since event",
    unit = "",
    disabled,
    onRangeChange,
    onSelectPoint,
    className,
    ...props
  },
  ref,
) {
  const [zoom, setZoom] = useState(false);
  const [selected, setSelected] = useState<string>();
  const [hover, setHover] = useState<string>();
  const canFocus = Number.isInteger(focusFrom) && focusFrom > 0 && focusFrom < points.length - 1;
  const start = canFocus && zoom ? focusFrom : 0;
  const focus = canFocus ? focusFrom : 0;
  const chart = useMemo(() => series(points, start), [points, start]);
  const previous = useRef(chart);
  const trace = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const gradient = useId();

  useLayoutEffect(() => {
    const from = previous.current;
    previous.current = chart;
    if (from.start !== chart.start && canvas.current && trace.current) {
      return dissolve(canvas.current, trace.current, from, chart, focus);
    }
  }, [chart, focus]);

  const { line, low, high, average } = chart;
  const first = line[0];
  const last = line.at(-1);
  const pivot = line[focus - start];
  const value = (n: number) => format.format(n) + (unit ? ` ${unit}` : "");
  if (!first || !last || !pivot)
    return (
      <div ref={ref} className={cn("id-panel", className)} {...props}>
        <strong className="id-title">{label}</strong>
        <span className="id-note">No data yet</span>
      </div>
    );
  const change = first.value ? ((last.value - first.value) / Math.abs(first.value)) * 100 : null;
  const pinned = line.find((point) => point.label === selected) ?? last;
  const current = line.find((point) => !disabled && point.label === hover) ?? pinned;
  const coords = line.map((point) => `${point.x},${point.y}`);
  const active = coords.slice(focus - start).join(" ");
  const index = line.indexOf(pinned);
  function select(i: number) {
    const point = points[start + i];
    if (!point || disabled) return;
    setHover(undefined);
    setSelected(point.label);
    onSelectPoint?.(point);
  }
  return (
    <div ref={ref} className={cn("id-panel max-w-xl tabular-nums", className)} {...props}>
      <div className="id-row">
        <span className="grid size-9 place-items-center rounded-(--id-radius) bg-(--id-info-bg) text-(--id-info-fg)">
          <PulseIcon size={16} />
        </span>
        <div className="min-w-0 flex-1">
          <strong className="id-title">{label}</strong>
          {detail && <div className="id-note">{detail}</div>}
        </div>
        <div className="text-right">
          <strong className="text-base font-semibold">{value(last.value)}</strong>
          {change !== null && (
            <div className="id-note">
              {change > 0 ? "+" : ""}
              {format.format(change)}%
            </div>
          )}
        </div>
      </div>
      <div className="id-row justify-between">
        <span className="id-note">
          {first.label}
          {line.length > 1 && ` – ${last.label}`}
        </span>
        {canFocus && (
          <div className="flex max-w-full rounded-[calc(var(--id-radius)+3px)] bg-(--id-subtle) p-[3px]">
            {[false, true].map((focused) => (
              <button
                key={String(focused)}
                type="button"
                aria-pressed={zoom === focused}
                disabled={disabled}
                onClick={() => {
                  if (zoom === focused) return;
                  setHover(undefined);
                  setZoom(focused);
                  onRangeChange?.(focused);
                }}
                className="min-h-7 rounded-(--id-radius) px-2 text-xs font-medium text-(--id-muted) motion-safe:transition-colors aria-pressed:bg-(--id-surface) aria-pressed:text-(--id-card-fg) aria-pressed:shadow-(--id-shadow)"
              >
                {focused ? focusLabel : "All data"}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="mr-2 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-[11px] text-(--id-muted)">
        <div aria-hidden="true" className="flex flex-col items-end justify-between py-[6px]">
          {high === low ? (
            <span className="my-auto">{format.format(high)}</span>
          ) : (
            <>
              <span>{format.format(high)}</span>
              <span>{format.format((high + low) / 2)}</span>
              <span>{format.format(low)}</span>
            </>
          )}
        </div>
        <div className="relative h-36 rounded-sm text-(--id-series) has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-4 has-[input:focus-visible]:outline-(--id-focus)">
          {[10, 50, 90].map((y) => (
            <div
              key={y}
              style={{ top: `${y}%` }}
              className="absolute w-full border-t border-dashed border-(--id-line)"
            />
          ))}
          <canvas ref={canvas} className="pointer-events-none absolute size-full opacity-0" />
          <div
            ref={trace}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 text-(--id-muted)"
          >
            <svg
              className="size-full overflow-visible text-(--id-series)"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              fill="none"
            >
              <title>{label}</title>
              <defs>
                <linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1">
                  <stop stopColor="currentColor" stopOpacity=".22" />
                  <stop offset="1" stopColor="currentColor" stopOpacity=".015" />
                </linearGradient>
              </defs>
              <path d={`M${active} L100,${pivot.y} Z`} fill={`url(#${gradient})`} />
              <path
                d={`M${pivot.x},${pivot.y} H100`}
                stroke="currentColor"
                strokeOpacity=".45"
                strokeDasharray="3 3"
                vectorEffect="non-scaling-stroke"
              />
              {pivot !== first && (
                <polyline
                  points={coords.slice(0, focus + 1).join(" ")}
                  stroke="var(--id-muted)"
                  strokeOpacity=".55"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
              )}
              <polyline
                points={active}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <span
              className="absolute inset-y-0 w-px bg-(--id-control)"
              style={{ left: `${current.x}%` }}
            />
            <span
              className="absolute size-2.5 -translate-1/2 rounded-full border-2 border-(--id-surface) bg-(--id-series) ring-1 ring-(--id-series)"
              style={{ left: `${current.x}%`, top: `${current.y}%` }}
            />
          </div>
          <input
            type="range"
            className="absolute inset-0 size-full cursor-crosshair appearance-none opacity-0 [&::-webkit-slider-thumb]:w-0 [&::-webkit-slider-thumb]:appearance-none [&::-moz-range-thumb]:w-0"
            min={0}
            max={line.length - 1}
            value={index}
            disabled={disabled || line.length < 2}
            aria-label={label}
            aria-valuetext={[pinned.label, value(pinned.value), pinned.event]
              .filter(Boolean)
              .join(", ")}
            onChange={(e) => select(e.target.valueAsNumber)}
            onPointerMove={(e) => {
              if (disabled || e.pointerType !== "mouse" || e.buttons) return;
              const rect = e.currentTarget.getBoundingClientRect();
              setHover(
                line[Math.round(((e.clientX - rect.left) / rect.width) * (line.length - 1))]?.label,
              );
            }}
            onPointerLeave={() => setHover(undefined)}
          />
          {line.map(
            (point, i) =>
              point.event && (
                <button
                  type="button"
                  key={point.label}
                  aria-label={`${point.label}, ${point.event}`}
                  aria-pressed={point === pinned}
                  disabled={disabled}
                  onClick={() => select(i)}
                  onPointerEnter={() => !disabled && setHover(point.label)}
                  onPointerLeave={() => setHover(undefined)}
                  style={{ left: `${point.x}%`, top: `${point.y}%` }}
                  className="group/marker absolute grid size-6 -translate-1/2 place-items-center rounded-full motion-safe:transition-[left,top] motion-safe:duration-700 motion-safe:ease-in-out"
                >
                  <span className="grid size-4 place-items-center rounded-full border border-(--id-line) bg-(--id-surface) shadow-sm motion-safe:transition-colors group-hover/marker:border-current group-aria-pressed/marker:border-current group-aria-pressed/marker:ring-2 group-aria-pressed/marker:ring-current/20">
                    <span className="size-1.5 rounded-full bg-current" />
                  </span>
                </button>
              ),
          )}
        </div>
        <div className="col-start-2 flex justify-between">
          <span>{first.label}</span>
          {line.length > 2 && <span>{line[Math.floor(line.length / 2)]?.label}</span>}
          {line.length > 1 && <span>{last.label}</span>}
        </div>
      </div>
      <div className="id-rail flex items-center justify-between gap-2 text-xs">
        <span>
          {current.label}
          {current.event && ` · ${current.event}`}
        </span>
        <strong className="shrink-0">{value(current.value)}</strong>
      </div>
      <dl className="grid grid-cols-3 gap-2">
        {(
          [
            ["Low", low],
            ["Average", average],
            ["High", high],
          ] as const
        ).map(([name, n]) => (
          <div key={name}>
            <dt className="id-note">{name}</dt>
            <dd className="font-semibold">{value(n)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
});
