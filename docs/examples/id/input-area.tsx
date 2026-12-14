"use client";
import { useId, useState } from "react";
import { InputArea } from "../../../registry/id/input-area";

export default function Example() {
  const id = useId();
  const [text, setText] = useState(
    "The prototypes are ready. Let’s review the new flow on Friday.",
  );
  const [sent, setSent] = useState(false);
  return (
    <div className="id-panel">
      <div className="id-row">
        <label htmlFor={id} className="id-title">
          Team update
        </label>
        <span className="id-note" role="status">
          {sent ? "Sent" : "Draft"}
        </span>
      </div>
      <div className="relative isolate grid overflow-hidden px-1 pt-2">
        <div
          aria-hidden="true"
          className={`absolute inset-x-3 bottom-0 h-[84px] rounded-lg bg-(--id-series) motion-safe:transition-transform motion-safe:duration-500 ${sent ? "" : "translate-y-full"}`}
        />
        <div
          className={`grid motion-safe:transition-transform motion-safe:duration-500 ${sent ? "translate-y-14 scale-75" : ""}`}
        >
          <InputArea
            id={id}
            showCount
            maxLength={140}
            rows={4}
            value={text}
            inert={sent}
            readOnly={sent}
            tabIndex={sent ? -1 : 0}
            className="resize-none"
            onChange={(e) => setText(e.target.value)}
          />
        </div>
        <div
          aria-hidden="true"
          style={{ clipPath: "polygon(0 0,50% 60%,100% 0,100% 100%,0 100%)" }}
          className={`absolute inset-x-3 bottom-0 h-[84px] rounded-lg bg-(--id-series) bg-linear-to-tr from-black/10 to-white/30 motion-safe:transition-transform motion-safe:duration-500 ${sent ? "" : "translate-y-full"}`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-3 bottom-0 h-[84px] motion-safe:transition-transform motion-safe:duration-500 ${sent ? "" : "translate-y-full"}`}
        >
          <div
            className={`grid h-14 origin-top place-items-center rounded-t-lg bg-(--id-series) bg-linear-to-b from-white/35 to-black/10 motion-safe:transition-[transform,opacity] motion-safe:duration-300 ${sent ? "motion-safe:delay-500" : "opacity-0"}`}
            style={{
              clipPath: "polygon(0 0,100% 0,50% 100%)",
              transform: `perspective(350px) rotateX(${sent ? 0 : 165}deg)`,
            }}
          >
            <span className="grid size-6 place-items-center rounded-full bg-(--id-primary) text-(--id-on-primary)">
              ✓
            </span>
          </div>
        </div>
      </div>
      <button
        type="button"
        disabled={!text.trim()}
        className="id-solid"
        onClick={() => setSent(!sent)}
      >
        {sent ? "Undo send" : "Send update"}
      </button>
    </div>
  );
}
