"use client";
import { type CSSProperties, useState } from "react";
import { Tabs } from "../../../registry/id/tabs";

const series = [
  { label: "Day", points: [13, 22, 18, 42, 34, 55, 36, 67, 50, 38, 51, 53] },
  { label: "Week", points: [69, 44, 87, 66, 55, 44, 74] },
  {
    label: "Month",
    points: [
      40, 50, 76, 64, 90, 54, 48, 73, 90, 82, 94, 88, 55, 42, 53, 67, 83, 52, 47, 36, 54, 66, 73,
      62, 41, 61, 58, 79,
    ],
  },
];
function Samples({ label, points }: (typeof series)[number]) {
  const [index, setIndex] = useState(points.length - 1);
  const interval =
    label === "Day"
      ? `${index * 2}:00 – ${(index + 1) * 2}:00`
      : label === "Week"
        ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index]
        : `Day ${index + 1}`;
  const multiplier = label === "Day" ? 1 : 12;
  const readout = `${(points[index] ?? 0) * multiplier}k`;
  return (
    <div>
      <div className="id-row justify-between">
        <strong className="text-2xl tabular-nums">
          {(multiplier * points.reduce((a, b) => a + b, 0)).toLocaleString("en-US")}k
        </strong>
        <span className="id-note tabular-nums">
          {interval} · {readout}
        </span>
      </div>
      <div className="relative mt-3 flex h-24 items-end gap-[1%] rounded-sm has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-(--id-focus)">
        {points
          .map((point, i) => ({ point, i }))
          .map(({ point, i }) => (
            <span
              key={i}
              className={`flex-1 origin-bottom rounded-[3px] bg-(--id-series) motion-safe:starting:scale-y-0 motion-safe:transition-transform motion-safe:delay-(--id-delay) motion-safe:duration-500 ${i === index ? "" : "opacity-35"}`}
              style={
                {
                  height: `${point}%`,
                  "--id-delay": `${(160 * i) / points.length}ms`,
                } as CSSProperties
              }
            />
          ))}
        <input
          className="absolute inset-0 size-full cursor-ew-resize opacity-0"
          type="range"
          aria-label="Inspect requests"
          aria-valuetext={`${interval}, ${readout} requests`}
          min={0}
          max={points.length - 1}
          value={index}
          onChange={(e) => setIndex(e.target.valueAsNumber)}
          onPointerMove={(e) => {
            if (e.pointerType !== "mouse") return;
            const box = e.currentTarget.getBoundingClientRect();
            setIndex(
              Math.max(
                0,
                Math.min(
                  points.length - 1,
                  Math.floor((points.length * (e.clientX - box.left)) / box.width),
                ),
              ),
            );
          }}
        />
      </div>
    </div>
  );
}
export default function Example() {
  return (
    <div className="id-panel">
      <strong className="id-title">Requests</strong>
      <Tabs
        label="Reporting period"
        items={series.map((item) => ({
          id: item.label,
          label: item.label,
          content: <Samples {...item} />,
        }))}
      />
    </div>
  );
}
