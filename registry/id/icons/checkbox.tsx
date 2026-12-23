"use client";

import { MotionIcon, type MotionIconProps, sweep, type Track } from "../internal/motion-icon";

const tracks: Track[] = [
  { part: "box", duration: 280, frames: { fillOpacity: [0, 0.21] } },
  sweep("check", 0, 510),
];

export const CheckboxIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="3.75" y="3.75" width="16.5" height="16.5" rx="2" />}
  >
    <rect
      data-part="box"
      fill="currentColor"
      fillOpacity="0"
      x="3.75"
      y="3.75"
      width="16.5"
      height="16.5"
      rx="2"
    />
    <path data-part="check" pathLength="1" d="M7.75 12l3 3 5.5-6" />
  </MotionIcon>
);
