"use client";

import { MotionIcon, type MotionIconProps, type Track } from "../internal/motion-icon";

const tracks: Track[] = [
  { part: "frame", frames: { transform: ["scale(1)", "scale(0.87)", "scale(1)"] } },
  {
    part: "beam",
    frames: {
      transform: ["translateY(0px)", "translateY(-5px)", "translateY(5px)", "translateY(0px)"],
    },
    duration: 900,
  },
];

export const ScanIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="5.5" y="5.5" width="13" height="13" rx="1" />}
  >
    <path
      data-part="frame"
      style={{ transformOrigin: "12px 12px" }}
      d="M3 8V6q0-3 3-3h2m8 0h2q3 0 3 3v2m0 8v2q0 3-3 3h-2m-8 0H6q-3 0-3-3v-2"
    />
    <path data-part="beam" d="M5.5 12h13" />
  </MotionIcon>
);
