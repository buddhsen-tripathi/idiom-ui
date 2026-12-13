"use client";
import { Dialog, DialogClose } from "../../../registry/vc/dialog";

export default function Example() {
  const action =
    "rounded-(--vc-radius) border border-(--vc-control) bg-(--vc-surface) px-3 py-2 text-sm font-medium text-(--vc-fg) shadow-xs hover:bg-(--vc-subtle)";
  return (
    <Dialog
      trigger={
        <button type="button" className={action}>
          Open dialog
        </button>
      }
      title="Promote to production?"
      description="This preview will replace the current production deployment."
      size="sm"
    >
      <div className="-mx-6 -mb-6 mt-6 flex justify-between gap-2 border-t border-(--vc-line) bg-(--vc-background) p-4">
        <DialogClose className={action}>Cancel</DialogClose>
        <DialogClose className="rounded-(--vc-radius) bg-(--vc-primary) px-3 py-2 font-medium text-(--vc-on-primary) hover:bg-(--vc-primary-hover)">
          Promote
        </DialogClose>
      </div>
    </Dialog>
  );
}
