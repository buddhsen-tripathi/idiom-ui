import type { ReactNode } from "react";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type CheckboxProps = Omit<ComponentPropsWithoutRef<"input">, "type"> & { label?: ReactNode };

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { className, label, ...props },
  ref,
) {
  return (
    <label className="inline-flex items-center gap-2 font-(family-name:--id-font) text-[13px] text-(--id-fg) has-disabled:opacity-60">
      <input
        ref={ref}
        type="checkbox"
        className={cn(
          "grid size-[17px] shrink-0 cursor-pointer appearance-none place-items-center border border-(--id-control) bg-(--id-field) text-(--id-on-primary) checked:bg-(--id-primary) checked:border-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--id-focus) forced-colors:appearance-auto forced-colors:after:hidden disabled:cursor-not-allowed motion-safe:transition-colors id-checkbox rounded-[5px]",
          className,
        )}
        {...props}
      />
      {label}
    </label>
  );
});

export type DocumentFolderProps = ComponentPropsWithoutRef<"div"> & {
  files: readonly string[];
  label?: string;
  value: readonly string[];
  onValueChange: (selected: string[]) => void;
  disabled?: boolean;
};
export const DocumentFolder = forwardRef<HTMLDivElement, DocumentFolderProps>(
  function DocumentFolder(
    { files, value, onValueChange, disabled, label = "Export documents", className, ...props },
    ref,
  ) {
    const included = files.map((file) => value.includes(file));
    return (
      <div {...props} ref={ref} className={cn("id-panel", className)}>
        <div className="id-row justify-between">
          <strong className="id-title">{label}</strong>
          <span role="status" className="id-note">
            {included.filter(Boolean).length} of {files.length}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <div className="grid gap-3">
            {files.map((file, i) => (
              <Checkbox
                key={file}
                label={file}
                checked={included[i]}
                disabled={disabled}
                onChange={() =>
                  onValueChange(
                    included[i] ? value.filter((name) => name !== file) : [...value, file],
                  )
                }
              />
            ))}
          </div>
          <div aria-hidden="true" className="relative h-28 w-28 shrink overflow-hidden">
            <div className="absolute inset-x-1 bottom-1 h-16 rounded-(--id-radius) bg-(--id-series)" />
            {files.map((name, i) => (
              <div
                key={name}
                className="absolute inset-x-[20%] top-3 h-24 origin-bottom rounded-[6px] border border-(--id-line) bg-(--id-surface) p-2 text-[9px] font-medium shadow-sm motion-safe:transition-[transform,opacity] motion-safe:duration-500"
                style={{
                  transform: included[i]
                    ? `rotate(${(i / Math.max(1, files.length - 1) - 0.5) * 28}deg) translateY(${(i / Math.max(1, files.length - 1)) * 14}px)`
                    : "translateY(74px) scale(.86)",
                  opacity: included[i] ? 1 : 0,
                }}
              >
                <span className="block h-1 w-1/2 rounded-full bg-(--id-muted)" />
                <span className="mt-1 block h-px bg-(--id-control)" />
                <span className="mt-1 block h-px bg-(--id-control)" />
              </div>
            ))}
            <div className="absolute inset-x-0 bottom-0 h-[48%] rounded-(--id-radius) border-t border-white/40 bg-(--id-series) bg-linear-to-b from-white/30 to-transparent shadow-sm" />
          </div>
        </div>
      </div>
    );
  },
);
