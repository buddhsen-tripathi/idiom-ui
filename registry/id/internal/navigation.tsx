"use client";
import { type ComponentPropsWithoutRef, type ReactNode, useState } from "react";
import { Dropdown, type DropdownProps } from "../dropdown";
import { PanelIcon } from "../icons/panel";
import "./navigation.css";

export type NavigationItem = {
  id: string;
  label: string;
  icon: ReactNode;
  badge?: ReactNode;
  href?: string;
};

export type NavigationProps = Omit<ComponentPropsWithoutRef<"nav">, "defaultValue"> & {
  label: string;
  mark?: ReactNode;
  items: NavigationItem[];
  tools?: NavigationItem[];
  account?: {
    name: string;
    detail: string;
    avatar: ReactNode;
    menu: DropdownProps["items"];
  };
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
};

export function useNavigation({
  value,
  defaultValue,
  onValueChange,
  disabled,
}: Pick<NavigationProps, "value" | "defaultValue" | "onValueChange" | "disabled">) {
  const [local, setLocal] = useState(defaultValue);
  const [compact, setCompact] = useState(false);
  const current = value ?? local;
  function choose(id: string) {
    if (disabled || current === id) return;
    if (value === undefined) setLocal(id);
    onValueChange?.(id);
  }
  return { current, compact, setCompact, choose, disabled };
}

type Navigation = ReturnType<typeof useNavigation>;

export function NavigationRow({ item, nav }: { item: NavigationItem; nav: Navigation }) {
  const active = nav.current === item.id;
  const props = {
    className: "id-nav-row",
    title: nav.compact ? item.label : undefined,
    children: (
      <>
        <span aria-hidden="true" className="id-nav-symbol">
          {item.icon}
        </span>
        <span className="id-nav-text truncate">{item.label}</span>
        {item.badge != null && (
          <>
            {" "}
            <span className="id-nav-badge">{item.badge}</span>
          </>
        )}
      </>
    ),
  };
  if (item.href && !nav.disabled) {
    return (
      <a
        {...props}
        href={item.href}
        aria-current={active ? "page" : undefined}
        onClick={(event) => {
          if (
            !event.defaultPrevented &&
            !event.metaKey &&
            !event.ctrlKey &&
            !event.shiftKey &&
            !event.altKey
          )
            nav.choose(item.id);
        }}
      />
    );
  }
  return (
    <button
      {...props}
      type="button"
      aria-current={active || undefined}
      disabled={nav.disabled}
      onClick={() => nav.choose(item.id)}
    />
  );
}

export function RailToggle({ nav, children }: { nav: Navigation; children?: ReactNode }) {
  return (
    <button
      type="button"
      className="id-nav-action"
      disabled={nav.disabled}
      aria-label={nav.compact ? "Expand navigation" : "Collapse navigation"}
      aria-expanded={!nav.compact}
      onClick={() => nav.setCompact(!nav.compact)}
    >
      {children ?? <PanelIcon size={16} />}
    </button>
  );
}

export function NavigationFooter({
  tools,
  account,
  nav,
}: Pick<NavigationProps, "tools" | "account"> & { nav: Navigation }) {
  return (
    <>
      {tools?.map((item) => (
        <NavigationRow key={item.id} item={item} nav={nav} />
      ))}
      {account && (
        <Dropdown
          className="id-nav-account"
          disabled={nav.disabled}
          items={account.menu}
          selected={account.name}
        >
          <span className="flex min-w-0 items-center gap-2.5 text-start">
            <span className="size-8 shrink-0 overflow-hidden rounded-[9px]" aria-hidden="true">
              {account.avatar}
            </span>
            <span className="id-nav-text grid min-w-0">
              <span className="truncate font-semibold">
                <span className="sr-only">Account, </span>
                {account.name}
              </span>{" "}
              <span className="truncate text-xs font-normal text-(--id-muted)">
                {account.detail}
              </span>
            </span>
          </span>
        </Dropdown>
      )}
    </>
  );
}
