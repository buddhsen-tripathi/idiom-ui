"use client";
import { useState } from "react";
import { MembershipPass } from "../../../registry/id/membership-pass";

export default function Example() {
  const [used, setUsed] = useState(6);
  return (
    <MembershipPass
      label="Northwall Climbing"
      holder="Alex Lee"
      detail="Ten-visit pass"
      facts={[
        { label: "Member since", value: "March 2024" },
        { label: "Valid until", value: "June 30, 2027" },
      ]}
      used={used}
      onCheckIn={async () => {
        await new Promise((resolve) => setTimeout(resolve, 450));
        setUsed((count) => count + 1);
      }}
    >
      <button type="button" className="id-solid" onClick={() => setUsed(0)}>
        Renew
      </button>
    </MembershipPass>
  );
}
