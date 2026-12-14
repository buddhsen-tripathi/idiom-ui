"use client";
import { useId, useState } from "react";
import { Input, PixelAvatar } from "../../../registry/id/input";

export default function Example() {
  const [name, setName] = useState("Atlas");
  const id = useId();
  return (
    <div className="id-panel">
      <div className="flex items-center gap-4">
        <PixelAvatar name={name} className="size-20" />
        <div className="grid min-w-0 flex-1 gap-2">
          <label className="id-title" htmlFor={id}>
            Team name
          </label>
          <Input
            id={id}
            maxLength={40}
            placeholder="Team name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
      </div>
      <div className="id-row border-t border-(--id-line) pt-3">
        {["Atlas", "Haze", "Studio", "Nova"].map((team) => (
          <button
            type="button"
            key={team}
            className="id-action min-h-7 flex-1 gap-1 px-1.5 text-xs"
            aria-pressed={team === name}
            onClick={() => setName(team)}
          >
            {team}
          </button>
        ))}
      </div>
    </div>
  );
}
