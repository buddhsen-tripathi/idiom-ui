"use client";
import { useState } from "react";
import { DeleteResource } from "../../../registry/cf/delete-resource";

export default function Example() {
  const [removed, setRemoved] = useState(false);
  return (
    <>
      {removed ? (
        <button type="button" className="cf-action" onClick={() => setRemoved(false)}>
          Restore example
        </button>
      ) : (
        <DeleteResource resource="demo" onConfirm={() => setRemoved(true)}>
          Delete example
        </DeleteResource>
      )}
    </>
  );
}
