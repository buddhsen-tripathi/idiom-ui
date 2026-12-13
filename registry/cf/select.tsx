"use client";
import { Select as Base } from "@base-ui/react/select";
import {
  type ComponentPropsWithoutRef,
  forwardRef,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type SelectProps = ComponentPropsWithoutRef<"select"> & {
  popupClassName?: string;
  onValueChange?: (value: string) => void;
};

type Option = { value: string; label: string; disabled: boolean; group?: string };

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { className, popupClassName, children, onValueChange, ...props },
  ref,
) {
  const field = useRef<HTMLSelectElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useImperativeHandle(ref, () => field.current as HTMLSelectElement);
  const [options, setOptions] = useState<Option[]>([]);
  const [selected, setSelected] = useState("");
  const native = Boolean(props.multiple || (props.size && props.size > 1));

  // biome-ignore lint/correctness/useExhaustiveDependencies: Read the updated browser options and selection after React commits these props.
  useLayoutEffect(() => {
    const select = field.current;
    if (!select || native) return;
    setOptions(
      Array.from(select.options, (option) => {
        const group = option.closest("optgroup");
        return {
          value: option.value,
          label: option.label,
          disabled: option.disabled || !!group?.disabled,
          group: group?.label,
        };
      }),
    );
    const sync = () => setSelected(select.value);
    sync();
    const form = select.form;
    const reset = () => queueMicrotask(sync);
    form?.addEventListener("reset", reset);
    return () => form?.removeEventListener("reset", reset);
  }, [children, props.value, props.form, native]);

  const enhanced = !native && options.length > 0;
  return (
    <>
      <select
        {...props}
        ref={field}
        id={enhanced ? undefined : props.id}
        className={enhanced ? "sr-only" : cn("cf-control cursor-pointer", className)}
        aria-hidden={enhanced || undefined}
        tabIndex={enhanced ? -1 : props.tabIndex}
        onFocus={(event) => {
          if (enhanced) trigger.current?.focus();
          props.onFocus?.(event);
        }}
        onChange={(event) => {
          if (props.value === undefined) setSelected(event.target.value);
          onValueChange?.(event.target.value);
          props.onChange?.(event);
        }}
      >
        {children}
      </select>
      {enhanced && (
        <Base.Root
          items={options}
          disabled={props.disabled}
          value={selected}
          onValueChange={(next) => {
            const select = field.current;
            if (!select || next == null || next === select.value) return;
            select.value = next;
            select.dispatchEvent(new Event("change", { bubbles: true }));
          }}
        >
          <Base.Trigger
            id={props.id}
            ref={trigger}
            aria-label={props["aria-label"]}
            aria-labelledby={props["aria-labelledby"]}
            aria-describedby={props["aria-describedby"]}
            aria-invalid={props["aria-invalid"]}
            aria-required={props.required}
            tabIndex={props.tabIndex}
            className={cn(
              "cf-control flex min-h-9 cursor-pointer items-center justify-between gap-2 rounded-lg text-left",
              className,
            )}
          >
            <Base.Value className="truncate" />
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              className="shrink-0 text-(--cf-muted)"
              aria-hidden="true"
            >
              <path d="m5 5.5 3-3 3 3m-6 5 3 3 3-3" />
            </svg>
          </Base.Trigger>
          <Base.Portal role="region" aria-label="Available choices">
            <Base.Positioner
              className="z-50"
              sideOffset={3}
              align="start"
              alignItemWithTrigger={false}
            >
              <Base.Popup
                className={cn(
                  "cf-panel cf-popup w-(--anchor-width) rounded-lg p-1.5 shadow-lg",
                  popupClassName,
                )}
              >
                <Base.List className="max-h-[min(20rem,calc(var(--available-height)-1rem))] overflow-y-auto">
                  {options.map(({ value, label, disabled, group }, index) => (
                    <div key={value} role="presentation">
                      {group && group !== options[index - 1]?.group && (
                        <div className="px-2 py-1 text-xs text-(--cf-muted)">{group}</div>
                      )}
                      <Base.Item
                        value={value}
                        disabled={disabled}
                        className="cf-option justify-between rounded px-2 py-1.5 leading-[21px] data-highlighted:bg-(--cf-highlight)"
                      >
                        <Base.ItemText className="truncate">{label}</Base.ItemText>
                        <Base.ItemIndicator>
                          <svg
                            aria-hidden="true"
                            width="14"
                            height="14"
                            viewBox="0 0 14 14"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.25"
                          >
                            <path d="m2 7 3.5 3.5L12 4" />
                          </svg>
                        </Base.ItemIndicator>
                      </Base.Item>
                    </div>
                  ))}
                </Base.List>
              </Base.Popup>
            </Base.Positioner>
          </Base.Portal>
        </Base.Root>
      )}
    </>
  );
});
