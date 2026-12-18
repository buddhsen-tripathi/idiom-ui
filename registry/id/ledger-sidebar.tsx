"use client";
import { forwardRef, type ReactNode, useId, useState } from "react";
import { cn } from "../lib/utils";
import { Icon } from "./internal/icon";
import {
  NavigationFooter,
  type NavigationItem,
  type NavigationProps,
  NavigationRow,
  RailToggle,
  useNavigation,
} from "./internal/navigation";
import "./theme.css";
import "./ledger-sidebar.css";

export type { NavigationItem };

export type LedgerGroup = {
  id: string;
  label: string;
  items: (NavigationItem & { children?: NavigationItem[]; detail?: ReactNode })[];
};
export type LedgerSidebarProps = NavigationProps & { groups: LedgerGroup[] };

function Group({ group, nav }: { group: LedgerGroup; nav: ReturnType<typeof useNavigation> }) {
  const id = useId();
  const [open, setOpen] = useState(true);
  const hidden = !open && !nav.compact;
  return (
    <div className="id-ledger-group">
      <button
        type="button"
        className="id-nav-wide id-ledger-heading"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        disabled={nav.disabled}
      >
        {group.label} <Icon name="next" />
      </button>
      <div id={id} className="id-nav-fold" inert={hidden} aria-hidden={hidden}>
        <div>
          {group.items.map((item) => {
            const show = nav.current === item.id && !nav.compact;
            return (
              <div key={item.id}>
                <NavigationRow nav={nav} item={item} />
                {item.detail && (
                  <div className="id-nav-fold" inert={!show} aria-hidden={!show}>
                    <div>
                      <div className="id-ledger-detail">{item.detail}</div>
                    </div>
                  </div>
                )}
                {item.children?.length ? (
                  <div className="id-ledger-branch">
                    {item.children.map((child) => (
                      <NavigationRow key={child.id} nav={nav} item={child} />
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export const LedgerSidebar = forwardRef<HTMLElement, LedgerSidebarProps>(function LedgerSidebar(
  {
    label,
    mark,
    items,
    groups,
    tools,
    account,
    value,
    defaultValue,
    onValueChange,
    disabled,
    className,
    ...props
  },
  ref,
) {
  const nav = useNavigation({ value, defaultValue, onValueChange, disabled });
  return (
    <nav
      ref={ref}
      aria-label={label}
      {...props}
      data-compact={nav.compact}
      className={cn("id-nav id-ledger", className)}
    >
      <div className="id-nav-header">
        <div className="id-nav-wide id-ledger-brand">
          {mark}
          <span className="truncate">{label}</span>
        </div>
        <RailToggle nav={nav}>
          <svg
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            viewBox="0 0 24 24"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m11 7-5 5 5 5" />
            <path d="m18 7-5 5 5 5" opacity=".55" />
          </svg>
        </RailToggle>
      </div>
      {items.map((item) => (
        <NavigationRow item={item} nav={nav} key={item.id} />
      ))}
      {groups.map((group) => (
        <Group key={group.id} group={group} nav={nav} />
      ))}
      <div className="mt-auto pt-6">
        <NavigationFooter nav={nav} tools={tools} account={account} />
      </div>
    </nav>
  );
});
