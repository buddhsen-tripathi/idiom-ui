"use client";
import { useState } from "react";
import { Dropdown } from "../../../registry/cf/dropdown";

export default function Example() {
  const [environment, setEnvironment] = useState("Staging");
  return (
    <Dropdown
      items={["Development", "Staging", "Production"].map((label) => ({
        label,
        onSelect: () => setEnvironment(label),
      }))}
    >
      {environment}
    </Dropdown>
  );
}
