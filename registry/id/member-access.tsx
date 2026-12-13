"use client";
import { type ComponentPropsWithoutRef, forwardRef, useState } from "react";
import { cn } from "../lib/utils";
import { Dropdown } from "./dropdown";
import { Icon } from "./internal/icon";
import "./theme.css";

export type Member = { id: string; name: string; email: string; role: string; locked?: boolean };
export type RoleChange = { id: string; role: string };
export type MemberAccessProps = Omit<ComponentPropsWithoutRef<"div">, "onSave"> & {
  members: Member[];
  roles: string[];
  onSave: (changes: RoleChange[]) => void | Promise<void>;
  disabled?: boolean;
};

export const MemberAccess = forwardRef<HTMLDivElement, MemberAccessProps>(function MemberAccess(
  { members, roles, onSave, disabled, className, ...props },
  ref,
) {
  const [draft, setDraft] = useState<Map<string, string>>(new Map());
  const [state, setState] = useState<"idle" | "saving" | "saved" | "failed">("idle");
  const busy = state === "saving";
  const changes = new Map<string, string>();
  for (const member of members) {
    const role = draft.get(member.id);
    if (!member.locked && role && roles.includes(role) && role !== member.role)
      changes.set(member.id, role);
  }
  function reset() {
    setDraft(new Map());
    setState("idle");
  }
  async function save() {
    if (disabled || busy || !changes.size) return;
    setState("saving");
    try {
      await onSave(Array.from(changes, ([id, role]) => ({ id, role })));
      setDraft(new Map());
      setState("saved");
    } catch {
      setState("failed");
    }
  }
  return (
    <div ref={ref} className={cn("id-panel", className)} {...props}>
      <div className="id-row">
        <strong className="id-title">
          <Icon name="people" />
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
          return (
            <li className="id-row py-3" key={member.id}>
              <span
                aria-hidden="true"
                className="grid size-8 place-items-center rounded-full bg-(--id-subtle) text-xs font-semibold"
              >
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
                <div className="id-note">{member.email}</div>
              </div>
              {member.locked ? (
                <span className="id-note ml-auto flex items-center gap-1 px-2">
                  <Icon name="lock" />
                  {member.role}
                </span>
              ) : (
                <Dropdown
                  aria-label={`Role for ${member.name}: ${selected}`}
                  disabled={disabled || busy}
                  className={cn("ml-auto max-w-full", change && "border-(--id-focus)")}
                  selected={selected}
                  items={roles.map((role) => ({
                    label: role,
                    onSelect: () => {
                      setDraft((prev) => new Map(prev).set(member.id, role));
                      setState("idle");
                    },
                  }))}
                />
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
          onClick={reset}
        >
          Discard
        </button>
        <button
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
