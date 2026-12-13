"use client";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import { Icon } from "./internal/icon";
import "./theme.css";

export type RunTask = {
  id: string;
  label: string;
  state: "queued" | "running" | "complete" | "failed" | "stopped";
  detail: string;
  duration?: string;
  steps?: string[];
};

export type ParallelRunProps = ComponentPropsWithoutRef<"div"> & {
  label: string;
  tasks: RunTask[];
  elapsed?: string;
  onStop?: () => void;
  onRetry?: (task: RunTask) => void;
  disabled?: boolean;
};

export const ParallelRun = forwardRef<HTMLDivElement, ParallelRunProps>(function ParallelRun(
  { label, tasks, elapsed, onStop, onRetry, disabled, className, children, ...props },
  ref,
) {
  const running = tasks.filter((t) => t.state === "running").length;
  const complete = tasks.filter((t) => t.state === "complete").length;
  const failed = tasks.filter((t) => t.state === "failed");
  const active = running > 0 || tasks.some((t) => t.state === "queued");
  const status = running
    ? `${running} working`
    : active
      ? "Queued"
      : failed.length
        ? `${failed.length} failed`
        : !tasks.length
          ? "Idle"
          : complete === tasks.length
            ? "Complete"
            : "Stopped";
  return (
    <div ref={ref} className={cn("id-panel", className)} {...props}>
      <div className="id-row">
        <span className="grid size-8 place-items-center rounded-(--id-radius) bg-(--id-primary) text-(--id-on-primary)">
          <Icon name="branch" />
        </span>
        <strong className="id-title">{label}</strong>
        <span
          role="status"
          className={cn(
            "rounded-full px-2 py-1 text-xs font-medium",
            active
              ? "bg-(--id-info-bg) text-(--id-info-fg)"
              : failed.length
                ? "bg-(--id-danger-bg) text-(--id-danger)"
                : tasks.length && complete === tasks.length
                  ? "bg-(--id-success-bg) text-(--id-success)"
                  : "bg-(--id-subtle) text-(--id-muted)",
          )}
        >
          {status}
        </span>
      </div>
      <ol className="grid rounded-(--id-radius) border border-(--id-line) bg-(--id-field) px-3 py-1">
        {tasks.map((task) => (
          <li key={task.id} className="id-task" data-state={task.state}>
            <details>
              <summary className="flex cursor-pointer list-none items-center gap-2 py-2 text-[13px]">
                <span className="id-node" aria-hidden="true">
                  {task.state === "complete" ? (
                    <Icon name="check" />
                  ) : task.state === "failed" ? (
                    <Icon name="close" />
                  ) : null}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="font-semibold">{task.label}</span>
                  <span className="sr-only">, {task.state}</span>
                  <span key={task.detail} className="id-change id-note block">
                    {task.detail}
                  </span>
                </span>
                <span className="id-note tabular-nums">{task.duration}</span>
                <span className="id-disclosure">
                  <Icon name="next" />
                </span>
              </summary>
              <ol className="id-note mb-2 ml-6 grid gap-1 border-l border-(--id-line) pl-3">
                {task.steps?.length ? (
                  task.steps.map((step) => (
                    <li key={step} className="id-enter">
                      {step}
                    </li>
                  ))
                ) : (
                  <li>Waiting for output</li>
                )}
              </ol>
            </details>
            {task.state === "failed" && onRetry && (
              <button
                type="button"
                disabled={disabled}
                className="id-action mb-2 ml-6"
                onClick={() => onRetry(task)}
              >
                Retry {task.label}
              </button>
            )}
          </li>
        ))}
        {!tasks.length && <li className="id-note py-3">No tasks yet</li>}
      </ol>
      <div className="id-row">
        <span className="id-note mr-auto tabular-nums">
          {complete} of {tasks.length} done{elapsed && ` · ${elapsed}`}
        </span>
        {active && onStop ? (
          <button type="button" className="id-action" onClick={onStop} disabled={disabled}>
            Stop run
          </button>
        ) : (
          children
        )}
      </div>
    </div>
  );
});
