"use client";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import { Icon } from "./internal/icon";
import "./theme.css";
export type Stage = {
  name: string;
  status: "Queued" | "Running" | "Complete" | "Failed";
  log: string;
  duration?: string;
};
export type DeploymentTimelineProps = ComponentPropsWithoutRef<"div"> & {
  branch: string;
  stages: Stage[];
  onRetry?: (stage: Stage) => void;
  disabled?: boolean;
};
export const DeploymentTimeline = forwardRef<HTMLDivElement, DeploymentTimelineProps>(
  function DeploymentTimeline(
    { branch, stages, onRetry, disabled, children, className, ...props },
    ref,
  ) {
    const running = stages.some((stage) => stage.status === "Running");
    return (
      <div {...props} ref={ref} className={cn("id-panel", className)}>
        <div className="id-row">
          <span className="id-title">
            <Icon name="branch" />
            {branch}
          </span>
          {children}
        </div>
        <ol className="grid">
          {stages.map((stage) => (
            <li
              key={stage.name}
              className="relative py-1.5 before:absolute before:start-[9px] before:top-6 before:bottom-[-7px] before:w-px before:bg-(--id-line) last:before:hidden"
            >
              <details>
                <summary className="flex cursor-pointer list-none items-center gap-2 text-[13px]">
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
                    {stage.status === "Complete" && <Icon name="check" />}
                    {stage.status === "Failed" && <Icon name="close" />}
                  </span>
                  {stage.name}
                  <span key={stage.status} className="id-note id-change ml-auto tabular-nums">
                    <span className={stage.duration ? "sr-only" : undefined}>{stage.status}</span>
                    {stage.duration}
                  </span>
                  <span className="id-disclosure">
                    <Icon name="next" />
                  </span>
                </summary>
                <pre className="id-rail id-code mt-2 ml-7 whitespace-pre-wrap">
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
