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
const inks = ["#ffb366", "#86baed", "#bda1f5", "#94d4ba"];
function Cover({ index }: { index: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 128 72"
      className="w-full rounded-[5px]"
      fill="none"
      style={{ background: inks[index] }}
    >
      <g stroke="#17171b" strokeWidth="1.4">
        {Array.from({ length: 17 }, (_, i) => i).map((i) => {
          if (index === 0)
            return (
              <ellipse
                key={i}
                cx={31 + 4 * i}
                cy={45 - i}
                rx="18"
                ry="30"
                transform={`rotate(${i * 4} 64 36)`}
              />
            );
          if (index === 1)
            return <path key={i} d={`M${i * 8} 75 Q64 ${-55 + i * 7} 128 ${i * 5}`} />;
          if (index === 2)
            return (
              <rect
                key={i}
                width="56"
                height="56"
                x="36"
                y="8"
                rx="12"
                transform={`rotate(${i * 5} 64 36)`}
              />
            );
          return <path key={i} d={`M-2 ${i * 4} Q40 ${92 - i * 4} 64 36 T130 ${90 - i * 5}`} />;
        })}
      </g>
    </svg>
  );
}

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
          <div className="grid grid-cols-2 gap-1">
            {results.map((item) => (
              <button
                type="button"
                key={item.name}
                aria-pressed={item === file}
                className="group grid content-start gap-1.5 rounded-(--id-radius) border border-transparent p-1.5 text-left text-xs font-medium hover:bg-(--id-subtle) aria-pressed:border-(--id-control) aria-pressed:bg-(--id-subtle)"
                onClick={() => {
                  setFile(item);
                  if (!docked) close();
                }}
              >
                <span className="block origin-bottom-left motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:-rotate-3 motion-safe:group-focus-visible:-rotate-3">
                  <Cover index={files.indexOf(item)} />
                </span>
                <span>{item.name}</span>
              </button>
            ))}
          </div>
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
          <div
            key={file.name}
            className="id-document grid max-w-72 gap-3 rounded-(--id-radius) border border-(--id-line) bg-(--id-surface) p-4 shadow-(--id-shadow)"
          >
            <div className="id-row justify-between">
              <span className="id-note">{file.group} / Draft</span>
              <span className="id-note">{file.time} ago</span>
            </div>
            <Cover index={files.indexOf(file)} />
            <strong className="text-xl font-semibold tracking-tight">{file.name}</strong>
            <p className="text-[13px]">{file.text}</p>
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
