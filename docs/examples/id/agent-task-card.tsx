"use client";
import { useEffect, useState } from "react";
import { AgentTaskCard, type AgentTaskStep } from "../../../registry/id/agent-task-card";
import { AsteriskIcon } from "../../../registry/id/icons/asterisk";
import { ShineIcon } from "../../../registry/id/icons/shine";
import { StackIcon } from "../../../registry/id/icons/stack";

const scout = {
  name: "Scout",
  icon: <ShineIcon size={18} color="#6884f6" strokeWidth={2.5} />,
};
const quill = {
  name: "Quill",
  icon: <AsteriskIcon size={18} color="#ed7143" strokeWidth={2.5} />,
};
const loom = {
  name: "Loom",
  icon: <StackIcon size={18} color="#13aa88" strokeWidth={2.5} />,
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
