"use client";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import { Checkbox } from "./checkbox";
import { NextIcon } from "./icons/next";
import { PlusIcon } from "./icons/plus";
import "./theme.css";

export type ChecklistGroup = {
  id: string;
  label: string;
  tasks: { id: string; label: string; done: boolean; assignee?: string }[];
};
export type TaskChecklistProps = Omit<ComponentPropsWithoutRef<"div">, "onToggle"> & {
  label: string;
  groups: ChecklistGroup[];
  onAdd?: (groupId: string, label: string) => void;
  onToggle: (taskId: string, done: boolean) => void;
  disabled?: boolean;
};

export const TaskChecklist = forwardRef<HTMLDivElement, TaskChecklistProps>(function TaskChecklist(
  { label, groups, onToggle, onAdd, disabled, className, children, ...props },
  ref,
) {
  const tasks = groups.flatMap((group) => group.tasks);
  const done = tasks.filter((task) => task.done).length;
  const complete = tasks.length > 0 && done === tasks.length;
  const fraction = done / (tasks.length || 1);
  return (
    <div ref={ref} className={cn("id-panel", className)} {...props}>
      <div className="id-row">
        <svg
          className="shrink-0"
          width="44"
          height="44"
          viewBox="0 0 44 44"
          aria-hidden="true"
          fill="none"
        >
          <circle cx="22" cy="22" r="18" stroke="var(--id-line)" strokeWidth="3" />
          <circle
            cx="22"
            cy="22"
            r="18"
            transform="rotate(-90 22 22)"
            pathLength="100"
            strokeDasharray="100"
            strokeDashoffset={100 * (1 - fraction)}
            strokeLinecap="round"
            stroke="var(--id-success)"
            strokeWidth="3"
            className="motion-safe:transition-[stroke-dashoffset] motion-safe:duration-500"
          />
          <path
            d="M14 22l5 5 11-11"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={complete ? 0 : 1}
            stroke="var(--id-success)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={cn(
              "motion-safe:transition-[stroke-dashoffset] motion-safe:duration-300",
              complete && "motion-safe:delay-300",
            )}
          />
          {!complete && (
            <text
              x="22"
              y="25.5"
              fontSize="10"
              fontWeight="600"
              textAnchor="middle"
              fill="currentColor"
            >
              {Math.round(fraction * 100)}%
            </text>
          )}
        </svg>
        <strong className="id-title">{label}</strong>
        <span role="status" className="id-note tabular-nums">
          {done} of {tasks.length} done
        </span>
      </div>
      <div aria-hidden="true" className="flex gap-1">
        {tasks.map((task) => (
          <span
            key={task.id}
            className="h-1 flex-1 overflow-hidden rounded-full bg-(--id-highlight)"
          >
            <span
              className={cn(
                "block size-full origin-left bg-(--id-success) motion-safe:transition-transform motion-safe:duration-300",
                !task.done && "scale-x-0",
              )}
            />
          </span>
        ))}
      </div>
      <div className="grid gap-1.5">
        {groups.map((group, i) => {
          const count = group.tasks.filter((t) => t.done).length;
          return (
            <details
              key={group.id}
              open={i === 0}
              className="rounded-(--id-radius) bg-(--id-subtle)"
            >
              <summary className="id-row cursor-pointer list-none px-3 py-2 text-[13px] font-semibold">
                {group.label}
                <span className="id-note ml-auto tabular-nums">
                  {count}/{group.tasks.length}
                </span>
                <span className="id-disclosure">
                  <NextIcon size={16} />
                </span>
              </summary>
              <div className="grid gap-3 px-3 pt-1 pb-3">
                {group.tasks.map((task) => (
                  <div key={task.id} className="flex items-center justify-between gap-2">
                    <Checkbox
                      checked={task.done}
                      disabled={disabled}
                      onChange={(event) => onToggle(task.id, event.target.checked)}
                      label={
                        <span
                          className={cn(
                            "cursor-pointer bg-linear-to-r from-current to-current bg-left bg-no-repeat motion-safe:transition-[background-size,color] motion-safe:duration-300",
                            task.done ? "text-(--id-muted) bg-size-[100%_1px]" : "bg-size-[0%_1px]",
                          )}
                        >
                          {task.label}
                        </span>
                      }
                    />
                    {task.assignee && (
                      <span
                        title={task.assignee}
                        className="grid size-6 shrink-0 place-items-center rounded-full border border-(--id-line) bg-(--id-surface) text-[10px] font-semibold"
                      >
                        <span className="sr-only">{task.assignee}</span>
                        <span aria-hidden="true">
                          {task.assignee
                            .trim()
                            .split(/\s+/)
                            .slice(0, 2)
                            .map((word) => word[0])
                            .join("")
                            .toUpperCase()}
                        </span>
                      </span>
                    )}
                  </div>
                ))}
                {!group.tasks.length && !onAdd && <span className="id-note">No tasks</span>}
                {onAdd && (
                  <form
                    className="flex gap-2"
                    onSubmit={(event) => {
                      event.preventDefault();
                      const field = event.currentTarget.elements.namedItem("task");
                      if (disabled || !(field instanceof HTMLInputElement) || !field.value.trim())
                        return;
                      onAdd(group.id, field.value.trim());
                      field.value = "";
                      field.focus();
                    }}
                  >
                    <input
                      className="id-field"
                      name="task"
                      required
                      disabled={disabled}
                      placeholder="New task"
                      aria-label={`New task for ${group.label}`}
                    />
                    <button
                      className="id-action bg-(--id-surface)"
                      type="submit"
                      disabled={disabled}
                      aria-label={`Add task to ${group.label}`}
                    >
                      <PlusIcon size={16} />
                    </button>
                  </form>
                )}
              </div>
            </details>
          );
        })}
        {!groups.length && <p className="id-note">No tasks</p>}
      </div>
      {children}
    </div>
  );
});
