"use client";
import { Radio } from "../../../registry/id/radio";

export default function Example() {
  return (
    <fieldset className="flex gap-4" aria-label="Repository visibility">
      <Radio name="visibility" label="Private" value="private" />
      <Radio name="visibility" label="Public" value="public" defaultChecked />
    </fieldset>
  );
}
