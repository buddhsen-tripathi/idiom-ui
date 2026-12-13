"use client";
import { useState } from "react";
import { Dropdown } from "../../../registry/vc/dropdown";
export default function Example() {
  const [environment, setEnvironment] = useState("Production");
  return (
    <Dropdown
      selected={environment}
      items={["Production", "Preview", "Development"].map((label) => ({
        label,
        onSelect: () => setEnvironment(label),
      }))}
    />
  );
}
