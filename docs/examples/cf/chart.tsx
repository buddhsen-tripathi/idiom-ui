"use client";
import { Chart } from "../../../registry/cf/chart";

export default function Example() {
  return (
    <Chart caption="Response time">
      {[
        ["US", "60%"],
        ["EU", "84%"],
      ].map(([name, width]) => (
        <div key={name} className="mt-2 flex items-center gap-2 text-xs">
          {name}
          <span className="h-2 rounded bg-(--cf-primary)" style={{ width }} />
          {width}
        </div>
      ))}
    </Chart>
  );
}
