import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type CodeHighlightedProps = ComponentPropsWithoutRef<"pre"> & { code: string };

export const CodeHighlighted = forwardRef<HTMLPreElement, CodeHighlightedProps>(
  function CodeHighlighted({ className, code, ...props }, ref) {
    const parts = code.split(
      /("(?:[^"\\]|\\.)*"|'[^'\n]*'|\b(?:const|let|function|import|export|from|return|true|false|null|async|await)\b|\b\d+(?:\.\d+)?\b|\/\/[^\n]*)/g,
    );
    let offset = 0;
    return (
      <pre
        ref={ref}
        className={cn(
          "cf-panel max-w-full overflow-auto p-4 font-mono text-xs leading-5",
          className,
        )}
        {...props}
      >
        <code>
          {parts.map((part, i) => {
            offset += part.length;
            if (i % 2 === 0) return part;
            return (
              <span
                key={offset}
                className={
                  part.startsWith("//")
                    ? "text-(--cf-muted)"
                    : /^["']/.test(part)
                      ? "text-(--cf-success)"
                      : /^\d/.test(part)
                        ? "text-(--cf-warning)"
                        : "text-(--cf-link)"
                }
              >
                {part}
              </span>
            );
          })}
        </code>
      </pre>
    );
  },
);
