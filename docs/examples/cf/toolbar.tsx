"use client";
import { useState } from "react";
import { Toolbar } from "../../../registry/cf/toolbar";

export default function Example() {
  const [range, setRange] = useState("24h");
  return (
    <div className="grid justify-items-center gap-2">
      <Toolbar
        label="Chart range"
        items={["24h", "7d", "30d"].map((label) => ({
          label,
          pressed: range === label,
          onClick: () => setRange(label),
        }))}
      />
      <span aria-live="polite" className="text-sm">
        Last {range}
      </span>
    </div>
  );
}
