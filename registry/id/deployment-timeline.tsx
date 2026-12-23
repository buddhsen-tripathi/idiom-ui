"use client";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import { BranchIcon } from "./icons/branch";
import { CheckIcon } from "./icons/check";
import { CloseIcon } from "./icons/close";
import { NextIcon } from "./icons/next";
import "./theme.css";
export type Stage = {
  name: string;
  status: "Queued" | "Running" | "Complete" | "Failed";
  log: string;
  duration?: string;
  seconds?: number;
};
export type DeploymentTimelineProps = ComponentPropsWithoutRef<"div"> & {
  branch: string;
  stages: Stage[];
  onRetry?: (stage: Stage) => void;
  disabled?: boolean;
};
function getTiming(stages: Stage[]) {
  let elapsed = 0;
  const starts = [];
  for (const stage of stages) {
    if (stage.seconds === undefined || !Number.isFinite(stage.seconds) || stage.seconds < 0)
      return null;
    starts.push(elapsed);
    elapsed += stage.seconds;
  }
  return elapsed ? { starts, total: elapsed } : null;
}
export const DeploymentTimeline = forwardRef<HTMLDivElement, DeploymentTimelineProps>(
  function DeploymentTimeline(
    { branch, stages, onRetry, disabled, children, className, ...props },
    ref,
  ) {
    const timing = getTiming(stages);
    const running = stages.some((stage) => stage.status === "Running");
    return (
      <div {...props} ref={ref} className={cn("id-panel", className)}>
        <div className="id-row">
          <span className="id-title">
            <BranchIcon size={16} />
            {branch}
          </span>
          {children}
        </div>
        {timing && (
          <div className="id-rail id-row justify-between text-[13px]">
            <strong>
              {stages.some((s) => s.status === "Failed")
                ? "Deploy failed"
                : stages.every((s) => s.status === "Complete")
                  ? "Deployed"
                  : "Deploying"}
            </strong>
            <span className="id-code tabular-nums">{Number(timing.total.toFixed(1))}s elapsed</span>
          </div>
        )}
        <ol className="grid">
          {stages.map((stage, i) => (
            <li
              key={stage.name}
              data-status={stage.status}
              className="relative py-2 before:absolute before:start-[9px] before:top-6 before:bottom-[-7px] before:w-px before:bg-(--id-line) last:before:hidden"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "id-track absolute start-[9px] top-6 bottom-[-7px] w-px origin-top bg-(--id-series) motion-safe:transition-transform motion-safe:duration-500",
                  stage.status !== "Complete" && "scale-y-0",
                )}
              />
              <details>
                <summary className="group flex cursor-pointer list-none flex-wrap items-center gap-x-2 gap-y-1.5 text-[13px]">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid size-5 shrink-0 place-items-center rounded-full",
                      stage.status === "Complete"
                        ? "bg-(--id-success-bg) text-(--id-success)"
                        : stage.status === "Failed"
                          ? "bg-(--id-danger-bg) text-(--id-danger)"
                          : stage.status === "Running"
                            ? "id-running border border-(--id-link)"
                            : "border border-(--id-line)",
                    )}
                  >
                    {stage.status === "Complete" && <CheckIcon size={16} />}
                    {stage.status === "Failed" && <CloseIcon size={16} />}
                  </span>
                  {stage.name}
                  <span key={stage.status} className="id-note id-change ml-auto tabular-nums">
                    <span className={stage.duration ? "sr-only" : undefined}>{stage.status}</span>
                    {stage.duration}
                  </span>
                  <span className="id-disclosure">
                    <NextIcon size={16} />
                  </span>
                  {timing && (
                    <span
                      aria-hidden="true"
                      className="relative ml-7 h-3 basis-full rounded-[3px] bg-(--id-subtle)"
                    >
                      {[0.25, 0.5, 0.75].map((tick) => (
                        <span
                          key={tick}
                          className="absolute inset-y-0 w-px bg-(--id-line)"
                          style={{ left: `${tick * 100}%` }}
                        />
                      ))}
                      <span
                        className={cn(
                          "absolute inset-y-0 rounded-[3px] motion-safe:transition-[left,width,background-color,scale] motion-safe:duration-300 motion-safe:group-hover:scale-y-125 motion-safe:group-focus-visible:scale-y-125",
                          stage.status === "Failed" ? "bg-(--id-danger)" : "bg-(--id-series)",
                          stage.status === "Running" && "id-running-bar",
                        )}
                        style={{
                          left: `${(100 * (timing.starts[i] ?? 0)) / timing.total}%`,
                          width: `${(100 * (stage.seconds ?? 0)) / timing.total}%`,
                        }}
                      />
                    </span>
                  )}
                </summary>
                <pre className="id-rail id-code mt-2 ml-7 whitespace-pre-wrap [overflow-wrap:anywhere]">
                  {timing && (
                    <span className="mb-1 block text-(--id-muted)">
                      {Number((timing.starts[i] ?? 0).toFixed(1))}s →{" "}
                      {Number(((timing.starts[i] ?? 0) + (stage.seconds ?? 0)).toFixed(1))}s
                    </span>
                  )}
                  {stage.log || "Waiting for output"}
                </pre>
              </details>
              {stage.status === "Failed" && onRetry && (
                <button
                  className="id-action id-enter mt-2 ml-7"
                  disabled={disabled || running}
                  type="button"
                  onClick={() => onRetry(stage)}
                >
                  Retry {stage.name}
                </button>
              )}
            </li>
          ))}
        </ol>
        <span className="sr-only" role="status">
          {stages.map((stage) => `${stage.name} ${stage.status}`).join(", ")}
        </span>
      </div>
    );
  },
);
