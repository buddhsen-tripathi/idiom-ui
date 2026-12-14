"use client";
import { useState } from "react";
import { Checkbox } from "../../../registry/id/checkbox";
import { type DateRange, DateRangePicker } from "../../../registry/id/date-range-picker";

function comparisonLabel(range: DateRange) {
  if ("start" in range) {
    const previous = new Date(range.start);
    previous.setDate(previous.getDate() - 1);
    return `Previous period ends ${previous.toLocaleDateString()}`;
  }
  if (range.minutes > 1440 && range.minutes % 1440 === 0)
    return `Previous ${range.minutes / 1440} days`;
  const hours = range.minutes % 60 === 0;
  const amount = hours ? range.minutes / 60 : range.minutes;
  const unit = hours ? "hour" : "minute";
  return `Previous ${amount} ${unit}${amount === 1 ? "" : "s"}`;
}

export default function Example() {
  const [value, setValue] = useState<DateRange>({ minutes: 10080 });
  const [compare, setCompare] = useState(true);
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
        {comparisonLabel(value)}
      </span>
    </div>
  );
}
