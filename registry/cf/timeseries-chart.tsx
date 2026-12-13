import { type ComponentPropsWithoutRef, forwardRef, useId } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type TimeseriesChartProps = ComponentPropsWithoutRef<"figure"> & {
  label: string;
  metric?: string | number;
  points: { time: string; value: number }[];
};

const rows = [0, 25, 50, 75, 100];
const tickFormat = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumSignificantDigits: 3,
});

export const TimeseriesChart = forwardRef<HTMLElement, TimeseriesChartProps>(
  function TimeseriesChart({ className, label, metric, points, ...props }, ref) {
    const fillId = useId();
    const values = points.map((point) => point.value);
    const low = Math.min(...values, 0);
    const max = Math.max(...values, 0);
    const high = max === low ? 1 : max;
    const x = (i: number) => (points.length === 1 ? 50 : (100 * i) / (points.length - 1));
    const y = (value: number) => (100 * (high - value)) / (high - low);
    const line = points.map(({ value }, i) => `${x(i)},${y(value)}`).join(" ");
    const last = points.length - 1;
    const ticks = last % 4 === 0 ? [0.25, 0.5, 0.75] : [0.5];
    return (
      <figure
        ref={ref}
        className={cn("cf-panel flex flex-wrap items-center gap-4 p-5", className)}
        {...props}
      >
        <figcaption className="min-w-28 max-w-full wrap-anywhere text-[13px] font-medium text-(--cf-muted)">
          {label}
          {metric != null && (
            <strong className="block text-xl font-semibold text-(--cf-fg)">{metric}</strong>
          )}
        </figcaption>
        {points.length ? (
          <>
            <div
              aria-hidden="true"
              className="@container grid min-w-0 flex-[1_1_20rem] grid-cols-[auto_minmax(0,1fr)] gap-x-3 pt-2 text-[11px] tabular-nums text-(--cf-muted)"
            >
              <div className="flex h-28 flex-col justify-between text-right leading-none">
                {rows.map((row) => (
                  <span key={row} className="flex h-0 items-center justify-end">
                    {tickFormat.format(high - ((high - low) * row) / 100)}
                  </span>
                ))}
              </div>
              <div className="relative">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 size-full overflow-visible text-(--cf-series)"
                >
                  <defs>
                    <linearGradient id={fillId} x2="0" y2="1">
                      <stop stopColor="currentColor" stopOpacity=".28" />
                      <stop offset="1" stopColor="currentColor" stopOpacity=".02" />
                    </linearGradient>
                  </defs>
                  {rows.map((row) => (
                    <path
                      key={row}
                      d={`M0 ${row}h100`}
                      stroke="var(--cf-line)"
                      strokeDasharray="3 3"
                      vectorEffect="non-scaling-stroke"
                    />
                  ))}
                  {points.length > 1 && (
                    <>
                      <polygon fill={`url(#${fillId})`} points={`0,${y(0)} ${line} 100,${y(0)}`} />
                      <polyline
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                        vectorEffect="non-scaling-stroke"
                        points={line}
                      />
                    </>
                  )}
                </svg>
                <svg
                  aria-hidden="true"
                  className="absolute inset-0 size-full overflow-visible text-(--cf-series)"
                >
                  {points.map(({ time, value }, i) => (
                    <circle
                      key={time}
                      cx={`${x(i)}%`}
                      cy={`${y(value)}%`}
                      r="4"
                      className="fill-transparent only:fill-current hover:fill-current"
                    >
                      <title>{`${time}: ${value}`}</title>
                    </circle>
                  ))}
                </svg>
              </div>
              <div className="relative col-start-2 mt-2 flex justify-between gap-2 @md:[&>span]:max-w-[15%]">
                <span className="max-w-1/4 truncate only:mx-auto only:max-w-full">
                  {points[0]?.time}
                </span>
                {last > 1 &&
                  ticks.map((fraction) => {
                    const index = Math.round(last * fraction);
                    return (
                      <span
                        key={fraction}
                        className={cn(
                          "absolute hidden max-w-[16%] -translate-x-1/2 truncate",
                          fraction === 0.5 ? "@xs:block" : "@md:block",
                        )}
                        style={{ left: `${x(index)}%` }}
                      >
                        {points[index]?.time}
                      </span>
                    );
                  })}
                {last > 0 && <span className="max-w-1/4 truncate">{points[last]?.time}</span>}
              </div>
            </div>
            <ul className="sr-only">
              {points.map((point) => (
                <li key={point.time}>
                  {point.time}: {point.value}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p>No data</p>
        )}
      </figure>
    );
  },
);
