"use client";
import { SankeyChart } from "../../../registry/cf/sankey-chart";

export default function Example() {
  return (
    <SankeyChart
      label="Request paths"
      links={[
        { from: "Web", to: "Cached", value: 65 },
        { from: "Web", to: "Origin", value: 15 },
        { from: "API", to: "Origin", value: 20 },
      ]}
    />
  );
}
