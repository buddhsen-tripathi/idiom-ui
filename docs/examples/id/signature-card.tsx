"use client";
import { useState } from "react";
import { SignatureCard } from "../../../registry/id/signature-card";

export default function Example() {
  const [signed, setSigned] = useState(false);
  return (
    <SignatureCard
      label="Service agreement"
      detail="Fieldwork Studio · Dec 18"
      signer="Alex Lee"
      signedBy={["Sam Park"]}
      signed={signed}
      onSign={async () => {
        await new Promise((resolve) => setTimeout(resolve, 1100));
        setSigned(true);
      }}
    >
      <button
        type="button"
        className="id-note underline underline-offset-2"
        onClick={() => setSigned(false)}
      >
        Reset
      </button>
    </SignatureCard>
  );
}
