"use client";
import { DatePicker } from "../../../registry/cf/date-picker";

export default function Example() {
  return (
    <div className="grid gap-2">
      <label className="text-sm font-medium" id="start-date-label" htmlFor="start-date">
        Start date
      </label>
      <DatePicker
        aria-labelledby="start-date-label start-date"
        id="start-date"
        name="start"
        defaultValue="2026-06-01"
        min="2026-01-01"
      />
    </div>
  );
}
