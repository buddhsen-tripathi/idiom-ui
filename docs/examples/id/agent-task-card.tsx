"use client";
import { useEffect, useState } from "react";
import { AgentTaskCard, type AgentTaskStep } from "../../../registry/id/agent-task-card";

const scout = {
  name: "Scout",
  icon: (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="#6884f6">
      <path d="M10 0c1 7 3 9 10 10-7 1-9 3-10 10C9 13 7 11 0 10 7 9 9 7 10 0Z" />
    </svg>
  ),
};
const quill = {
  name: "Quill",
  icon: (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="#ed7143">
      {[0, 45, 90, 135].map((angle) => (
        <rect
          key={angle}
          x="8"
          y="1"
          width="4"
          height="18"
          rx="2"
          transform={`rotate(${angle} 10 10)`}
        />
      ))}
    </svg>
  ),
};
const loom = {
  name: "Loom",
  icon: (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      stroke="#13aa88"
      strokeWidth="2.4"
    >
      <path d="M2 7 10 2l8 5-8 5ZM2 11l8 5 8-5" />
    </svg>
  ),
};

const plan = [
  {
    id: "scan",
    label: "Review merged changes",
    agent: scout,
    details: ["Reading 18 changes", "Grouping fixes by feature"],
  },
  {
    id: "draft",
    label: "Draft release notes",
    agent: quill,
    details: ["Writing the highlights", "Too long. Shortening the draft"],
  },
  {
    id: "art",
    label: "Prepare cover image",
    agent: loom,
    details: ["Drawing the cover", "Exporting two sizes"],
  },
  {
    id: "check",
    label: "Verify links",
    agent: scout,
    details: ["Checking 12 links", "Verifying redirects"],
  },
];
const duration = plan.length * 4;

export default function Example() {
  const [seconds, setSeconds] = useState(0);
  const [phase, setPhase] = useState<"ready" | "playing" | "paused">("ready");
  const finished = seconds >= duration;
  const running = phase === "playing" && !finished;
  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setSeconds((t) => Math.min(duration, t + 1)), 1000);
    return () => clearInterval(timer);
  }, [running]);

  const steps = plan.map<AgentTaskStep>((step, index) => {
    const age = seconds - index * 4;
    const pending = age < 0 || phase === "ready";
    const complete = age >= 4;
    return {
      ...step,
      state: pending ? "pending" : complete ? "complete" : running ? "running" : "paused",
      detail: pending || complete ? undefined : running ? step.details[age < 2 ? 0 : 1] : "Paused",
      retries: step.id === "draft" && age >= 2 ? 1 : 0,
    };
  });
  function restart() {
    setSeconds(0);
    setPhase("playing");
  }
  return (
    <AgentTaskCard
      label="Release brief"
      elapsed={`${seconds} s`}
      priority="High"
      progress={(seconds / duration) * 100}
      steps={steps}
      onExpandedChange={(open) => {
        if (open && phase === "ready") setPhase("playing");
      }}
      actions={
        finished
          ? [{ label: "Run again", onSelect: restart }]
          : phase === "ready"
            ? [{ label: "Start task", onSelect: restart }]
            : [
                {
                  label: running ? "Pause task" : "Resume task",
                  onSelect: () => setPhase(running ? "paused" : "playing"),
                },
                { label: "Restart task", onSelect: restart },
              ]
      }
    />
  );
}
