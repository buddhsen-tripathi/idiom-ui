"use client";
import { useState } from "react";
import { Slider } from "../../../registry/cf/slider";

export default function Example() {
  const [value, setValue] = useState(65);
  return (
    <label htmlFor="threshold" className="grid gap-2 text-sm">
      Threshold {value}%
      <Slider
        id="threshold"
        value={value}
        onChange={(event) => setValue(event.currentTarget.valueAsNumber)}
      />
    </label>
  );
}
