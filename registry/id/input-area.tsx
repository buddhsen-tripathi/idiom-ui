"use client";
import {
  type ComponentPropsWithoutRef,
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type InputAreaProps = ComponentPropsWithoutRef<"textarea"> & { showCount?: boolean };

export const InputArea = forwardRef<HTMLTextAreaElement, InputAreaProps>(function InputArea(
  { className, rows = 3, showCount = false, maxLength, onChange, ...props },
  ref,
) {
  const [length, setLength] = useState(String(props.defaultValue ?? "").length);
  const textarea = useRef<HTMLTextAreaElement>(null);
  useImperativeHandle(ref, () => textarea.current as HTMLTextAreaElement);
  const counted = showCount && maxLength !== undefined && maxLength > 0;
  const trackLength = counted && props.value === undefined;
  // biome-ignore lint/correctness/useExhaustiveDependencies: Changing the form attribute changes the textarea’s native form owner.
  useEffect(() => {
    const field = textarea.current;
    if (!trackLength || !field) return;
    setLength(field.value.length);
    const form = field.form;
    if (!form) return;
    // Native reset restores the value after the reset event has fired.
    function reset() {
      queueMicrotask(() => setLength(textarea.current?.value.length ?? 0));
    }
    form.addEventListener("reset", reset);
    return () => form.removeEventListener("reset", reset);
  }, [trackLength, props.form]);

  const used = props.value === undefined ? length : String(props.value).length;
  const field = (
    <textarea
      ref={textarea}
      rows={rows}
      maxLength={maxLength}
      onChange={(event) => {
        if (trackLength) setLength(event.target.value.length);
        onChange?.(event);
      }}
      className={cn(
        "w-full min-w-0 rounded-(--id-radius) border border-(--id-control) bg-(--id-field) font-(family-name:--id-font) text-(--id-fg) id-writing shadow-xs motion-safe:transition-shadow focus:border-(--id-focus) focus:ring-2 focus:ring-(--id-focus)/20 placeholder:text-(--id-muted) focus:outline-none forced-colors:focus:outline-auto aria-invalid:border-(--id-danger) aria-invalid:focus:ring-(--id-danger-bg) disabled:cursor-not-allowed disabled:opacity-50 p-2.5 text-[13px] resize-y align-top",
        className,
      )}
      {...props}
    />
  );
  return (
    <span className={counted ? "grid gap-2" : "contents"}>
      {field}
      {counted && (
        <span className="id-row id-note justify-end tabular-nums">
          <span>{maxLength - used} remaining</span>
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            className="-rotate-90"
            aria-hidden="true"
            fill="none"
            strokeWidth="3"
          >
            <circle cx="12" cy="12" r="9" stroke="var(--id-line)" />
            <circle
              cx="12"
              cy="12"
              r="9"
              pathLength="100"
              strokeDasharray="100"
              strokeDashoffset={Math.max(0, 100 - (100 * used) / maxLength)}
              className="motion-safe:transition-[stroke-dashoffset,stroke] motion-safe:duration-300"
              stroke={used >= maxLength ? "var(--id-danger)" : "var(--id-series)"}
              strokeLinecap="round"
            />
          </svg>
        </span>
      )}
    </span>
  );
});
