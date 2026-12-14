"use client";
import { useState } from "react";
import { Card } from "../../../registry/id/card";
export default function Example() {
  const [back, setBack] = useState(false);
  const face = "flex min-h-36 flex-col justify-between gap-4";
  return (
    <div className="mx-auto grid max-w-80 gap-4">
      <Card
        flipped={back}
        reverse={
          <div className={face}>
            <strong>Usage by service</strong>
            <dl className="grid gap-2 text-xs">
              {[
                ["Edge", "39,200"],
                ["Storage", "14,100"],
                ["Workers", "8,240"],
              ].map(([name, n]) => (
                <div key={name} className="flex justify-between border-b border-(--id-line) pb-1">
                  <dt>{name}</dt>
                  <dd className="tabular-nums">{n}</dd>
                </div>
              ))}
            </dl>
          </div>
        }
      >
        <div className={face}>
          <div className="flex justify-between">
            <strong>API calls</strong>
            <span className="id-note">Last 7 days</span>
          </div>
          <span className="text-3xl tracking-tight tabular-nums">61,540</span>
          <div className="flex gap-[3px]" aria-hidden="true">
            {Array.from({ length: 40 }, (_, i) => i).map((i) => (
              <div
                key={i}
                className={`h-7 flex-1 rounded-sm ${i < 25 ? "bg-(--id-series)" : "bg-(--id-highlight)"}`}
              />
            ))}
          </div>
          <span className="id-note">62% of 100,000 included requests</span>
        </div>
      </Card>
      <button
        type="button"
        className="id-action justify-self-center"
        onClick={() => setBack(!back)}
      >
        {back ? "Show total" : "Show breakdown"}
      </button>
    </div>
  );
}
