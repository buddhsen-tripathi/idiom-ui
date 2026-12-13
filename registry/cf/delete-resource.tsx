"use client";
import { Dialog } from "@base-ui/react/dialog";
import { type ComponentPropsWithoutRef, forwardRef, useState } from "react";
import { cn } from "../lib/utils";
import "./theme.css";

export type DeleteResourceProps = ComponentPropsWithoutRef<"button"> & {
  resource: string;
  onConfirm: () => void | Promise<void>;
};

export const DeleteResource = forwardRef<HTMLButtonElement, DeleteResourceProps>(
  function DeleteResource({ className, resource, onConfirm, children, ...props }, ref) {
    const [open, setOpen] = useState(false);
    const [typed, setTyped] = useState("");
    const [busy, setBusy] = useState(false);
    const [failed, setFailed] = useState(false);
    function change(next: boolean) {
      if (busy) return;
      setOpen(next);
      setTyped("");
      setFailed(false);
    }
    return (
      <Dialog.Root open={open} onOpenChange={change}>
        <Dialog.Trigger
          ref={ref}
          className={cn("cf-action border-(--cf-danger) text-(--cf-danger)", className)}
          {...props}
        >
          {children ?? "Delete resource"}
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/45" />
          <Dialog.Popup className="cf-panel cf-popup fixed top-1/2 left-1/2 z-50 max-h-[90dvh] w-[min(26rem,92vw)] -translate-x-1/2 -translate-y-1/2 overflow-auto p-5 shadow-xl">
            <Dialog.Title className="text-lg font-semibold">Delete {resource}?</Dialog.Title>
            <Dialog.Description className="my-3">This action cannot be undone.</Dialog.Description>
            <form
              onSubmit={async (event) => {
                event.preventDefault();
                if (busy || !resource || typed !== resource) return;
                setBusy(true);
                setFailed(false);
                try {
                  await onConfirm();
                  setOpen(false);
                } catch {
                  setFailed(true);
                } finally {
                  setBusy(false);
                }
              }}
            >
              <label>
                Type <strong>{resource}</strong> to confirm
                <input
                  className="cf-control mt-2"
                  value={typed}
                  disabled={busy}
                  onChange={(e) => setTyped(e.target.value)}
                />
              </label>
              {failed && (
                <p role="alert" className="mt-2 text-(--cf-danger)">
                  Could not delete this resource. Try again.
                </p>
              )}
              <div className="mt-4 flex justify-end gap-2">
                <Dialog.Close disabled={busy} className="cf-action">
                  Cancel
                </Dialog.Close>
                <button
                  type="submit"
                  disabled={busy || !resource || typed !== resource}
                  className="cf-action border-none bg-(--cf-danger) text-(--cf-on-solid) enabled:hover:bg-(--cf-danger-hover)"
                >
                  {busy ? "Deleting…" : "Delete"}
                </button>
              </div>
            </form>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    );
  },
);
