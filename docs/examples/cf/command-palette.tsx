"use client";
import { useState } from "react";
import { CommandPalette } from "../../../registry/cf/command-palette";

export default function Example() {
  const [environment, setEnvironment] = useState("Production");
  return (
    <div className="grid justify-items-center gap-3">
      <CommandPalette
        commands={["Production", "Staging", "Development"].map((name) => ({
          label: `Switch to ${name}`,
          run: () => setEnvironment(name),
        }))}
      >
        Find a command
      </CommandPalette>
      <span aria-live="polite" className="text-sm text-(--cf-muted)">
        Environment · {environment}
      </span>
    </div>
  );
}
