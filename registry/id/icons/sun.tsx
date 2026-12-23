"use client";

import { MotionIcon, type MotionIconProps, type Track } from "../internal/motion-icon";

const tracks: Track[] = [
  { part: "core", frames: { transform: ["scale(1)", "scale(0.74)", "scale(1)"] } },
  {
    part: "rays",
    frames: { transform: ["none", "rotate(45deg) scale(.78)", "rotate(90deg)"] },
    duration: 790,
  },
];

export const SunIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <circle data-follow="core" style={{ transformOrigin: "12px 12px" }} cx="12" cy="12" r="4.2" />
    }
  >
    <circle data-part="core" style={{ transformOrigin: "12px 12px" }} cx="12" cy="12" r="4.2" />
    <path
      data-part="rays"
      style={{ transformOrigin: "12px 12px" }}
      d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.45 1.45m11.3 11.3 1.45 1.45m0-14.2-1.45 1.45m-11.3 11.3L4.9 19.1"
    />
  </MotionIcon>
);
