"use client";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import { Dropdown } from "./dropdown";
import { Icon } from "./internal/icon";
import "./theme.css";

export type Filter = { field: string; operator: "is" | "is not"; value: string };
export type FilterBuilderProps = Omit<ComponentPropsWithoutRef<"div">, "onChange"> & {
  fields: Record<string, readonly string[]>;
  value: Filter[];
  onValueChange: (rules: Filter[]) => void;
  disabled?: boolean;
};
export const FilterBuilder = forwardRef<HTMLDivElement, FilterBuilderProps>(function FilterBuilder(
  { fields, value, onValueChange, disabled, children, className, ...props },
  ref,
) {
  const names = Object.keys(fields).filter((name) => fields[name]?.length);
  const first = names[0];
  function change(index: number, next: Filter) {
    onValueChange(value.map((rule, i) => (i === index ? next : rule)));
  }
  return (
    <div {...props} ref={ref} className={cn("id-panel", className)}>
      <div className="id-row">
        <span className="id-title">
          <Icon name="filter" />
          Match all
        </span>
        <button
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
          <Icon name="plus" />
          Add filter
        </button>
      </div>
      {!value.length && <span className="id-note">Showing all results</span>}
      {value.map((rule, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: fully controlled rows have editable, non-unique values and no local state
        <div key={index} className="id-row id-enter flex-nowrap gap-1">
          <Dropdown
            className="flex-1 px-2"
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
            className="border-0 bg-transparent px-1"
            aria-label={`Operator ${index + 1}, ${rule.operator}`}
            disabled={disabled}
            selected={rule.operator}
            items={(["is", "is not"] as const).map((operator) => ({
              label: operator,
              onSelect: () => change(index, { ...rule, operator }),
            }))}
          />
          <Dropdown
            className="flex-1 px-2"
            aria-label={`Value ${index + 1}, ${rule.value}`}
            disabled={disabled}
            selected={rule.value}
            items={(fields[rule.field] ?? []).map((next) => ({
              label: next,
              onSelect: () => change(index, { ...rule, value: next }),
            }))}
          />
          <button
            type="button"
            disabled={disabled}
            className="id-action border-0 px-1"
            aria-label={`Remove filter ${index + 1}`}
            onClick={() => onValueChange(value.filter((_, i) => i !== index))}
          >
            <Icon name="close" />
          </button>
        </div>
      ))}
      {children}
    </div>
  );
});
