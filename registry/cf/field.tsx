"use client";
import { type ComponentPropsWithoutRef, forwardRef, type ReactNode, useId } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type FieldProps = Omit<ComponentPropsWithoutRef<"div">, "children"> & {
  label: string;
  hint?: string;
  error?: string;
  children: (attributes: {
    id: string;
    "aria-invalid": boolean;
    "aria-describedby"?: string;
  }) => ReactNode;
};

export const Field = forwardRef<HTMLDivElement, FieldProps>(function Field(
  { className, label, hint, error, children, ...props },
  ref,
) {
  const id = useId();
  const message = error || hint;
  return (
    <div ref={ref} className={cn("grid gap-1.5 text-sm text-(--cf-fg)", className)} {...props}>
      <label htmlFor={id} className="font-medium">
        {label}
      </label>
      {children({
        id,
        "aria-invalid": Boolean(error),
        "aria-describedby": message ? `${id}-note` : undefined,
      })}
      {message && (
        <span
          id={`${id}-note`}
          className={cn("text-xs", error ? "text-(--cf-danger)" : "text-(--cf-muted)")}
        >
          {message}
        </span>
      )}
    </div>
  );
});
