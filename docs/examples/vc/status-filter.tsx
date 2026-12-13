"use client";
import { useState } from "react";
import {
  type DeploymentStatus,
  deploymentStatuses,
  StatusFilter,
} from "../../../registry/vc/status-filter";

const deployments: [string, DeploymentStatus][] = [
  ["api / main", "Ready"],
  ["docs / preview", "Building"],
  ["app / checkout", "Error"],
  ["web / search", "Queued"],
  ["api / staging", "Canceled"],
];
export default function Example() {
  const [value, setValue] = useState<DeploymentStatus[]>(deploymentStatuses.slice(0, 4));
  const rows = deployments.filter(([, status]) => value.includes(status));
  return (
    <div className="w-full max-w-sm text-sm text-(--vc-fg)">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <strong className="font-medium" role="status">
          {rows.length} {rows.length === 1 ? "deployment" : "deployments"}
        </strong>
        <StatusFilter value={value} onValueChange={setValue} />
      </div>
      <ul className="divide-y divide-(--vc-line) rounded-(--vc-radius) border border-(--vc-line) bg-(--vc-surface)">
        {rows.map(([name, status]) => (
          <li key={name} className="flex flex-wrap justify-between gap-1 p-3 text-xs">
            <span className="font-mono">{name}</span>
            <span>{status}</span>
          </li>
        ))}
        {!rows.length && <li className="p-3">Choose a status to show deployments.</li>}
      </ul>
    </div>
  );
}
