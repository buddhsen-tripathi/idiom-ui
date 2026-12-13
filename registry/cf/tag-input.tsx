"use client";
import { type ComponentPropsWithoutRef, forwardRef, useState } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type TagInputProps = Omit<ComponentPropsWithoutRef<"input">, "value" | "defaultValue"> & {
  tags?: string[];
  defaultTags?: string[];
  onTagsChange?: (tags: string[]) => void;
};

export const TagInput = forwardRef<HTMLInputElement, TagInputProps>(function TagInput(
  { className, tags, defaultTags = [], onTagsChange, onKeyDown, disabled, ...props },
  ref,
) {
  const [local, setLocal] = useState(defaultTags);
  const values = tags ?? local;
  function update(next: string[]) {
    if (!tags) setLocal(next);
    onTagsChange?.(next);
  }
  return (
    <div className="cf-control flex flex-wrap items-center gap-1 p-1.5 focus-within:outline-2 focus-within:outline-(--cf-focus)">
      {values.map((tag) => (
        <button
          key={tag}
          type="button"
          disabled={disabled}
          aria-label={`Remove ${tag}`}
          onClick={() => update(values.filter((value) => value !== tag))}
          className="cf-focus inline-flex max-w-full cursor-pointer items-center gap-1 rounded bg-(--cf-subtle) px-2 py-1 text-xs"
        >
          <span className="truncate">{tag}</span>
          <span aria-hidden="true">×</span>
        </button>
      ))}
      <input
        ref={ref}
        disabled={disabled}
        className={cn("w-20 min-w-0 flex-1 px-1 outline-none", className)}
        {...props}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (event.defaultPrevented || event.nativeEvent.isComposing) return;
          const input = event.currentTarget;
          if (event.key === "Backspace" && !input.value && values.length)
            update(values.slice(0, -1));
          if (event.key === "Enter" || event.key === ",") {
            const tag = input.value.trim();
            if (!tag) return;
            event.preventDefault();
            if (!values.includes(tag)) update([...values, tag]);
            input.value = "";
          }
        }}
      />
    </div>
  );
});
