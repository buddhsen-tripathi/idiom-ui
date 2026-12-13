"use client";
import { type ComponentPropsWithoutRef, forwardRef, useState } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type SensitiveInputProps = Omit<ComponentPropsWithoutRef<"input">, "type">;

export const SensitiveInput = forwardRef<HTMLInputElement, SensitiveInputProps>(
  function SensitiveInput({ className, ...props }, ref) {
    const [visible, setVisible] = useState(false);
    return (
      <div className="relative flex items-center">
        <input
          ref={ref}
          type={visible ? "text" : "password"}
          className={cn("cf-control pr-16", className)}
          {...props}
        />
        <button
          type="button"
          className="cf-focus absolute right-2 rounded px-1 text-xs text-(--cf-link)"
          disabled={props.disabled}
          aria-label={visible ? "Hide value" : "Show value"}
          aria-pressed={visible}
          onClick={() => setVisible(!visible)}
        >
          {visible ? "Hide" : "Show"}
        </button>
      </div>
    );
  },
);
