"use client";
import { type CSSProperties, useState } from "react";
import { ReportStack } from "../../../registry/id/report-stack";

const reports = [
  {
    label: "Visitors",
    icon: "M4 19v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v2M13 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0M16 4q5 3 0 6m1 3q4 1 4 6",
    values: [1230, 1792, 1480, 1850, 2360, 1107, 1375],
  },
  {
    label: "Trials",
    icon: "M4 4h16v4l-6 6v5l-4 2v-7L4 8Z",
    values: [72, 97, 65, 103, 123, 85, 50],
  },
  { label: "Upgrades", icon: "M3 17l6-6 4 4 8-9M14 6h7v7", values: [18, 14, 15, 24, 36, 18, 21] },
];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const format = (n: number) => n.toLocaleString("en-US");

function Week({ values, label }: { values: number[]; label: string }) {
  const [day, setDay] = useState(4);
  return (
    <div>
      <div className="id-row mb-2 justify-between">
        <span className="id-note">Last week</span>
        <span role="status" className="text-xs font-semibold tabular-nums">
          {days[day]} · {format(values[day] ?? 0)}
        </span>
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {values.map((value, i) => (
          <button
            type="button"
            key={days[i]}
            aria-label={`${days[i]} ${format(value)} ${label}`}
            aria-pressed={day === i}
            onClick={() => setDay(i)}
            className="group grid h-28 grid-rows-[1fr_auto] gap-1 rounded-sm text-[11px] text-(--id-muted)"
          >
            <span className="flex items-end overflow-hidden rounded-sm bg-(--id-subtle)">
              <span
                style={
                  {
                    "--id-delay": `${i * 28}ms`,
                    height: `${(value / Math.max(...values)) * 100}%`,
                  } as CSSProperties
                }
                className="id-report-bar w-full rounded-sm bg-(--id-series) opacity-40 group-hover:opacity-75 group-aria-pressed:opacity-100 "
              />
            </span>
            {days[i]}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Example() {
  return (
    <ReportStack
      reports={reports.map(({ label, values, icon }) => ({
        id: label,
        label,
        icon: (
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d={icon} />
          </svg>
        ),
        summary: format(values.reduce((a, b) => a + b, 0)),
        content: <Week values={values} label={label} />,
      }))}
    />
  );
}
