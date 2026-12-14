"use client";
import { type ComponentPropsWithoutRef, forwardRef, useId, useState } from "react";
import { cn } from "../lib/utils";
import { Icon } from "./internal/icon";
import "./theme.css";
import "./parallel-run.css";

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
  const [selected, setSelected] = useState<string>();
  const log = useId();
  const current = tasks.find((task) => task.id === selected);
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
    <div ref={ref} className={cn("id-panel @container", className)} {...props}>
      <div className="id-row">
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
      {tasks.length ? (
        <div className="id-circuit">
          <span className="id-port" aria-hidden="true">
            <Icon name="branch" />
          </span>
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 size-full"
            viewBox={`0 0 400 ${tasks.length * 76}`}
            preserveAspectRatio="none"
            fill="none"
            strokeLinecap="round"
          >
            {tasks.map((task, i) => {
              const center = tasks.length * 38;
              const y = i * 76 + 38;
              const path = `M16 ${center} C62 ${center} 32 ${y} 78 ${y} H322 C368 ${y} 338 ${center} 384 ${center}`;
              return (
                <g key={task.id} data-state={task.state}>
                  <path d={path} stroke="var(--id-control)" strokeWidth="1.5" />
                  <path d={path} className="id-route" pathLength="100" strokeWidth="2" />
                  {task.state === "running" && (
                    <path
                      d={path}
                      className="id-signal"
                      pathLength="100"
                      strokeWidth="3"
                      style={{ animationDelay: `${-i * 310}ms` }}
                    />
                  )}
                </g>
              );
            })}
          </svg>
          <ol className="relative grid auto-rows-fr">
            {tasks.map((task) => (
              <li key={task.id} data-state={task.state} className="flex justify-center py-1.5">
                <button
                  type="button"
                  className="id-task"
                  aria-controls={log}
                  aria-expanded={current === task}
                  onClick={() => setSelected(current === task ? undefined : task.id)}
                  disabled={disabled}
                >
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
                  <span className="id-note tabular-nums @max-[325px]:sr-only">{task.duration}</span>
                </button>
              </li>
            ))}
          </ol>
          <span className="id-port" aria-hidden="true" data-ready={complete === tasks.length}>
            <Icon name={complete === tasks.length ? "check" : "next"} />
          </span>
        </div>
      ) : (
        <p className="id-note">No tasks yet</p>
      )}
      <div id={log} className="id-fold" inert={!current}>
        {current && (
          <div className="id-rail id-code" key={current.id}>
            <strong>{current.label}</strong>
            <ol className="mt-2 grid gap-1">
              {current.steps?.length ? (
                current.steps.map((step, i) => (
                  <li key={step} className="id-enter flex gap-3">
                    <span aria-hidden="true" className="text-(--id-muted)">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {step}
                  </li>
                ))
              ) : (
                <li>Waiting for output</li>
              )}
            </ol>
          </div>
        )}
      </div>
      <div className="id-row">
        <span className="id-note mr-auto tabular-nums">
          {complete} of {tasks.length} done{elapsed && ` · ${elapsed}`}
        </span>
        {onRetry &&
          failed.map((task) => (
            <button
              key={task.id}
              type="button"
              disabled={disabled}
              className="id-action justify-center"
              aria-label={`Retry ${task.label}`}
              title={`Retry ${task.label}`}
              onClick={() => onRetry(task)}
            >
              {" "}
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                stroke="currentColor"
                fill="none"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 10a8 8 0 1 1 1 7M4 4v6h6" />
              </svg>
              <span className={failed.length === 1 ? "@max-[295px]:sr-only" : undefined}>
                Retry{failed.length > 1 && ` ${task.label}`}
              </span>
            </button>
          ))}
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
