"use client";
import { Meter } from "../../../registry/cf/meter";

export default function Example() {
  return (
    <div className="grid gap-2 text-sm">
      Storage used · 72%
      <Meter label="Storage used in percent" value={72} />
    </div>
  );
}
