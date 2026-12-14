"use client";
import { useState } from "react";
import { Input } from "../../../registry/id/input";
import { ProjectPanel } from "../../../registry/id/project-panel";

const files = [
  {
    group: "Documents",
    name: "Launch brief",
    time: "2m",
    text: "Open the private beta to 120 teams on Tuesday. Each team can invite five collaborators.",
    note: "Review the invitations with support on Monday.",
  },
  {
    group: "Documents",
    name: "Pricing proposal",
    time: "16m",
    text: "Keep the starter workspace free. Offer annual billing to teams that need longer history.",
    note: "Compare the first month of upgrades with the beta cohort.",
  },
  {
    group: "Research",
    name: "Customer interviews",
    time: "1h",
    text: "Seven of ten teams shared a workspace during onboarding. The others wanted a sample project first.",
    note: "Test a guided sample project with the next group.",
  },
  {
    group: "Research",
    name: "Beta feedback",
    time: "3h",
    text: "Teams asked for an easier way to find files across projects. Recent items were the most common starting point.",
    note: "Try grouping files by recent activity.",
  },
];
export default function Example() {
  const [query, setQuery] = useState("");
  const [file, setFile] = useState(files[0]);
  const results = files.filter((item) =>
    item.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <ProjectPanel
      label="Atlas beta"
      panel={({ docked, close }) => (
        <div className="grid gap-2">
          <Input
            size="sm"
            type="search"
            aria-label="Find a project file"
            placeholder="Find a file…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {Array.from(new Set(results.map((item) => item.group))).map((group) => (
            <div key={group}>
              <div className="id-note mb-1 px-2">{group}</div>
              {results
                .filter((item) => item.group === group)
                .map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => {
                      setFile(item);
                      if (!docked) close();
                    }}
                    aria-pressed={item === file}
                    className="id-action w-full justify-start gap-2 border-0 px-2 text-left text-xs"
                  >
                    <svg
                      aria-hidden="true"
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.25"
                    >
                      <path d="M3 1.5h6L13 5v9.5H3zM9 2v3h3M5 8h6m-6 3h4" />
                    </svg>
                    <span className="flex-1">{item.name}</span>
                    <span className="text-[11px] tabular-nums">{item.time}</span>
                  </button>
                ))}
            </div>
          ))}
          {!results.length && (
            <span role="status" className="id-note px-2 py-3">
              No files found
            </span>
          )}
        </div>
      )}
    >
      <div aria-live="polite">
        {file && (
          <div key={file.name} className="id-change grid max-w-72 gap-4">
            <span className="id-note">{file.group} / Draft</span>
            <strong className="text-xl font-semibold tracking-tight">{file.name}</strong>
            <p>{file.text}</p>
            <div className="id-rail text-[13px]">
              <strong>Next step</strong>
              <p>{file.note}</p>
            </div>
          </div>
        )}
      </div>
    </ProjectPanel>
  );
}
