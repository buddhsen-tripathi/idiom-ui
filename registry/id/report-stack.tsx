"use client";
import { type ComponentPropsWithoutRef, forwardRef, type ReactNode, useId, useState } from "react";
import { cn } from "../lib/utils";
import { Icon } from "./internal/icon";
import "./theme.css";

export type Report = {
  id: string;
  label: string;
  summary: string;
  icon?: ReactNode;
  content: ReactNode;
};
export type ReportStackProps = Omit<ComponentPropsWithoutRef<"div">, "defaultValue"> & {
  reports: Report[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (id: string | null) => void;
  disabled?: boolean;
};

export const ReportStack = forwardRef<HTMLDivElement, ReportStackProps>(function ReportStack(
  { reports, value, defaultValue, onValueChange, disabled, className, ...props },
  ref,
) {
  const base = useId();
  const [local, setLocal] = useState<string | null>(
    defaultValue === undefined ? (reports[0]?.id ?? null) : defaultValue,
  );
  const current = value === undefined ? local : value;
  return (
    <div
      ref={ref}
      className={cn("id-panel gap-2 border-0 bg-transparent p-0 shadow-none", className)}
      {...props}
    >
      {reports.map((report, index) => {
        const open = report.id === current;
        const id = `${base}-${index}`;
        return (
          <div
            key={report.id}
            className={cn(
              "min-w-0 rounded-[calc(var(--id-radius)+6px)] border border-(--id-line) bg-(--id-surface) motion-safe:transition-[margin,box-shadow] motion-safe:duration-300",
              open ? "shadow-(--id-shadow)" : "mx-2",
            )}
          >
            <button
              type="button"
              className="flex w-full min-w-0 items-center gap-2 rounded-[inherit] px-3 py-2.5 text-left enabled:hover:bg-(--id-subtle) enabled:hover:text-(--id-fg) motion-safe:transition-colors"
              disabled={disabled}
              aria-expanded={open}
              aria-controls={id}
              onClick={() => {
                const next = open ? null : report.id;
                if (value === undefined) setLocal(next);
                onValueChange?.(next);
              }}
            >
              {report.icon && (
                <span
                  aria-hidden="true"
                  className="grid size-7 shrink-0 place-items-center rounded-(--id-radius) bg-(--id-info-bg) text-(--id-info-fg)"
                >
                  {report.icon}
                </span>
              )}
              <span className="id-title">{report.label}</span>
              <span className="text-[13px] font-medium tabular-nums">{report.summary}</span>
              <span className={cn("id-disclosure text-(--id-muted)", open && "rotate-90")}>
                <Icon name="next" />
              </span>
            </button>
            <div
              id={id}
              inert={!open}
              className={cn(
                "grid motion-safe:transition-[grid-template-rows,opacity,visibility] motion-safe:duration-[240ms] motion-safe:ease-out",
                open ? "grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="px-4 pt-1 pb-4">{report.content}</div>
              </div>
            </div>
          </div>
        );
      })}
      {!reports.length && <p className="id-note">No reports yet</p>}
    </div>
  );
});
