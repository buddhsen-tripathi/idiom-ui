"use client";
import { Dialog, DialogClose } from "../../../registry/id/dialog";

export default function Example() {
  const action =
    "rounded-(--id-radius) border border-(--id-control) bg-(--id-surface) px-3 py-2 text-sm font-medium text-(--id-fg) shadow-xs hover:bg-(--id-subtle)";
  return (
    <Dialog
      trigger={
        <button type="button" className={action}>
          Open dialog
        </button>
      }
      title="Publish workspace?"
      description="Teammates will be able to view your changes."
      size="sm"
    >
      <div className="-mx-6 -mb-6 mt-6 flex justify-between gap-2 border-t border-(--id-line) bg-(--id-background) p-4">
        <DialogClose className={action}>Cancel</DialogClose>
        <DialogClose className="rounded-(--id-radius) bg-(--id-primary) px-3 py-2 font-medium text-(--id-on-primary) hover:bg-(--id-primary-hover)">
          Publish
        </DialogClose>
      </div>
    </Dialog>
  );
}
