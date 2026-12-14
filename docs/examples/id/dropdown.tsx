"use client";
import { useState } from "react";
import { Dropdown } from "../../../registry/id/dropdown";

const formats = [
  { label: "CSV", text: "city,latency\nTokyo,94\nMumbai,47" },
  { label: "JSON", text: '{\n  "Tokyo": 94,\n  "Mumbai": 47\n}' },
  {
    label: "Markdown",
    text: "| City | Latency |\n| --- | ---: |\n| Tokyo | 94 |\n| Mumbai | 47 |",
  },
];
export default function Example() {
  const [format, setFormat] = useState(formats[0]);
  if (!format) return null;
  return (
    <div className="id-panel">
      <div className="id-row">
        <strong className="id-title">Export as</strong>
        <Dropdown
          selected={format.label}
          items={formats.map((item) => ({ label: item.label, onSelect: () => setFormat(item) }))}
        />
      </div>
      <div className="id-rail">
        <pre
          key={format.label}
          aria-live="polite"
          className="id-saved-text id-code min-h-20 whitespace-pre-wrap text-xs"
        >
          {format.text}
        </pre>
      </div>
    </div>
  );
}
