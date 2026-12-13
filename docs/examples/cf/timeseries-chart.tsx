"use client";
import { TimeseriesChart } from "../../../registry/cf/timeseries-chart";

export default function Example() {
  const visits = [
    8, 5, 7, 28, 36, 12, 9, 6, 17, 5, 6, 9, 16, 13, 18, 25, 31, 40, 29, 21, 16, 22, 12, 9, 6,
  ];
  return (
    <TimeseriesChart
      label="Page views"
      metric={visits.reduce((total, views) => total + views, 0)}
      points={visits.map((value, i) => ({
        time: `${8 + Math.floor(i / 2)}:${i % 2 ? "30" : "00"}`,
        value,
      }))}
    />
  );
}
