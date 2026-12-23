"use client";

import { MotionIcon, type MotionIconProps, type Track, transform } from "../internal/motion-icon";

const tracks: Track[] = [
  transform("door", ["none", "scaleX(.46) skewY(-18deg)"], 0, 340),
  { part: "door", duration: 280, frames: { fillOpacity: [0, 0.21] } },
];

export const HomeIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d="M4.5 9.5 12 3.25l7.5 6.25V20H15v-7H9v7H4.5Z" />}
    holdOnHover
  >
    <path d="M2.5 10.75 12 3l9.5 7.75M4.5 9.5V20h15V9.5" />
    <path
      data-part="door"
      style={{ transformOrigin: "9px 20px" }}
      fill="currentColor"
      fillOpacity="0"
      d="M9 20v-7h6v7Z"
    />
  </MotionIcon>
);
