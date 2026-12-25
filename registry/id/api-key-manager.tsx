"use client";
import { type ComponentPropsWithoutRef, forwardRef, useRef, useState } from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "./icons/check";
import { CopyIcon } from "./icons/copy";
import { EyeIcon } from "./icons/eye";
import { HideIcon } from "./icons/hide";
import { KeyIcon } from "./icons/key";
import { useFocusFallback } from "./internal/focus";
import "./theme.css";

export type ApiKeyManagerProps = ComponentPropsWithoutRef<"div"> & {
  label: string;
  apiKey: string | null;
  onRotate: () => void | Promise<void>;
  onRevoke: () => void | Promise<void>;
  disabled?: boolean;
};
type Action = "Rotate" | "Revoke";
type Intent = { apiKey: string; action: Action | "Reveal" };

export const ApiKeyManager = forwardRef<HTMLDivElement, ApiKeyManagerProps>(function ApiKeyManager(
  { label, apiKey, onRotate, onRevoke, disabled, className, ...props },
  ref,
) {
  const [intent, setIntent] = useState<Intent | null>(null);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const rotateButton = useRef<HTMLButtonElement>(null);
  const revokeButton = useRef<HTMLButtonElement>(null);
  const cancelButton = useRef<HTMLButtonElement>(null);
  const confirmButton = useRef<HTMLButtonElement>(null);
  const moveFocus = useFocusFallback();
  // A reveal or confirmation applies only to the key the user acted on.
  if (intent && (disabled || intent.apiKey !== apiKey)) setIntent(null);
  const locked = disabled || busy;
  const revealed = intent?.action === "Reveal" && !locked;
  const confirm = intent?.action === "Reveal" ? null : intent?.action;

  async function change(action: Action) {
    if (disabled || busy) return;
    setBusy(true);
    setStatus("");
    try {
      await (action === "Rotate" ? onRotate() : onRevoke());
      setIntent(null);
      setStatus(action === "Rotate" ? "New key created" : "Key revoked");
    } catch {
      setStatus("Couldn’t update the key. Try again.");
    } finally {
      moveFocus(() => confirmButton.current ?? rotateButton.current);
      setBusy(false);
    }
  }

  function ask(action: Action) {
    if (!apiKey) return;
    setStatus("");
    setIntent({ apiKey, action });
    moveFocus(() => cancelButton.current);
  }

  return (
    <div {...props} ref={ref} className={cn("id-panel @container", className)}>
      <div className="id-row">
        <span className="id-title">
          <KeyIcon size={16} />
          {label}
        </span>
        <span className="id-note">{apiKey ? "Active" : "Inactive"}</span>
      </div>
      {apiKey && (
        <div className="id-row id-enter id-rail">
          <div className="relative grid min-w-0 flex-1 grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-1">
            <div className="row-span-2 size-14 @max-[260px]:size-10 rounded-full bg-(--id-surface) shadow-(--id-shadow)">
              <svg
                viewBox="0 0 56 56"
                aria-hidden="true"
                className="size-full"
                stroke="currentColor"
                fill="none"
              >
                <g
                  className="origin-center motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[cubic-bezier(.3,.7,.2,1)]"
                  style={{ transform: `rotate(${revealed ? 138 : confirm ? -45 : 0}deg)` }}
                >
                  {Array.from({ length: 36 }, (_, i) => i * 10).map((angle) => (
                    <path
                      key={angle}
                      d={angle % 30 ? "M28 4v2" : "M28 3v5"}
                      transform={`rotate(${angle} 28 28)`}
                      opacity={angle % 30 ? 0.25 : 0.7}
                    />
                  ))}
                  <path d="M26 9h4l-2 3z" fill="var(--id-series)" stroke="none" />
                </g>
                <g strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path
                    d="M23 27v-4a5 5 0 0 1 10 0v4"
                    className="motion-safe:transition-transform motion-safe:duration-500"
                    style={{
                      transformOrigin: "23px 27px",
                      transform: revealed ? "rotate(-52deg)" : "none",
                    }}
                  />
                  <rect x="20" y="26" width="16" height="12" rx="3" fill="var(--id-surface)" />
                  <path d="M28 31v2" />
                </g>
              </svg>
            </div>
            <code
              key={revealed ? "visible" : "masked"}
              className="id-code id-secret relative z-10 w-fit max-w-full self-end select-all [overflow-wrap:anywhere] @max-[260px]:text-[11px]"
            >
              {revealed ? apiKey : "•••• •••• ••••"}
            </code>
            <button
              type="button"
              className="id-action w-fit self-start gap-1 bg-(--id-surface) px-2 py-1 text-xs after:absolute after:inset-0"
              disabled={locked}
              aria-label={revealed ? "Hide key" : "Reveal key"}
              onClick={() => setIntent(revealed ? null : { apiKey, action: "Reveal" })}
            >
              {revealed ? <HideIcon size={16} /> : <EyeIcon size={16} />}{" "}
              {revealed ? "Hide key" : "Reveal key"}
            </button>
          </div>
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
            {status === "Copied" ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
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
            {/* Keys keep React from turning the pressed button into its own confirmation. */}
            <button
              key="cancel"
              ref={cancelButton}
              className="id-action"
              type="button"
              disabled={busy}
              onClick={() => {
                setIntent(null);
                moveFocus(() => (confirm === "Revoke" ? revokeButton : rotateButton).current);
              }}
            >
              Cancel
            </button>
            <button
              key="confirm"
              ref={confirmButton}
              className="id-solid"
              type="button"
              disabled={locked}
              onClick={(event) => {
                // The second half of a double-click is not a confirmation.
                if (event.detail > 1) cancelButton.current?.focus();
                else void change(confirm);
              }}
            >
              Confirm {confirm.toLowerCase()}
            </button>
          </>
        ) : (
          <>
            {apiKey && (
              <button
                key="revoke"
                ref={revokeButton}
                className="id-action border-0 text-(--id-danger)"
                type="button"
                disabled={locked}
                onClick={() => ask("Revoke")}
              >
                Revoke
              </button>
            )}
            <button
              key="rotate"
              ref={rotateButton}
              className="id-action"
              type="button"
              disabled={locked}
              onClick={() => (apiKey ? ask("Rotate") : void change("Rotate"))}
            >
              {apiKey ? "Rotate key" : "Create key"}
            </button>
          </>
        )}
      </div>
    </div>
  );
});
