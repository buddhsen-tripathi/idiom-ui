"use client";
import { useEffect, useState } from "react";
import { ParallelRun, type RunTask } from "../../../registry/id/parallel-run";

const checks = [
  {
    id: "types",
    label: "Type checking",
    seconds: 2,
    steps: ["Read project config", "Checked 84 files"],
    result: "No errors",
  },
  {
    id: "tests",
    label: "Unit tests",
    seconds: 4,
    steps: ["Started 4 workers", "Ran 12 suites"],
    result: "96 tests passed",
  },
  {
    id: "bundle",
    label: "Bundle size",
    seconds: 5,
    steps: ["Built 3 entry points", "Compared with main"],
    result: "Under budget by 8 kB",
  },
];

export default function Example() {
  const [tick, setTick] = useState(5);
  const [stopped, setStopped] = useState(false);
  const [retry, setRetry] = useState<number | null>(null);
  const running = !stopped && tick < Math.max(5, (retry ?? 0) + 2);
  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(timer);
  }, [running]);
  const tasks = checks.map<RunTask>((check) => {
    const bundle = check.id === "bundle";
    const start = bundle && retry !== null ? retry : 0;
    const seconds = bundle && retry !== null ? 2 : check.seconds;
    const elapsed = Math.min(tick - start, seconds);
    const failed = bundle && retry === null && elapsed === seconds;
    const done = elapsed === seconds;
    return {
      ...check,
      state: failed ? "failed" : done ? "complete" : stopped ? "stopped" : "running",
      detail: failed
        ? "Baseline unavailable"
        : done
          ? check.result
          : stopped
            ? "Canceled"
            : (check.steps[elapsed ? 1 : 0] ?? "Starting"),
      duration: `${elapsed}s`,
      steps: failed
        ? [...check.steps, "Artifact download timed out"]
        : check.steps.slice(0, done ? 2 : elapsed ? 1 : 0),
    };
  });
  return (
    <ParallelRun
      label="Release checks"
      tasks={tasks}
      elapsed={`${tick}s`}
      onStop={() => setStopped(true)}
      onRetry={() => {
        setRetry(tick);
        setStopped(false);
      }}
    >
      <button
        type="button"
        className="id-solid"
        onClick={() => {
          setRetry(null);
          setTick(0);
          setStopped(false);
        }}
      >
        Run again
      </button>
    </ParallelRun>
  );
}
