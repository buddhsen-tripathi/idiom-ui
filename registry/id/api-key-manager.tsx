"use client";
import { type ComponentPropsWithoutRef, forwardRef, useState } from "react";
import { cn } from "../lib/utils";
import { Icon } from "./internal/icon";
import "./theme.css";

export type ApiKeyManagerProps = ComponentPropsWithoutRef<"div"> & {
  label: string;
  apiKey: string | null;
  onRotate: () => void | Promise<void>;
  onRevoke: () => void | Promise<void>;
  disabled?: boolean;
};
type Action = "Rotate" | "Revoke";
export const ApiKeyManager = forwardRef<HTMLDivElement, ApiKeyManagerProps>(function ApiKeyManager(
  { label, apiKey, onRotate, onRevoke, disabled, className, ...props },
  ref,
) {
  const [visible, setVisible] = useState(false);
  const [confirm, setConfirm] = useState<Action | null>(null);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  async function change(action: Action) {
    if (disabled || busy) return;
    setVisible(false);
    setBusy(true);
    setStatus("");
    try {
      await (action === "Rotate" ? onRotate() : onRevoke());
      setConfirm(null);
      setStatus(action === "Rotate" ? "New key created" : "Key revoked");
    } catch {
      setStatus("Couldn’t update the key. Try again.");
    } finally {
      setBusy(false);
    }
  }
  const locked = disabled || busy;
  return (
    <div {...props} ref={ref} className={cn("id-panel", className)}>
      <div className="id-row">
        <span className="id-title">
          <Icon name="key" />
          {label}
        </span>
        <span className="id-note">{apiKey ? "Active" : "Inactive"}</span>
      </div>
      {apiKey && (
        <div className="id-row id-enter id-rail">
          <code key={visible ? "visible" : "masked"} className="id-code id-secret flex-1">
            {visible && !disabled ? apiKey : "•••• •••• ••••"}
          </code>
          <button
            className="id-action border-0 p-2"
            disabled={locked}
            type="button"
            aria-label={visible ? "Hide key" : "Reveal key"}
            onClick={() => setVisible(!visible)}
          >
            <Icon name={visible ? "hide" : "eye"} />
          </button>
          <button
            className="id-action border-0 p-2"
            disabled={locked}
            type="button"
            aria-label="Copy key"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(apiKey);
                setStatus("Copied");
              } catch {
                setStatus("Copy failed. Reveal and select the key.");
              }
            }}
          >
            <Icon name={status === "Copied" ? "check" : "copy"} />
          </button>
        </div>
      )}
      <p className="id-fold text-sm" inert={!confirm}>
        Requests using the current key will stop working.
      </p>
      <div className="id-row">
        <span role="status" className="id-note mr-auto">
          <span key={busy ? "busy" : status} className="id-change">
            {busy ? "Updating…" : status}
          </span>
        </span>
        {confirm ? (
          <>
            <button
              className="id-action"
              type="button"
              disabled={busy}
              onClick={() => setConfirm(null)}
            >
              Cancel
            </button>
            <button
              className="id-solid"
              type="button"
              disabled={locked}
              onClick={() => change(confirm)}
            >
              Confirm {confirm.toLowerCase()}
            </button>
          </>
        ) : (
          <>
            {apiKey && (
              <button
                className="id-action border-0 text-(--id-danger)"
                type="button"
                disabled={locked}
                onClick={() => {
                  setStatus("");
                  setConfirm("Revoke");
                }}
              >
                Revoke
              </button>
            )}
            <button
              className="id-action"
              type="button"
              disabled={locked}
              onClick={() => {
                setStatus("");
                if (apiKey) setConfirm("Rotate");
                else void change("Rotate");
              }}
            >
              {apiKey ? "Rotate key" : "Create key"}
            </button>
          </>
        )}
      </div>
    </div>
  );
});
