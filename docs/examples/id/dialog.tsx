"use client";
import { useState } from "react";
import { Dialog, DialogClose } from "../../../registry/id/dialog";
export default function Example() {
  const [live, setLive] = useState(false);
  return (
    <div className="id-panel">
      <div className="id-row justify-between">
        <span className="id-title">Release notes</span>
        <span className="id-note" role="status">
          {live ? "Published" : "Draft"}
        </span>
      </div>
      <div className="id-rail text-sm">Team workspaces now support custom domains.</div>
      <Dialog
        size="sm"
        title={live ? "Return to draft?" : "Publish release notes?"}
        description={
          live
            ? "This hides the update from your team."
            : "Everyone in the workspace will see this update."
        }
        trigger={
          <button className="id-solid justify-center" type="button">
            {live ? "Unpublish" : "Publish"}
          </button>
        }
      >
        <div className="id-row mt-5 justify-end">
          <DialogClose className="id-action">Cancel</DialogClose>
          <DialogClose className="id-solid" onClick={() => setLive(!live)}>
            {live ? "Return to draft" : "Publish notes"}
          </DialogClose>
        </div>
      </Dialog>
    </div>
  );
}
