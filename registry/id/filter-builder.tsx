"use client";
import { type ComponentPropsWithoutRef, type CSSProperties, forwardRef, useRef } from "react";
import { cn } from "../lib/utils";
import { Dropdown } from "./dropdown";
import { CloseIcon } from "./icons/close";
import { FilterIcon } from "./icons/filter";
import { PlusIcon } from "./icons/plus";
import { useFocusFallback } from "./internal/focus";
import "./theme.css";

export type Filter = { field: string; operator: "is" | "is not"; value: string };
export type FilterBuilderProps = Omit<ComponentPropsWithoutRef<"div">, "onChange"> & {
  matches?: { label: string; included: boolean }[];
  fields: Record<string, readonly string[]>;
  value: Filter[];
  onValueChange: (rules: Filter[]) => void;
  disabled?: boolean;
};
export const FilterBuilder = forwardRef<HTMLDivElement, FilterBuilderProps>(function FilterBuilder(
  { fields, matches, value, onValueChange, disabled, children, className, ...props },
  ref,
) {
  const names = Object.keys(fields).filter((name) => fields[name]?.length);
  const first = names[0];
  const addButton = useRef<HTMLButtonElement>(null);
  const removeButtons = useRef<(HTMLButtonElement | null)[]>([]);
  const moveFocus = useFocusFallback();
  function change(index: number, next: Filter) {
    onValueChange(value.map((rule, i) => (i === index ? next : rule)));
  }
  return (
    <div {...props} ref={ref} className={cn("id-panel @container", className)}>
      <div className="id-row">
        <span className="id-title">
          <FilterIcon size={16} />
          Match all
        </span>
        <button
          ref={addButton}
          className="id-action"
          disabled={disabled || !first}
          type="button"
          onClick={() => {
            if (first)
              onValueChange([
                ...value,
                { field: first, operator: "is", value: fields[first]?.[0] ?? "" },
              ]);
          }}
        >
          <PlusIcon size={16} />
          Add filter
        </button>
      </div>
      {!value.length && <span className="id-note">Showing all results</span>}
      {value.map((rule, index) => (
        <div
          // biome-ignore lint/suspicious/noArrayIndexKey: fully controlled rows have editable, non-unique values and no local state
          key={index}
          className="id-row id-enter flex-nowrap gap-1 @max-[300px]:grid @max-[300px]:grid-cols-[1fr_1fr_auto]"
        >
          <Dropdown
            className="flex-1 px-2 @max-[300px]:col-span-2"
            aria-label={`Field ${index + 1}, ${rule.field}`}
            disabled={disabled}
            selected={rule.field}
            items={names.map((field) => ({
              label: field,
              onSelect: () => {
                if (rule.field !== field)
                  change(index, { ...rule, field, value: fields[field]?.[0] ?? "" });
              },
            }))}
          />
          <Dropdown
            className="border-0 bg-transparent px-1 @max-[300px]:row-start-2"
            aria-label={`Operator ${index + 1}, ${rule.operator}`}
            disabled={disabled}
            selected={rule.operator}
            items={(["is", "is not"] as const).map((operator) => ({
              label: operator,
              onSelect: () => change(index, { ...rule, operator }),
            }))}
          />
          <Dropdown
            className="flex-1 px-2 @max-[300px]:col-span-2 @max-[300px]:row-start-2"
            aria-label={`Value ${index + 1}, ${rule.value}`}
            disabled={disabled}
            selected={rule.value}
            items={(fields[rule.field] ?? []).map((next) => ({
              label: next,
              onSelect: () => change(index, { ...rule, value: next }),
            }))}
          />
          <button
            ref={(node) => {
              removeButtons.current[index] = node;
            }}
            type="button"
            disabled={disabled}
            className="id-action border-0 px-1 @max-[300px]:col-start-3 @max-[300px]:row-start-1"
            aria-label={`Remove filter ${index + 1}`}
            onClick={() => {
              moveFocus(
                () =>
                  removeButtons.current[index] ??
                  removeButtons.current[index - 1] ??
                  addButton.current,
              );
              onValueChange(value.filter((_, i) => i !== index));
            }}
          >
            <CloseIcon size={16} />
          </button>
        </div>
      ))}
      {!!matches?.length && (
        <div className="id-rail grid gap-1.5 text-xs">
          <div className="id-row justify-between">
            <span>Matches</span>
            <span className="id-note tabular-nums">
              {matches.filter((item) => item.included).length} / {matches.length}
            </span>
          </div>
          <div aria-hidden="true" className="relative h-16">
            <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-(--id-control)" />
            {matches.map(({ label, included }, i) => (
              <span
                key={label}
                style={
                  {
                    left: `${(100 * i) / matches.length}%`,
                    width: `${100 / matches.length}%`,
                    "--id-delay": `${Math.min(i, 8) * 28}ms`,
                  } as CSSProperties
                }
                className={cn(
                  "absolute px-0.5 motion-safe:delay-(--id-delay) motion-safe:transition-[top,color,opacity] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(.16,.75,.25,1)]",
                  included ? "top-0 text-(--id-link)" : "top-9 text-(--id-muted)",
                )}
              >
                <span
                  className={cn(
                    "block truncate rounded-(--id-radius) py-1.5 text-center text-[11px] font-medium motion-safe:transition-colors",
                    included && "bg-(--id-surface) shadow-(--id-shadow)",
                  )}
                >
                  {label}
                </span>
              </span>
            ))}
          </div>
          <span className="id-note">Excluded</span>
          <span className="sr-only" aria-live="polite">
            {matches
              .filter((item) => item.included)
              .map((item) => item.label)
              .join(" · ") || "No matches"}
          </span>
        </div>
      )}
      {children}
    </div>
  );
});
