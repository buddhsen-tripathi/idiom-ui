"use client";
import { useState } from "react";
import { Dropdown } from "../../../registry/id/dropdown";
export default function Example() {
  const [plan, setPlan] = useState("Monthly");
  return (
    <Dropdown
      selected={plan}
      items={["Monthly", "Quarterly", "Yearly"].map((label) => ({
        label,
        onSelect: () => setPlan(label),
      }))}
    />
  );
}
