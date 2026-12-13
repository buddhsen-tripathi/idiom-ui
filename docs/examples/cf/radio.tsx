"use client";
import { Radio } from "../../../registry/cf/radio";

export default function Example() {
  return (
    <fieldset className="flex gap-4" aria-label="Origin protocol">
      <Radio name="protocol" label="HTTP" value="http" />
      <Radio name="protocol" label="HTTPS" value="https" defaultChecked />
    </fieldset>
  );
}
