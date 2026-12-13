"use client";
import { Popover } from "@base-ui/react/popover";
import {
  type ComponentPropsWithoutRef,
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { cn } from "../lib/utils";
import { Calendar, CalendarIcon, dateLabel, iso } from "./internal/calendar";
import "./theme.css";

export type DatePickerProps = Omit<
  ComponentPropsWithoutRef<"input">,
  "type" | "value" | "defaultValue" | "min" | "max"
> & {
  value?: string;
  defaultValue?: string;
  min?: string;
  max?: string;
  onValueChange?: (value: string) => void;
};

export const DatePicker = forwardRef<HTMLInputElement, DatePickerProps>(function DatePicker(
  {
    className,
    value,
    defaultValue,
    min,
    max,
    disabled,
    readOnly,
    placeholder = "Choose date",
    onValueChange,
    ...props
  },
  ref,
) {
  const field = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const active = useRef<HTMLButtonElement>(null);
  useImperativeHandle(ref, () => field.current as HTMLInputElement);
  const [local, setLocal] = useState(defaultValue ?? "");
  const selected = value ?? local;
  const display = selected ? dateLabel.format(new Date(selected)) : placeholder;
  const [open, setOpen] = useState(false);
  const [today, setToday] = useState("");
  const lower = min || "0001-01-01";
  const upper = max || "9999-12-31";
  const clamp = (date: string) => (date < lower ? lower : date > upper ? upper : date);
  const [cursor, setCursor] = useState("2000-01-01");
  // biome-ignore lint/correctness/useExhaustiveDependencies: Changing form moves the input to a different reset event target.
  useEffect(() => {
    const input = field.current;
    const form = input?.form;
    if (!form || !input) return;
    const reset = () => queueMicrotask(() => setLocal(input.value));
    form.addEventListener("reset", reset);
    return () => form.removeEventListener("reset", reset);
  }, [props.form]);

  function choose(date: string) {
    const input = field.current;
    if (!input || disabled || readOnly) return;
    // WebKit can restore the default date when valueAsDate is cleared.
    // Use the native setter so React also observes the subsequent input event.
    const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
    setValue?.call(input, date);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    setOpen(false);
  }

  return (
    <Popover.Root
      open={open}
      onOpenChange={(next) => {
        if (next) {
          const now = new Date();
          const localDate = iso(new Date(now.getTime() - now.getTimezoneOffset() * 60000));
          setToday(localDate);
          setCursor(clamp(selected || localDate));
        }
        setOpen(next);
      }}
    >
      <input
        {...props}
        ref={field}
        id={undefined}
        type="date"
        tabIndex={-1}
        aria-hidden="true"
        className="sr-only"
        min={min}
        max={max}
        disabled={disabled}
        readOnly={readOnly}
        value={value}
        defaultValue={defaultValue}
        onFocus={() => trigger.current?.focus()}
        onChange={(event) => {
          const next = event.currentTarget.value;
          if (value === undefined) setLocal(next);
          onValueChange?.(next);
          props.onChange?.(event);
        }}
      />
      <Popover.Trigger
        ref={trigger}
        id={props.id}
        aria-label={props["aria-label"] ? `${props["aria-label"]}, ${display}` : undefined}
        aria-labelledby={props["aria-labelledby"]}
        aria-describedby={props["aria-describedby"]}
        aria-invalid={props["aria-invalid"]}
        tabIndex={props.tabIndex}
        disabled={disabled || readOnly}
        className={cn("cf-control flex cursor-pointer items-center gap-2 text-left", className)}
      >
        <CalendarIcon />
        {display}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner align="start" sideOffset={5} className="z-50">
          <Popover.Popup
            aria-label="Choose date"
            initialFocus={active}
            className="cf-panel cf-popup w-[min(17.5rem,calc(100vw-1.5rem))] max-h-(--available-height) overflow-y-auto p-3 shadow-lg"
          >
            <Calendar
              selected={selected}
              today={today}
              lower={lower}
              upper={upper}
              cursor={cursor}
              setCursor={setCursor}
              choose={choose}
              initialFocus={active}
            />
            {!props.required && selected && (
              <button
                type="button"
                className="cf-focus mt-1 cursor-pointer rounded px-2 py-1 text-xs text-(--cf-muted) hover:bg-(--cf-highlight)"
                onClick={() => choose("")}
              >
                Clear
              </button>
            )}
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
});
