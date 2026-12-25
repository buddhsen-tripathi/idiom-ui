"use client";
import { type ComponentPropsWithoutRef, forwardRef, useRef, useState } from "react";
import { cn } from "../lib/utils";
import { Dropdown } from "./dropdown";
import { LockIcon } from "./icons/lock";
import { PeopleIcon } from "./icons/people";
import { useFocusFallback } from "./internal/focus";
import "./theme.css";

export type Member = { id: string; name: string; email: string; role: string; locked?: boolean };
export type RoleChange = { id: string; role: string };
export type MemberAccessProps = Omit<ComponentPropsWithoutRef<"div">, "onSave"> & {
  members: Member[];
  roles: string[];
  permissions?: Record<string, readonly string[]>;
  onSave: (changes: RoleChange[]) => void | Promise<void>;
  disabled?: boolean;
};

type Access = { added: string[]; removed: string[] };

export const MemberAccess = forwardRef<HTMLDivElement, MemberAccessProps>(function MemberAccess(
  { members, roles, permissions, onSave, disabled, className, ...props },
  ref,
) {
  const [draft, setDraft] = useState<Map<string, string>>(new Map());
  const [state, setState] = useState<"idle" | "saving" | "saved" | "failed">("idle");
  // Keep the last description while its row folds shut.
  const [closing, setClosing] = useState<Map<string, Access>>(new Map());
  const triggers = useRef(new Map<string, HTMLButtonElement>());
  const saveButton = useRef<HTMLButtonElement>(null);
  const moveFocus = useFocusFallback();
  const busy = state === "saving";
  const changes = new Map<string, string>();
  for (const member of members) {
    const role = draft.get(member.id);
    if (!member.locked && role && roles.includes(role) && role !== member.role)
      changes.set(member.id, role);
  }
  function compare(from: string, to: string): Access {
    const before = permissions?.[from];
    const after = permissions?.[to];
    if (!before || !after) return { added: [], removed: [] };
    return {
      added: after.filter((permission) => !before.includes(permission)),
      removed: before.filter((permission) => !after.includes(permission)),
    };
  }
  function finish(next: "idle" | "saved") {
    const [edited] = changes.keys();
    setClosing(
      new Map(
        members.map((member) => [
          member.id,
          compare(member.role, changes.get(member.id) ?? member.role),
        ]),
      ),
    );
    setDraft(new Map());
    setState(next);
    // Save and Discard are disabled again, so return to the first role that was edited.
    moveFocus(() => (edited === undefined ? null : triggers.current.get(edited)));
  }
  async function save() {
    if (disabled || busy || !changes.size) return;
    setState("saving");
    try {
      await onSave(Array.from(changes, ([id, role]) => ({ id, role })));
      finish("saved");
    } catch {
      setState("failed");
      moveFocus(() => saveButton.current);
    }
  }
  return (
    <div ref={ref} className={cn("id-panel", className)} {...props}>
      <div className="id-row">
        <strong className="id-title">
          <PeopleIcon size={16} />
          Project access
        </strong>
        <span className="id-note">
          {members.length} {members.length === 1 ? "member" : "members"}
        </span>
      </div>
      <ul className="grid divide-y divide-(--id-line) border-y border-(--id-line)">
        {members.map((member) => {
          const change = changes.get(member.id);
          const selected = change ?? member.role;
          const access = compare(member.role, selected);
          const open = access.added.length > 0 || access.removed.length > 0;
          const { added, removed } = open ? access : (closing.get(member.id) ?? access);
          return (
            <li className="id-row py-3" key={member.id}>
              <span
                aria-hidden="true"
                className="relative grid size-8 place-items-center rounded-full bg-(--id-subtle) text-xs font-semibold"
              >
                <svg
                  width="38"
                  height="38"
                  viewBox="0 0 38 38"
                  className="absolute -rotate-90"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="19"
                    cy="19"
                    r="18"
                    stroke="var(--id-series)"
                    pathLength="100"
                    strokeDasharray="100"
                    strokeDashoffset={change ? 0 : 100}
                    className="motion-safe:transition-[stroke-dashoffset] motion-safe:duration-500"
                    strokeWidth="1.5"
                  />
                </svg>
                {member.name
                  .trim()
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((s) => s[0])
                  .join("")
                  .toUpperCase()}
              </span>
              <div className="min-w-0 flex-[1_1_7rem]">
                <div className="text-[13px] font-semibold">{member.name}</div>
                <div className="grid grid-cols-1 text-xs">
                  <span
                    aria-hidden={!!change}
                    className={cn(
                      "id-note col-start-1 row-start-1 motion-safe:transition-[opacity,translate,filter] motion-safe:duration-300",
                      change && "-translate-y-2 opacity-0 blur-xs",
                    )}
                  >
                    {member.email}
                  </span>
                  <span
                    className={cn(
                      "col-start-1 row-start-1 text-(--id-link) motion-safe:transition-[opacity,translate] motion-safe:duration-300",
                      !change && "translate-y-2 opacity-0",
                    )}
                    aria-hidden={!change}
                  >
                    {change && (
                      <>
                        {member.role} → <strong>{selected}</strong>
                      </>
                    )}
                  </span>
                </div>
              </div>
              {member.locked ? (
                <span className="id-note ml-auto flex items-center gap-1 px-2">
                  <LockIcon size={16} />
                  {member.role}
                </span>
              ) : (
                <Dropdown
                  ref={(node) => {
                    if (node) triggers.current.set(member.id, node);
                    else triggers.current.delete(member.id);
                  }}
                  aria-label={`Role for ${member.name}: ${selected}`}
                  disabled={disabled || busy}
                  className={cn("ml-auto max-w-full", change && "border-(--id-focus)")}
                  selected={selected}
                  items={roles.map((role) => ({
                    label: role,
                    onSelect: () => {
                      if (open) setClosing((prev) => new Map(prev).set(member.id, access));
                      setDraft((prev) => new Map(prev).set(member.id, role));
                      setState("idle");
                    },
                  }))}
                />
              )}
              {permissions && !member.locked && (
                <div
                  className="id-fold w-full [--id-panel-gap:8px]"
                  inert={!open}
                  aria-live="polite"
                >
                  {(added.length > 0 || removed.length > 0) && (
                    <div className="id-rail id-saved-text grid gap-1 text-xs">
                      {!!added.length && (
                        <span className="text-(--id-success)">
                          Gains access to {added.join(", ")}
                        </span>
                      )}
                      {!!removed.length && (
                        <span className="text-(--id-danger)">
                          Loses access to {removed.join(", ")}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
      {state === "failed" && <div role="alert">Could not save access. Try again.</div>}
      <div className="id-row">
        <span role="status" className="id-note mr-auto">
          {state === "saved" ? "Saved" : changes.size ? `${changes.size} edited` : ""}
        </span>
        <button
          type="button"
          className="id-action"
          disabled={disabled || busy || !changes.size}
          onClick={() => finish("idle")}
        >
          Discard
        </button>
        <button
          ref={saveButton}
          type="button"
          className="id-solid"
          disabled={disabled || busy || !changes.size}
          onClick={save}
        >
          {busy ? "Saving…" : "Save"}
        </button>
      </div>
    </div>
  );
});
