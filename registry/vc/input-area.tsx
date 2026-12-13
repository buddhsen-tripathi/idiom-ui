import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type InputAreaProps = ComponentPropsWithoutRef<"textarea">;

export const InputArea = forwardRef<HTMLTextAreaElement, InputAreaProps>(function InputArea(
  { className, rows = 3, ...props },
  ref,
) {
  return (
    <textarea
      ref={ref}
      rows={rows}
      className={cn(
        "w-full min-w-0 rounded-(--vc-radius) border border-(--vc-control) bg-(--vc-field) font-(family-name:--vc-font) text-(--vc-fg) shadow-xs transition-shadow focus:border-(--vc-muted) focus:ring-[3px] focus:ring-(--vc-highlight) placeholder:text-(--vc-muted) focus:outline-none forced-colors:focus:outline-auto aria-invalid:border-(--vc-danger) aria-invalid:focus:ring-(--vc-danger-bg) disabled:cursor-not-allowed disabled:opacity-50 min-h-[100px] px-3 py-2.5 text-sm resize-y align-top",
        className,
      )}
      {...props}
    />
  );
});
