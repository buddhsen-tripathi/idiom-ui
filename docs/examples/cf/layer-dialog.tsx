"use client";
import { LayerDialog } from "../../../registry/cf/layer-dialog";

export default function Example() {
  return (
    <LayerDialog
      trigger={
        <button type="button" className="cf-action">
          Review settings
        </button>
      }
      heading="Cache settings"
      footer="Last updated today"
    >
      Browser cache lifetime is set to 4 hours.
    </LayerDialog>
  );
}
