"use client";
import { Select } from "../../../registry/cf/select";

export default function Example() {
  return (
    <div className="grid gap-2">
      <label className="text-sm font-medium" htmlFor="cache-duration">
        Cache duration
      </label>
      <Select id="cache-duration" name="duration">
        <option>1 hour</option>
        <option>4 hours</option>
        <option>1 day</option>
      </Select>
    </div>
  );
}
