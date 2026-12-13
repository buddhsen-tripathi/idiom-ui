"use client";
import { useState } from "react";
import { ResourceList } from "../../../registry/cf/resource-list";

export default function Example() {
  const [open, setOpen] = useState<string>();
  return (
    <ResourceList
      items={["example.com", "example.org", "example.net"].map((name) => ({
        id: name,
        name,
        detail: open === name && "DNS active · Full SSL",
        action: (
          <button
            type="button"
            aria-expanded={open === name}
            aria-label={`Details for ${name}`}
            className="cf-action"
            onClick={() => setOpen(open === name ? undefined : name)}
          >
            {open === name ? "Hide" : "Details"}
          </button>
        ),
        icon: (
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            aria-hidden="true"
          >
            <circle cx="8" cy="8" r="6.5" />
            <ellipse cx="8" cy="8" rx="3" ry="6.5" />
            <path d="M1.5 8h13" />
          </svg>
        ),
      }))}
    />
  );
}
