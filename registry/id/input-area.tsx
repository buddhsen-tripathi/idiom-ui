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
        "w-full min-w-0 rounded-(--id-radius) border border-(--id-control) bg-(--id-field) font-(family-name:--id-font) text-(--id-fg) shadow-xs transition-shadow focus:border-(--id-focus) focus:ring-2 focus:ring-(--id-focus)/20 placeholder:text-(--id-muted) focus:outline-none forced-colors:focus:outline-auto aria-invalid:border-(--id-danger) aria-invalid:focus:ring-(--id-danger-bg) disabled:cursor-not-allowed disabled:opacity-50 p-2.5 text-[13px] resize-y align-top",
        className,
      )}
      {...props}
    />
  );
});
