"use client";
import { type ComponentPropsWithoutRef, forwardRef, useEffect, useState } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type InlineCopyTextProps = ComponentPropsWithoutRef<"button"> & { text: string };

export const InlineCopyText = forwardRef<HTMLButtonElement, InlineCopyTextProps>(
  function InlineCopyText({ className, text, onClick, ...props }, ref) {
    const [message, setMessage] = useState("");
    useEffect(() => {
      if (!message) return;
      const timer = setTimeout(() => setMessage(""), 2000);
      return () => clearTimeout(timer);
    }, [message]);
    return (
      <button
        type="button"
        ref={ref}
        className={cn(
          "cf-focus inline-flex max-w-full cursor-pointer items-center gap-2 rounded font-mono text-xs text-(--cf-fg) hover:text-(--cf-link)",
          className,
        )}
        onClick={async (event) => {
          onClick?.(event);
          if (event.defaultPrevented) return;
          try {
            await navigator.clipboard.writeText(text);
            setMessage("Copied");
          } catch {
            setMessage("Copy failed");
          }
        }}
        {...props}
      >
        <span className="truncate">{text}</span>
        <span aria-live="polite" className="text-(--cf-muted)">
          {message || (
            <>
              <span className="sr-only">Copy</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                width="15"
                height="15"
                fill="none"
                stroke="currentColor"
              >
                <rect x="5" y="5" width="9" height="10" rx="1.5" />
                <path d="M3 11H1V1h9v2" />
              </svg>
            </>
          )}
        </span>
      </button>
    );
  },
);
