"use client";
import { useState } from "react";
import { Checkbox } from "../../../registry/id/checkbox";
import { type DateRange, DateRangePicker } from "../../../registry/id/date-range-picker";

export default function Example() {
  const [value, setValue] = useState<DateRange>({ minutes: 10080 });
  const [compare, setCompare] = useState(true);
  const previous = "start" in value ? new Date(value.start) : null;
  if (previous && "start" in value) previous.setDate(previous.getDate() - 1);
  return (
    <div className="id-panel">
      <div className="id-row">
        <span className="id-title">Reporting period</span>
        <DateRangePicker value={value} onValueChange={setValue} />
      </div>
      <Checkbox
        label="Compare to previous period"
        checked={compare}
        onChange={(e) => setCompare(e.target.checked)}
      />
      <span className="id-note id-fold" inert={!compare} aria-live="polite">
        {previous
          ? `Previous period ends ${previous.toLocaleDateString()}`
          : "minutes" in value
            ? `Previous ${value.minutes / 60} hours`
            : null}
      </span>
    </div>
  );
}
