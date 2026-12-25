"use client";
import { type ComponentPropsWithoutRef, forwardRef, useRef, useState } from "react";
import { cn } from "../lib/utils";
import { Dropdown } from "./dropdown";
import { CloseIcon } from "./icons/close";
import { EyeIcon } from "./icons/eye";
import { HideIcon } from "./icons/hide";
import { PlusIcon } from "./icons/plus";
import { VariableIcon } from "./icons/variable";
import { useFocusFallback } from "./internal/focus";
import "./theme.css";

export type Variable = { name: string; value: string };
export type EnvironmentEditorProps = ComponentPropsWithoutRef<"div"> & {
  variables: Variable[];
  environment: string;
  environments?: readonly string[];
  onEnvironmentChange?: (next: string) => void;
  onSave: (variables: Variable[]) => void | Promise<void>;
  disabled?: boolean;
};

/** Read .env lines: `export`, matching quotes and trailing comments are syntax, not values. */
function parseVariables(text: string): Variable[] | string {
  const found = new Map<string, string>();
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim() || line.trimStart().startsWith("#")) continue;
    const index = line.indexOf("=");
    const name = line
      .slice(0, Math.max(index, 0))
      .trim()
      .replace(/^export\s+/, "");
    if (!name) return "Use one NAME=value pair per line.";
    const raw = line.slice(index + 1).trim();
    const quoted = raw.match(/^(["'`])(.*?)\1\s*(?:#.*)?$/);
    if (!quoted && /^["'`]/.test(raw)) return `Close the quote around ${name}.`;
    found.set(name, quoted?.[2] ?? raw.replace(/\s+#.*$|^#\s.*$/, ""));
  }
  if (!found.size) return "Enter at least one variable.";
  return Array.from(found, ([name, value]) => ({ name, value }));
}

export const EnvironmentEditor = forwardRef<HTMLDivElement, EnvironmentEditorProps>(
  function EnvironmentEditor(
    {
      variables,
      environment,
      environments,
      onEnvironmentChange,
      onSave,
      disabled,
      className,
      ...props
    },
    ref,
  ) {
    const [draft, setDraft] = useState<Variable[] | null>(null);
    const [paste, setPaste] = useState<string | null>(null);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const [show, setShow] = useState(false);
    const addButton = useRef<HTMLButtonElement>(null);
    const pasteButton = useRef<HTMLButtonElement>(null);
    const pasteField = useRef<HTMLTextAreaElement>(null);
    const saveButton = useRef<HTMLButtonElement>(null);
    const removeButtons = useRef<(HTMLButtonElement | null)[]>([]);
    const moveFocus = useFocusFallback();
    const rowCount =
      paste?.split(/\r?\n/).filter((line) => line.trim() && !line.trimStart().startsWith("#"))
        .length ?? 0;
    const rows = draft ?? variables;
    const locked = busy || disabled;
    function update(next: Variable[]) {
      setError("");
      setDraft(next);
    }
    function reset() {
      setError("");
      setPaste(null);
      setDraft(null);
      setShow(false);
      moveFocus(() => addButton.current);
    }
    function importRows() {
      if (!paste) return;
      const parsed = parseVariables(paste);
      if (typeof parsed === "string") {
        setError(parsed);
        return;
      }
      const pasted = new Map(parsed.map(({ name, value }) => [name, value]));
      const existing = new Set(rows.map((row) => row.name));
      update([
        ...rows.map((row) => ({ ...row, value: pasted.get(row.name) ?? row.value })),
        ...parsed.filter(({ name }) => !existing.has(name)),
      ]);
      setPaste(null);
      moveFocus(() => pasteButton.current);
    }
    async function save() {
      if (locked) return;
      const seen = new Set<string>();
      for (const { name } of rows) {
        if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(name)) {
          setError("Use letters, numbers and underscores. Start with a letter or underscore.");
          return;
        }
        if (seen.has(name)) {
          setError("Each variable needs a unique name.");
          return;
        }
        seen.add(name);
      }
      setBusy(true);
      setError("");
      try {
        await onSave(rows);
        reset();
      } catch {
        setError("Changes couldn’t be saved. Try again.");
        moveFocus(() => saveButton.current);
      } finally {
        setBusy(false);
      }
    }
    return (
      <div {...props} ref={ref} className={cn("id-panel", className)}>
        <div className="id-row">
          <span className="id-title">
            <VariableIcon size={16} />
            {environments && onEnvironmentChange ? (
              <Dropdown
                className="border-0 px-1"
                selected={environment}
                aria-label={`Environment, ${environment}`}
                disabled={locked || draft !== null || paste !== null}
                items={environments.map((label) => ({
                  label,
                  onSelect: () => onEnvironmentChange(label),
                }))}
              />
            ) : (
              environment
            )}
          </span>
          <button
            type="button"
            className="id-action border-0"
            disabled={locked}
            onClick={() => setShow(!show)}
          >
            {show ? <HideIcon size={16} /> : <EyeIcon size={16} />}
            {show ? "Hide" : "Reveal"}
          </button>
        </div>
        {!rows.length && <span className="id-note">No variables yet.</span>}
        {rows.map((row, index) => (
          <div
            // biome-ignore lint/suspicious/noArrayIndexKey: fully controlled rows have editable, non-unique values and no local state
            key={index}
            data-added={index >= variables.length || undefined}
            style={{
              animationDelay: `${Math.min(index >= variables.length ? index - variables.length : index, 8) * 45}ms`,
            }}
            className="id-variable grid grid-cols-[1fr_1fr_auto] items-center gap-1"
          >
            {(["name", "value"] as const).map((field) => (
              <input
                key={field === "value" && show && !disabled ? "revealed" : field}
                className={cn(
                  "id-field id-code",
                  field === "value" && show && !disabled && "id-secret",
                )}
                aria-label={`Variable ${field} ${index + 1}`}
                autoComplete="off"
                type={field === "name" || (show && !disabled) ? "text" : "password"}
                spellCheck={false}
                disabled={locked}
                placeholder={field === "name" ? "NAME" : "Value"}
                value={row[field]}
                onChange={(event) =>
                  update(
                    rows.map((item, i) =>
                      i === index ? { ...item, [field]: event.target.value } : item,
                    ),
                  )
                }
              />
            ))}
            <button
              type="button"
              className="id-action border-0 px-1"
              aria-label={`Remove ${row.name || `variable ${index + 1}`}`}
              disabled={locked}
              ref={(node) => {
                removeButtons.current[index] = node;
              }}
              onClick={() => {
                moveFocus(
                  () =>
                    removeButtons.current[index] ??
                    removeButtons.current[index - 1] ??
                    addButton.current,
                );
                update(rows.filter((_, i) => i !== index));
              }}
            >
              <CloseIcon size={16} />
            </button>
          </div>
        ))}
        {paste === null ? (
          <div className="id-row">
            <button
              ref={addButton}
              type="button"
              className="id-action"
              disabled={locked}
              onClick={() => update([...rows, { name: "", value: "" }])}
            >
              <PlusIcon size={16} />
              Add variable
            </button>
            <button
              ref={pasteButton}
              className="id-action border-0"
              type="button"
              disabled={locked}
              onClick={() => {
                setPaste("");
                setError("");
                moveFocus(() => pasteField.current);
              }}
            >
              Bulk paste
            </button>
          </div>
        ) : (
          <>
            <div className="id-row justify-between text-xs text-(--id-muted)">
              <span>
                {rowCount} {rowCount === 1 ? "variable" : "variables"}
              </span>
              <div aria-hidden="true" className="flex items-center gap-1">
                {Array.from({ length: 12 }, (_, i) => i).map((i) => (
                  <span
                    key={i}
                    className={cn(
                      "h-3 w-1 rounded-full motion-safe:transition-[transform,background-color] motion-safe:duration-300",
                      i < rowCount ? "bg-(--id-series)" : "scale-y-[.3] bg-(--id-control)",
                    )}
                  />
                ))}
              </div>
            </div>
            <textarea
              ref={pasteField}
              className="id-field id-code id-enter"
              aria-label="Paste variables"
              placeholder="NAME=value"
              value={paste}
              disabled={locked}
              onChange={(event) => setPaste(event.target.value)}
            />
            <div className="id-row">
              <button
                className="id-solid"
                type="button"
                disabled={locked || !paste.trim()}
                onClick={importRows}
              >
                Add rows
              </button>
              <button
                className="id-action"
                type="button"
                onClick={() => {
                  setPaste(null);
                  setError("");
                  moveFocus(() => pasteButton.current);
                }}
              >
                Cancel
              </button>
            </div>
          </>
        )}
        {error && <p role="alert">{error}</p>}
        {draft && paste === null && (
          <div className="id-enter id-row justify-end border-t border-(--id-line) pt-3">
            <button className="id-action" type="button" disabled={busy} onClick={reset}>
              Discard
            </button>
            <button
              ref={saveButton}
              className="id-solid"
              type="button"
              disabled={locked}
              onClick={save}
            >
              {busy ? "Saving…" : "Save changes"}
            </button>
          </div>
        )}
      </div>
    );
  },
);
