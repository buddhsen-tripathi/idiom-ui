import type { ReactNode } from "react";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type InputGroupProps = ComponentPropsWithoutRef<"div"> & {
  start?: ReactNode;
  end?: ReactNode;
};

export const InputGroup = forwardRef<HTMLDivElement, InputGroupProps>(function InputGroup(
  { className, start, end, children, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn(
        "cf-control flex items-center gap-2 py-0 text-(--cf-muted) focus-within:outline-2 focus-within:outline-(--cf-focus) [&_input]:min-w-0 [&_input]:flex-1 [&_input]:border-0 [&_input]:bg-transparent [&_input]:text-(--cf-fg) [&_input]:shadow-none [&_input]:outline-none",
        className,
      )}
      {...props}
    >
      {start}
      {children}
      {end}
    </div>
  );
});
