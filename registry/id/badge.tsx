import { type ComponentPropsWithoutRef, type CSSProperties, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

const variants = {
  primary: "bg-(--id-fg) text-(--id-surface)",
  secondary: "bg-(--id-subtle) text-(--id-secondary-fg)",
  outline: "border border-(--id-line) bg-transparent text-(--id-fg)",
  beta: "bg-(--id-info-bg) text-(--id-link)",
  error: "bg-(--id-danger-bg) text-(--id-danger)",
  neutral: "bg-(--id-subtle) text-(--id-muted)",
  success: "bg-(--id-success-bg) text-(--id-success)",
  warning: "bg-(--id-warning-bg) text-(--id-warning)",
  danger: "bg-(--id-danger-bg) text-(--id-danger)",
  info: "bg-(--id-info-bg) text-(--id-info-fg)",
};

export type BadgeProps = ComponentPropsWithoutRef<"span"> & {
  variant?: keyof typeof variants;
  dot?: boolean;
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { className, variant = "neutral", dot, children, ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cn(
        "id-badge inline-flex items-center gap-1.5 rounded-[calc(var(--id-radius)*0.7)] min-h-5 px-1.5 py-0.5 font-(family-name:--id-font) text-xs font-medium tracking-normal leading-4",
        variants[variant],
        className,
      )}
      {...props}
    >
      {dot && (
        <span
          key={variant}
          aria-hidden="true"
          className="id-beacon size-1.5 rounded-full bg-current"
        />
      )}
      {children}
    </span>
  );
});

export type EventStreamProps = ComponentPropsWithoutRef<"div"> & {
  samples: readonly number[];
  paused: boolean;
  onPausedChange: (paused: boolean) => void;
  label?: string;
};
export const EventStream = forwardRef<HTMLDivElement, EventStreamProps>(function EventStream(
  { samples, paused, onPausedChange, label = "Event stream", className, ...props },
  ref,
) {
  const online = !paused;
  return (
    <div {...props} ref={ref} className={cn("id-panel", className)}>
      <div className="id-row justify-between">
        <span className="id-title">{label}</span>
        <Badge dot role="status" variant={online ? "success" : "neutral"}>
          {online ? "Live" : "Paused"}
        </Badge>
      </div>
      <div
        aria-hidden="true"
        className="flex h-14 items-center"
        style={{ gap: `${40 / Math.max(1, Math.min(100, samples.length))}%` }}
      >
        {Array.from({ length: Math.min(100, samples.length) }, (_, i) => i).map((i) => (
          <span
            key={i}
            style={
              {
                height: online ? `${6 + 94 * Math.min(1, Math.max(0, samples[i] ?? 0))}%` : "5%",
                "--id-delay": `${i * 8}ms`,
              } as CSSProperties
            }
            className="min-w-px flex-1 rounded-full bg-(--id-series) motion-safe:delay-(--id-delay) motion-safe:transition-[height] motion-safe:duration-300"
          />
        ))}
      </div>
      <button
        type="button"
        className="id-action justify-center"
        onClick={() => onPausedChange(online)}
      >
        {online ? "Pause stream" : "Resume stream"}
      </button>
    </div>
  );
});
