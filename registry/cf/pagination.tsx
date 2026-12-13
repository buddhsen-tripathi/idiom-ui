"use client";
import { type ComponentPropsWithoutRef, forwardRef, useState } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type PaginationProps = ComponentPropsWithoutRef<"nav"> & {
  page?: number;
  defaultPage?: number;
  pages: number;
  onPageChange?: (page: number) => void;
};

export const Pagination = forwardRef<HTMLElement, PaginationProps>(function Pagination(
  { className, page, defaultPage = 1, pages, onPageChange, ...props },
  ref,
) {
  const [local, setLocal] = useState(defaultPage);
  const [draft, setDraft] = useState<string | null>(null);
  const last = Number.isFinite(pages) ? Math.max(1, Math.floor(pages)) : 1;
  function clamp(value: number) {
    return Number.isNaN(value) ? 1 : Math.min(last, Math.max(1, Math.floor(value)));
  }
  const current = clamp(page ?? local);
  function change(next: number) {
    if (next === current) return;
    if (page === undefined) setLocal(next);
    onPageChange?.(next);
  }
  function commit() {
    if (draft === null) return;
    setDraft(null);
    if (draft) change(clamp(Number(draft)));
  }
  function jump(label: string, target: number, backwards: boolean, end = false) {
    return (
      <button
        type="button"
        className="cf-focus grid size-8 shrink-0 cursor-pointer place-items-center rounded-(--cf-radius) hover:enabled:bg-(--cf-highlight) disabled:cursor-not-allowed disabled:opacity-40"
        disabled={backwards ? current === 1 : current === last}
        aria-label={label}
        onClick={() => change(target)}
      >
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className={backwards ? "rotate-180" : undefined}
        >
          <path d={end ? "m4 3 5 5-5 5M12 3v10" : "m6 3 5 5-5 5"} />
        </svg>
      </button>
    );
  }
  return (
    <nav
      ref={ref}
      aria-label="Pagination"
      className={cn(
        "flex flex-wrap items-center justify-center gap-0.5 text-sm tabular-nums text-(--cf-fg)",
        className,
      )}
      {...props}
    >
      {jump("First page", 1, true, true)}
      {jump("Previous page", current - 1, true)}
      <input
        aria-label="Page number"
        inputMode="numeric"
        className="cf-control min-h-8 w-11 px-1 py-1 text-center"
        value={draft ?? String(current)}
        onFocus={(event) => event.currentTarget.select()}
        onChange={(event) => {
          if (/^\d*$/.test(event.target.value)) setDraft(event.target.value);
        }}
        onBlur={commit}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            commit();
          } else if (event.key === "Escape") {
            setDraft(null);
          }
        }}
      />
      <span className="mx-1" aria-live="polite">
        <span className="sr-only">Page {current} </span>of {last}
      </span>
      {jump("Next page", current + 1, false)}
      {jump("Last page", last, false, true)}
    </nav>
  );
});
