"use client";
import { type ComponentPropsWithoutRef, forwardRef, useEffect, useRef, useState } from "react";
import { cn } from "../lib/utils";
import { Icon } from "./internal/icon";
import "./theme.css";

export type InlineEditProps = ComponentPropsWithoutRef<"div"> & {
  label: string;
  value: string;
  onSave: (next: string) => void | Promise<void>;
  disabled?: boolean;
};

export const InlineEdit = forwardRef<HTMLDivElement, InlineEditProps>(function InlineEdit(
  { label, value, onSave, disabled, className, ...props },
  ref,
) {
  const [draft, setDraft] = useState<string | null>(null);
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
      if (next !== value) await onSave(next);
      close();
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div {...props} ref={ref} className={cn("id-panel", className)}>
      <div className="id-note">{label}</div>
      <div className="id-switch">
        <button
          ref={trigger}
          inert={editing}
          disabled={disabled}
          type="button"
          className="id-row cursor-pointer justify-between text-left font-semibold"
          onClick={() => setDraft(value)}
        >
          {value || "Add value"}
          <span className="id-action">
            <Icon name="edit" />
            Edit <span className="sr-only">{label}</span>
          </span>
        </button>
        <div inert={!editing} className="id-row">
          <input
            ref={field}
            aria-label={label}
            className="id-field flex-1 basis-32"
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
      {failed && <span role="alert">Couldn’t save. Your original value is unchanged.</span>}
    </div>
  );
});
