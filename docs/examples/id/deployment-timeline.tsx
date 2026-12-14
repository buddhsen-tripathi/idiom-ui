"use client";
import { useEffect, useState } from "react";
import { DeploymentTimeline, type Stage } from "../../../registry/id/deployment-timeline";

const stages: Stage[] = [
  {
    name: "Install dependencies",
    status: "Complete",
    log: "128 packages installed",
    seconds: 4,
    duration: "4s",
  },
  {
    name: "Build application",
    status: "Complete",
    log: "Compiled 21 routes",
    seconds: 12,
    duration: "12s",
  },
  {
    name: "Deploy to edge",
    status: "Complete",
    log: "Published to 3 regions",
    seconds: 2,
    duration: "2s",
  },
];
export default function Example() {
  const [step, setStep] = useState(stages.length);
  const [tick, setTick] = useState(0);
  const [fail, setFail] = useState(false);
  useEffect(() => {
    if (step === stages.length || (step === 1 && fail)) return;
    const timer = setInterval(() => setTick((t) => t + 1), 100);
    const finish = setTimeout(() => {
      setTick(0);
      setStep(step + 1);
    }, 1200);
    return () => {
      clearInterval(timer);
      clearTimeout(finish);
    };
  }, [step, fail]);
  return (
    <DeploymentTimeline
      branch="main"
      stages={stages.map((stage, i) => {
        if (i < step) return stage;
        if (i === 1 && fail && step === 1)
          return {
            ...stage,
            status: "Failed",
            seconds: 8,
            duration: undefined,
            log: "Build timed out. Retry to resume.",
          };
        return {
          ...stage,
          seconds:
            i === step
              ? Math.min(1, (tick + 1) / 12) * (fail && i === 1 ? 8 : (stage.seconds ?? 0))
              : 0,
          status: i === step ? "Running" : "Queued",
          duration: undefined,
          log: i === step ? "Working…" : "",
        };
      })}
      onRetry={() => setFail(false)}
    >
      <button
        type="button"
        className="id-action"
        disabled={step !== stages.length}
        onClick={() => {
          setFail(true);
          setStep(0);
        }}
      >
        Redeploy
      </button>
    </DeploymentTimeline>
  );
}
