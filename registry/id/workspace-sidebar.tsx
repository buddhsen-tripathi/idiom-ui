"use client";
import { type ComponentPropsWithoutRef, forwardRef, type ReactNode, useId, useState } from "react";
import { cn } from "../lib/utils";
import { NextIcon } from "./icons/next";
import { PanelIcon } from "./icons/panel";
import "./theme.css";
import "./workspace-sidebar.css";

export type SidebarItem = {
  id: string;
  label: string;
  icon: ReactNode;
  count?: number;
  href?: string;
  preview?: ReactNode;
};

export type SidebarSection = {
  id: string;
  label: string;
  icon: ReactNode;
  items: SidebarItem[];
  group?: { label: string; items: SidebarItem[] };
};

export type WorkspaceSidebarProps = Omit<ComponentPropsWithoutRef<"nav">, "defaultValue"> & {
  label: string;
  sections: SidebarSection[];
  mark?: ReactNode;
  defaultValue?: string;
  value?: string;
  onValueChange?: (id: string) => void;
  disabled?: boolean;
};

function pages(section: SidebarSection) {
  return [...section.items, ...(section.group?.items ?? [])];
}

export const WorkspaceSidebar = forwardRef<HTMLElement, WorkspaceSidebarProps>(
  function WorkspaceSidebar(
    { label, sections, mark, defaultValue, value, onValueChange, disabled, className, ...props },
    ref,
  ) {
    const panelId = useId();
    const [collapsed, setCollapsed] = useState(false);
    const [local, setLocal] = useState(defaultValue);
    const [lastPage, setLastPage] = useState<Record<string, string>>({});
    const [folded, setFolded] = useState<Set<string>>(() => new Set());
    const current = value ?? local;
    const available = sections.filter(
      (section) => section.items.length || section.group?.items.length,
    );
    const section =
      available.find((entry) => pages(entry).some((item) => item.id === current)) ?? available[0];
    if (!section) return null;
    const sectionId = section.id;
    const items = pages(section);
    const selected = items.find((item) => item.id === current) ?? items[0];
    const closed = folded.has(sectionId);

    function choose(id: string) {
      if (id === selected?.id) return;
      if (value === undefined) setLocal(id);
      onValueChange?.(id);
    }

    function row(item: SidebarItem) {
      const active = selected?.id === item.id;
      const contents = (
        <>
          <span className="id-side-icon" aria-hidden="true">
            {item.icon}
          </span>
          <span className="truncate">{item.label}</span>{" "}
          {item.count !== undefined && <span className="id-side-count">{item.count}</span>}
        </>
      );
      if (item.href) {
        return (
          <a
            key={item.id}
            className="id-side-row"
            href={disabled ? undefined : item.href}
            aria-disabled={disabled}
            aria-current={active ? "page" : undefined}
            onClick={(event) => {
              if (!disabled && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey)
                choose(item.id);
            }}
          >
            {contents}
          </a>
        );
      }
      return (
        <button
          key={item.id}
          type="button"
          className="id-side-row"
          aria-current={active ? "true" : undefined}
          disabled={disabled}
          onClick={() => choose(item.id)}
        >
          {contents}
        </button>
      );
    }

    return (
      <nav
        ref={ref}
        aria-label={label}
        {...props}
        data-collapsed={collapsed}
        className={cn("id-sidebar", className)}
      >
        <div className="id-side-rail">
          {mark && (
            <div aria-hidden="true" className="id-side-mark">
              {mark}
            </div>
          )}
          <div className="relative grid gap-[4px]">
            <span
              aria-hidden="true"
              className="id-side-marker"
              style={{ transform: `translateY(${available.indexOf(section) * 40}px)` }}
            />
            {available.map((entry) => (
              <button
                key={entry.id}
                type="button"
                aria-label={entry.label}
                aria-pressed={entry === section}
                aria-controls={panelId}
                disabled={disabled}
                onClick={() => {
                  setCollapsed(false);
                  const targets = pages(entry);
                  const target =
                    targets.find((item) => item.id === lastPage[entry.id]) ?? targets[0];
                  if (entry === section || !target) return;
                  if (selected)
                    setLastPage((previous) => ({ ...previous, [sectionId]: selected.id }));
                  choose(target.id);
                }}
              >
                {entry.icon}
                <span aria-hidden="true" className="id-side-tip">
                  {entry.label}
                </span>
              </button>
            ))}
          </div>
          <button
            type="button"
            disabled={disabled}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-controls={panelId}
            aria-expanded={!collapsed}
            className="mt-auto"
            onClick={() => setCollapsed(!collapsed)}
          >
            <PanelIcon size={16} />
          </button>
        </div>
        <div id={panelId} inert={collapsed} aria-hidden={collapsed} className="id-side-panel">
          <div className="id-side-body" key={sectionId}>
            <div className="id-side-title">{section.label}</div>
            {section.items.map(row)}
            {section.group && (
              <>
                <button
                  className="id-side-group"
                  type="button"
                  disabled={disabled}
                  aria-expanded={!closed}
                  aria-controls={`${panelId}-group`}
                  onClick={() => {
                    const next = new Set(folded);
                    if (closed) next.delete(sectionId);
                    else next.add(sectionId);
                    setFolded(next);
                  }}
                >
                  {section.group.label}
                  <NextIcon size={16} />
                </button>
                <div
                  id={`${panelId}-group`}
                  className="id-side-fold"
                  inert={closed}
                  aria-hidden={closed}
                >
                  <div>{section.group.items.map(row)}</div>
                </div>
              </>
            )}
            {selected?.preview && (
              <div className="id-side-preview" aria-live="polite">
                {selected.preview}
              </div>
            )}
          </div>
        </div>
      </nav>
    );
  },
);
