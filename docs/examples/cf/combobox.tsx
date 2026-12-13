"use client";
import { Combobox } from "../../../registry/cf/combobox";

export default function Example() {
  return (
    <Combobox
      aria-label="Data region"
      placeholder="Choose a region"
      items={["Americas", "Europe", "Asia Pacific"]}
    />
  );
}
