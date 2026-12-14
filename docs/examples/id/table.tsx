"use client";
import { useState } from "react";
import { Table } from "../../../registry/id/table";

const initial = [
  { city: "Tokyo", ms: 94 },
  { city: "Mumbai", ms: 47 },
  { city: "Frankfurt", ms: 26 },
  { city: "Singapore", ms: 68 },
];
export default function Example() {
  const [round, setRound] = useState(0);
  const regions = initial.map((row, i) => ({
    ...row,
    ms: round === 0 ? row.ms : Math.round(48 + 34 * Math.sin(i * 4 + round * 2.2)),
  }));
  const [fast, setFast] = useState(true);
  return (
    <div className="id-panel">
      <div className="id-row">
        <strong className="id-title">Regional latency</strong>
        <button type="button" className="id-action" onClick={() => setRound((n) => n + 1)}>
          Resample
        </button>
      </div>
      <Table aria-label="Regional latency" className="[&_:is(th,td)]:px-1">
        <thead>
          <tr>
            <th scope="col">Region</th>
            <th scope="col" aria-sort={fast ? "ascending" : "descending"} className="text-right">
              <button
                type="button"
                onClick={() => setFast(!fast)}
                className="inline-flex items-center gap-1 text-(--id-link)"
              >
                Latency{" "}
                <span
                  className={`motion-safe:transition-transform motion-safe:duration-300 ${fast ? "" : "rotate-180"}`}
                  aria-hidden="true"
                >
                  ↑
                </span>
              </button>
            </th>
          </tr>
        </thead>
        <tbody>
          {[...regions]
            .sort((a, b) => (fast ? a.ms - b.ms : b.ms - a.ms))
            .map((row) => (
              <tr key={row.city}>
                <td>{row.city}</td>
                <td className="w-1/2">
                  <div className="flex items-center gap-2">
                    <span className="flex-1 rounded-full bg-(--id-subtle)">
                      <span
                        className="block h-1.5 rounded-full bg-(--id-series) motion-safe:transition-[width] motion-safe:duration-500"
                        style={{ width: `${row.ms}%` }}
                      />
                    </span>
                    <span key={row.ms} className="id-saved-text tabular-nums">
                      {row.ms} ms
                    </span>
                  </div>
                </td>
              </tr>
            ))}
        </tbody>
      </Table>
    </div>
  );
}
