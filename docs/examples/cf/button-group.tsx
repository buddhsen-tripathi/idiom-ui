"use client";
import { useState } from "react";
import { ButtonGroup } from "../../../registry/cf/button-group";

export default function Example() {
  const [period, setPeriod] = useState("Week");
  return (
    <ButtonGroup label="Reporting period">
      {["Day", "Week", "Month"].map((option) => (
        <button
          type="button"
          key={option}
          className="cf-action aria-pressed:bg-(--cf-info-bg) aria-pressed:text-(--cf-link)"
          aria-pressed={option === period}
          onClick={() => setPeriod(option)}
        >
          {option}
        </button>
      ))}
    </ButtonGroup>
  );
}
