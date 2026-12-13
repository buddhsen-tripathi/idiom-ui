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
      className={cn("cf-control resize-y align-top", className)}
      {...props}
    />
  );
});
