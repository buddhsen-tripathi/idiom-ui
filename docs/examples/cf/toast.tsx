"use client";
import { useState } from "react";
import { Toast } from "../../../registry/cf/toast";

export default function Example() {
  const [visible, setVisible] = useState(true);
  return (
    <>
      {visible ? (
        <Toast tone="success" duration={0} onDismiss={() => setVisible(false)}>
          Settings saved
        </Toast>
      ) : (
        <button type="button" className="cf-action" onClick={() => setVisible(true)}>
          Show notification
        </button>
      )}
    </>
  );
}
