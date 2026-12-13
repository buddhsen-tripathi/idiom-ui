"use client";
import { type ComponentPropsWithoutRef, forwardRef, useCallback, useEffect, useState } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type ToastProps = ComponentPropsWithoutRef<"div"> & {
  duration?: number;
  onDismiss?: () => void;
  tone?: "info" | "success" | "danger";
};

export const Toast = forwardRef<HTMLDivElement, ToastProps>(function Toast(
  { className, children, duration = 5000, onDismiss, tone = "info", ...props },
  ref,
) {
  const [hidden, setHidden] = useState(false);
  const [paused, setPaused] = useState(false);
  const dismiss = useCallback(() => {
    setHidden(true);
    onDismiss?.();
  }, [onDismiss]);
  useEffect(() => {
    if (!duration || paused || hidden) return;
    const id = setTimeout(dismiss, duration);
    return () => clearTimeout(id);
  }, [duration, paused, hidden, dismiss]);
  if (hidden) return null;
  return (
    <div
      role="status"
      ref={ref}
      className={cn(
        "cf-panel flex items-center gap-3 border-l-4 p-3 shadow-lg",
        tone === "success"
          ? "border-l-(--cf-success)"
          : tone === "danger"
            ? "border-l-(--cf-danger)"
            : "border-l-(--cf-primary)",
        className,
      )}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      {...props}
    >
      <span>{children}</span>
      <button
        type="button"
        className="cf-focus ml-auto size-7 cursor-pointer rounded hover:bg-(--cf-subtle)"
        aria-label="Dismiss notification"
        onClick={dismiss}
      >
        ×
      </button>
    </div>
  );
});
