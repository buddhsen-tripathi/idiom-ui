"use client";
import {
  type ComponentPropsWithoutRef,
  forwardRef,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "./icons/check";
import { EditIcon } from "./icons/edit";
import "./theme.css";

export type InlineEditProps = ComponentPropsWithoutRef<"div"> & {
  label: string;
  value: string;
  preview?: (draft: string) => ReactNode;
  onSave: (next: string) => void | Promise<void>;
  disabled?: boolean;
};

export const InlineEdit = forwardRef<HTMLDivElement, InlineEditProps>(function InlineEdit(
  { label, value, preview, onSave, disabled, className, ...props },
  ref,
) {
  const [draft, setDraft] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const editing = draft !== null;
  const restoreFocus = useRef(false);
  useEffect(() => {
    if (!editing && restoreFocus.current) {
      restoreFocus.current = false;
      trigger.current?.focus();
    }
    if (editing && (failed || document.activeElement !== field.current)) {
      field.current?.focus();
      field.current?.select();
    }
  }, [editing, failed]);
  function close() {
    setDraft(null);
    setFailed(false);
    restoreFocus.current = true;
  }
  async function save() {
    const next = draft?.trim();
    if (!next || disabled || busy) return;
    setBusy(true);
    setFailed(false);
    try {
      if (next !== value) {
        await onSave(next);
        setSaved(true);
      }
      close();
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div {...props} ref={ref} className={cn("id-panel", className)}>
      <div className="id-row justify-between">
        <div className="id-note">{label}</div>
        {saved && (
          <span
            role="status"
            className="id-change inline-flex items-center gap-1 text-xs text-(--id-success)"
          >
            <CheckIcon size={16} /> Saved
          </span>
        )}
      </div>
      <div className="id-switch relative">
        <button
          ref={trigger}
          inert={editing}
          disabled={disabled}
          type="button"
          className="id-row cursor-pointer justify-between text-left font-semibold"
          onClick={() => {
            setSaved(false);
            setDraft(value);
          }}
        >
          <span key={value} className={cn(saved && "id-saved-text")}>
            {value || "Add value"}
          </span>
          <span className="id-action">
            <EditIcon size={16} />
            Edit <span className="sr-only">{label}</span>
          </span>
        </button>
        <div inert={!editing} className="id-row">
          <div className="relative flex-1 basis-32">
            <input
              ref={field}
              aria-label={label}
              className="id-field"
              disabled={!editing || disabled || busy}
              value={draft ?? value}
              onChange={(event) => {
                setDraft(event.target.value);
                setFailed(false);
              }}
              onKeyDown={(event) => {
                if (event.nativeEvent.isComposing) return;
                if (event.key === "Enter" || event.key === "Escape") {
                  event.preventDefault();
                  if (event.key === "Enter") void save();
                  else close();
                }
              }}
            />
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-x-2 bottom-0 h-0.5 origin-left rounded-full bg-(--id-series) motion-safe:transition-transform motion-safe:duration-300",
                (!editing || draft === value) && "scale-x-0",
                busy && "id-saving",
              )}
            />
          </div>
          <button
            className="id-solid"
            type="button"
            disabled={busy || disabled || !draft?.trim()}
            onClick={save}
          >
            {busy ? "Saving…" : failed ? "Retry" : "Save"}
          </button>
          <button className="id-action" type="button" disabled={!editing || busy} onClick={close}>
            Cancel
          </button>
        </div>
      </div>
      {preview?.(draft ?? value)}
      {failed && <span role="alert">Couldn’t save. Your original value is unchanged.</span>}
    </div>
  );
});
