"use client";
import { type ComponentPropsWithoutRef, forwardRef, type ReactNode, useId, useState } from "react";
import { cn } from "../lib/utils";
import { Dropdown, type DropdownProps } from "./dropdown";
import { CheckIcon } from "./icons/check";
import { ClockIcon } from "./icons/clock";
import { CloseIcon } from "./icons/close";
import { DiamondIcon } from "./icons/diamond";
import { MoreIcon } from "./icons/more";
import { NextIcon } from "./icons/next";
import { PauseIcon } from "./icons/pause";
import { RecentIcon } from "./icons/recent";
import { SignalIcon } from "./icons/signal";
import "./theme.css";
import "./agent-task-card.css";

export type AgentTaskStep = {
  id: string;
  label: string;
  agent: { name: string; icon: ReactNode };
  state: "pending" | "running" | "paused" | "complete" | "failed";
  detail?: string;
  retries?: number;
};

export type AgentTaskCardProps = ComponentPropsWithoutRef<"div"> & {
  label: string;
  steps: AgentTaskStep[];
  progress: number;
  elapsed: string;
  priority?: "Low" | "Normal" | "High" | "Urgent";
  actions?: DropdownProps["items"];
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  disabled?: boolean;
};

export const AgentTaskCard = forwardRef<HTMLDivElement, AgentTaskCardProps>(function AgentTaskCard(
  {
    label,
    steps,
    progress,
    elapsed,
    priority = "Normal",
    actions,
    expanded,
    defaultExpanded = false,
    onExpandedChange,
    disabled,
    className,
    ...props
  },
  ref,
) {
  const [localOpen, setLocalOpen] = useState(defaultExpanded);
  const open = expanded ?? localOpen;
  const details = useId();
  const meter = useId();
  const percent = Number.isFinite(progress) ? Math.round(Math.min(100, Math.max(0, progress))) : 0;
  const agents = new Map(steps.map(({ agent }) => [agent.name, agent.icon]));
  const current =
    steps.find((step) => step.state === "failed") ??
    steps.find((step) => step.state === "running" || step.state === "paused");
  const complete = steps.length > 0 && steps.every((step) => step.state === "complete");
  const status = current ? `${current.label}, ${current.state}` : complete ? "Complete" : "Waiting";
  return (
    <div
      ref={ref}
      className={cn("id-panel id-agent", className)}
      data-open={open}
      data-state={current?.state ?? (complete ? "complete" : "pending")}
      {...props}
    >
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="id-title cursor-pointer rounded-(--id-radius) text-left"
          aria-expanded={open}
          aria-controls={details}
          aria-describedby={meter}
          disabled={disabled}
          onClick={() => {
            if (expanded === undefined) setLocalOpen(!open);
            onExpandedChange?.(!open);
          }}
        >
          <span className="id-agent-emblem" aria-hidden="true">
            {complete ? (
              <CheckIcon size={16} />
            ) : current?.state === "failed" ? (
              <CloseIcon size={16} />
            ) : current?.state === "paused" ? (
              <PauseIcon size={16} />
            ) : (
              <DiamondIcon size={18} />
            )}
          </span>
          <span className="flex-1 text-[15px]">{label}</span>
          <span className="id-agent-arrow" aria-hidden="true">
            <NextIcon size={16} />
          </span>
          <span className="id-agent-track" aria-hidden="true">
            <span style={{ width: `${percent}%` }} />
          </span>
          <span
            className="w-10 text-right text-[13px] font-medium tabular-nums text-(--id-muted)"
            aria-hidden="true"
          >
            {percent}%
          </span>
        </button>
        {actions?.length ? (
          <Dropdown
            aria-label="Task actions"
            items={actions}
            disabled={disabled}
            className="-mr-1 size-8 justify-center border-0 p-0 [&_.id-chevron]:hidden"
          >
            <MoreIcon size={18} />
          </Dropdown>
        ) : null}
      </div>
      <span className="sr-only" id={meter}>
        {percent}%
      </span>
      <span className="sr-only" role="status">
        {status}
      </span>
      <div className="id-agent-fold" id={details} inert={!open}>
        <div className="overflow-hidden">
          {steps.length ? (
            <ol className="pt-3 pb-1">
              {steps.map((step) => {
                const text = step.detail || step.label;
                return (
                  <li className="id-agent-step" key={step.id} data-state={step.state}>
                    <span className="id-agent-node" aria-hidden="true">
                      {step.state === "complete" ? (
                        <CheckIcon size={16} />
                      ) : step.state === "failed" ? (
                        <CloseIcon size={16} />
                      ) : null}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="sr-only">
                        {step.agent.name}, {step.state},{" "}
                      </span>
                      <span key={text} className="id-agent-text">
                        {text}
                      </span>
                    </span>
                    {step.retries && step.retries > 0 ? (
                      <span className="id-note flex items-center gap-1">
                        <RecentIcon size={16} />
                        {step.retries}
                        <span className="sr-only">
                          {step.retries === 1 ? " retry" : " retries"}
                        </span>
                      </span>
                    ) : null}
                    <span aria-hidden="true" className="id-agent-mark">
                      {step.agent.icon}
                    </span>
                  </li>
                );
              })}
            </ol>
          ) : (
            <p className="id-note pt-3">Waiting for steps</p>
          )}
        </div>
      </div>
      <div className="id-agent-footer">
        <span className="flex items-center gap-1.5">
          <span className="sr-only">Priority </span>
          <SignalIcon
            size={16}
            level={priority}
            className={priority === "Urgent" ? "text-(--id-danger)" : "text-(--id-series)"}
          />
          {priority}
        </span>
        <span className="flex items-center gap-1.5 tabular-nums">
          <span className="sr-only">Runtime </span>
          <ClockIcon size={16} />
          {elapsed}
        </span>
        <div className="id-agent-team">
          {agents.size > 3 && !open && (
            <span className="id-note mr-2 self-center">+{agents.size - 3}</span>
          )}
          {Array.from(agents)
            .slice(0, open ? agents.size : 3)
            .map(([name, icon]) => (
              <span key={name} className="id-agent-chip">
                <span aria-hidden="true">{icon}</span>
                <span className="id-agent-name">
                  <span>{name}</span>
                </span>
              </span>
            ))}
        </div>
      </div>
    </div>
  );
});
