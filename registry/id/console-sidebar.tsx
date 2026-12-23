"use client";
import { forwardRef, useEffect, useId, useRef, useState } from "react";
import { cn } from "../lib/utils";
import { Dropdown, type DropdownProps } from "./dropdown";
import { BellIcon } from "./icons/bell";
import { CloseIcon } from "./icons/close";
import { HomeIcon } from "./icons/home";
import { RecentIcon } from "./icons/recent";
import { SearchIcon } from "./icons/search";
import { Input } from "./input";
import {
  NavigationFooter,
  type NavigationItem,
  type NavigationProps,
  NavigationRow,
  RailToggle,
  useNavigation,
} from "./internal/navigation";
import { Tabs } from "./tabs";
import "./theme.css";
import "./console-sidebar.css";

export type { NavigationItem };

export type ConsoleUsage = {
  label: string;
  used: number;
  limit: number;
  daily?: { day: string; amount: number }[];
};

export type ConsoleSidebarProps = NavigationProps & {
  workspaces?: DropdownProps["items"];
  notifications?: { label: string; destination: string; unread?: boolean }[];
  spaces?: NavigationItem[];
  usage?: ConsoleUsage;
};

function UsageMeter({ usage, disabled }: { usage: ConsoleUsage; disabled?: boolean }) {
  const { label, used, limit, daily } = usage;
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  if (limit <= 0 || !Number.isFinite(used / limit)) return null;
  const percent = Math.round((used / limit) * 100);
  const peak = Math.max(1, ...(daily?.map((entry) => entry.amount) ?? []));
  const meter = (
    <>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth="3.5"
        aria-hidden="true"
        className="-rotate-90"
      >
        <circle cx="12" cy="12" r="9" stroke="var(--id-line)" />
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="var(--id-series)"
          pathLength="100"
          strokeDasharray="100"
          strokeDashoffset={100 - Math.min(100, Math.max(0, percent))}
          strokeLinecap="round"
          className="motion-safe:transition-[stroke-dashoffset] motion-safe:duration-500"
        />
      </svg>
      <span className="truncate">{label}</span>
      <span key={percent} className="id-change ms-auto tabular-nums">
        {percent}%
      </span>
    </>
  );
  return (
    <div className="id-console-meter id-nav-wide">
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={id}
        disabled={disabled}
        onClick={() => setExpanded(!expanded)}
      >
        {meter}
      </button>
      <div id={id} className="id-nav-fold" inert={!expanded} aria-hidden={!expanded}>
        <div>
          <div className="px-3 pb-3">
            {daily && daily.length > 0 && (
              <div className="id-console-bars" aria-hidden="true">
                {daily.map(({ amount, day }) => (
                  <span
                    key={day}
                    title={`${day} · ${amount}`}
                    style={{ height: `${Math.max(3, (amount / peak) * 100)}%` }}
                  />
                ))}
              </div>
            )}
            <div className="flex justify-between text-xs font-normal text-(--id-muted)">
              <span>
                {used} of {limit} used
              </span>
              {daily && daily.length > 0 && <span>Last {daily.length} days</span>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export const ConsoleSidebar = forwardRef<HTMLElement, ConsoleSidebarProps>(function ConsoleSidebar(
  {
    label,
    mark,
    workspaces,
    notifications,
    items,
    spaces = [],
    usage,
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
  const [view, setView] = useState("home");
  const [recent, setRecent] = useState<string[]>([]);
  const [query, setQuery] = useState<string | null>(null);
  const searchButton = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const unread = notifications?.some((note) => note.unread);
  const nav = useNavigation({
    value,
    defaultValue,
    disabled,
    onValueChange(id) {
      if (!tools?.some((tool) => tool.id === id))
        setRecent((previous) => [id, ...previous.filter((key) => key !== id)].slice(0, 7));
      onValueChange?.(id);
    },
  });
  const searching = query !== null && !nav.compact;
  useEffect(() => {
    if (searching) input.current?.focus();
  }, [searching]);
  const destinations = [...items, ...spaces];
  const history = recent.flatMap((id) => destinations.find((entry) => entry.id === id) ?? []);
  const term = query?.trim().toLowerCase() ?? "";
  const matches = [...destinations, ...(tools ?? [])].filter((entry) =>
    entry.label.toLowerCase().includes(term),
  );
  function rows(entries: NavigationItem[]) {
    return entries.map((item) => (
      <NavigationRow key={item.id} item={item} nav={searching ? searchNav : nav} />
    ));
  }
  function closeSearch() {
    setQuery(null);
    searchButton.current?.focus();
  }
  const searchNav = {
    ...nav,
    choose(id: string) {
      closeSearch();
      setView("home");
      nav.choose(id);
    },
  };
  const home = (
    <>
      {rows(items)}
      {spaces.length > 0 && (
        <div className="id-console-spaces">
          <div className="id-nav-wide px-2 pt-4 pb-1.5 text-[13px] text-(--id-muted)">Spaces</div>
          {rows(spaces)}
        </div>
      )}
    </>
  );
  const brand = (
    <span className="flex min-w-0 items-center gap-2.5 text-base font-semibold tracking-tight">
      {mark}
      <span className="truncate">{label}</span>
    </span>
  );
  return (
    <nav
      ref={ref}
      aria-label={label}
      {...props}
      data-compact={nav.compact}
      className={cn("id-nav id-console", className)}
    >
      <div className="id-nav-header">
        <div className="id-nav-wide me-auto min-w-0">
          {workspaces?.length ? (
            <Dropdown
              selected={label}
              items={workspaces}
              disabled={disabled}
              aria-label={`Workspace, ${label}`}
              className="border-0 ps-1 pe-1.5"
            >
              {brand}
            </Dropdown>
          ) : (
            brand
          )}
        </div>
        {notifications?.length ? (
          <Dropdown
            className="id-nav-wide id-console-alerts"
            aria-label={unread ? "Notifications, unread" : "Notifications"}
            disabled={disabled}
            items={notifications.map((note) => ({
              label: note.label,
              onSelect: () => nav.choose(note.destination),
            }))}
          >
            <span className="relative block">
              <BellIcon size={16} />
              {unread && (
                <span className="absolute top-0 right-0 size-2 rounded-full border border-(--id-surface) bg-red-500" />
              )}
            </span>
          </Dropdown>
        ) : null}
        <button
          type="button"
          className="id-nav-action id-nav-wide"
          ref={searchButton}
          aria-expanded={query !== null}
          aria-label={query === null ? "Search navigation" : "Close search"}
          disabled={disabled}
          onClick={() => {
            if (query !== null) closeSearch();
            else setQuery("");
          }}
        >
          {query === null ? <SearchIcon size={16} /> : <CloseIcon size={16} />}
        </button>
        <RailToggle nav={nav} />
      </div>
      {nav.compact ? (
        home
      ) : searching ? (
        <div>
          <Input
            ref={input}
            type="search"
            aria-label="Find a destination"
            placeholder="Search pages and spaces"
            value={query ?? ""}
            disabled={disabled}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing) return;
              if (e.key === "Enter") {
                e.preventDefault();
                results.current?.querySelector<HTMLElement>(".id-nav-row")?.click();
              }
              if (e.key === "Escape") {
                e.preventDefault();
                closeSearch();
              }
            }}
          />
          <div ref={results} className="mt-3">
            {matches.length ? (
              rows(matches)
            ) : (
              <p className="id-note p-2" role="status">
                No matches
              </p>
            )}
          </div>
        </div>
      ) : (
        <Tabs
          label="Navigation views"
          value={view}
          onValueChange={setView}
          className="id-console-tabs"
          items={[
            {
              id: "home",
              disabled,
              label: (
                <span>
                  <HomeIcon size={16} /> Home
                </span>
              ),
              content: home,
            },
            {
              id: "recent",
              disabled,
              label: (
                <span>
                  <RecentIcon size={16} /> Recent
                </span>
              ),
              content: history.length ? (
                rows(history)
              ) : (
                <p className="id-note p-2">Open a page to see it here.</p>
              ),
            },
          ]}
        />
      )}
      <div className="mt-auto pt-6">
        {usage && <UsageMeter usage={usage} disabled={disabled} />}
        <NavigationFooter nav={nav} tools={searching ? undefined : tools} account={account} />
      </div>
    </nav>
  );
});
