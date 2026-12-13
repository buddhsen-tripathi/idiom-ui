"use client";
import { useState } from "react";
import { type DateRange, DateRangePicker } from "../../../registry/cf/date-range-picker";

export default function Example() {
  const [range, setRange] = useState<DateRange>({ minutes: 1440 });
  return <DateRangePicker value={range} onValueChange={setRange} />;
}
