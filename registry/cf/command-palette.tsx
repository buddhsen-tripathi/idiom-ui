"use client";
import { Dialog } from "@base-ui/react/dialog";
import { type ComponentPropsWithoutRef, forwardRef, useEffect, useId, useState } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type CommandPaletteProps = ComponentPropsWithoutRef<"button"> & {
  commands: { label: string; run: () => void }[];
};

export const CommandPalette = forwardRef<HTMLButtonElement, CommandPaletteProps>(
  function CommandPalette({ className, commands, children, ...props }, ref) {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [active, setActive] = useState(0);
    const id = useId();
    const results = commands.filter((command) =>
      command.label.toLowerCase().includes(query.toLowerCase().trim()),
    );
    const index = Math.min(active, results.length - 1);
    function choose(i: number) {
      const command = results[i];
      if (command) {
        setOpen(false);
        command.run();
      }
    }
    useEffect(() => {
      if (open) document.getElementById(`${id}-${index}`)?.scrollIntoView({ block: "nearest" });
    }, [open, id, index]);
    return (
      <Dialog.Root
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          setQuery("");
          setActive(0);
        }}
      >
        <Dialog.Trigger ref={ref} className={cn("cf-action", className)} {...props}>
          {children ?? "Find a command"}
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/40" />
          <Dialog.Popup className="cf-panel cf-popup fixed top-[10dvh] left-1/2 z-50 w-[min(42rem,92vw)] -translate-x-1/2 overflow-hidden shadow-xl">
            <Dialog.Title className="sr-only">Commands</Dialog.Title>
            <div className="flex items-center gap-3 border-b border-(--cf-line) px-4 focus-within:border-(--cf-focus)">
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                className="text-(--cf-muted)"
              >
                <circle cx="8" cy="8" r="6" />
                <path d="m12.5 12.5 5 5" />
              </svg>
              <input
                role="combobox"
                aria-label="Search commands"
                aria-controls={id}
                aria-autocomplete="list"
                aria-expanded="true"
                aria-activedescendant={index >= 0 ? `${id}-${index}` : undefined}
                className="h-13 min-w-0 flex-1 bg-transparent focus-visible:outline-none! placeholder:text-(--cf-muted)"
                placeholder="Search commands…"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActive(0);
                }}
                onKeyDown={(event) => {
                  if (event.nativeEvent.isComposing || !results.length) return;
                  if (event.key === "Enter") {
                    event.preventDefault();
                    choose(index);
                  }
                  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                    event.preventDefault();
                    setActive(
                      (index + results.length + (event.key === "ArrowDown" ? 1 : -1)) %
                        results.length,
                    );
                  }
                }}
              />
              <Dialog.Close
                className="cf-focus size-7 cursor-pointer rounded text-lg text-(--cf-muted) hover:bg-(--cf-highlight)"
                aria-label="Close commands"
              >
                ×
              </Dialog.Close>
            </div>
            <div
              id={id}
              role="listbox"
              aria-label="Commands"
              className="max-h-[min(30rem,60dvh)] overflow-auto p-2 empty:hidden"
            >
              {results.map(({ label }, i) => (
                <button
                  key={label}
                  id={`${id}-${i}`}
                  role="option"
                  aria-selected={i === index}
                  type="button"
                  tabIndex={-1}
                  className="cf-option min-h-9 w-full rounded-lg px-2 py-1.5 text-left aria-selected:bg-(--cf-highlight)"
                  onPointerMove={() => setActive(i)}
                  onClick={() => choose(i)}
                >
                  {label}
                </button>
              ))}
            </div>
            {!results.length && (
              <p role="status" className="p-3">
                No matching commands
              </p>
            )}
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    );
  },
);
