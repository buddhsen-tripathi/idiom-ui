"use client";

import { MotionIcon, type MotionIconProps, tint, transform } from "../internal/motion-icon";

const tracks = [
  transform("day", ["none", "translate(8px,0px)", "translate(8px,0px)", "none"], 0, 785),
  tint("day", 120),
];

export const DateIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d="M3 10V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3Z" />}
  >
    <g>
      <rect x="3" y="5" width="18" height="16" rx="1.8" />
      <path d="M7.5 3v4m9-4v4M3 10h18" />
    </g>
    <rect
      data-part="day"
      fill="currentColor"
      fillOpacity="0"
      x="6.5"
      y="14"
      width="3"
      height="3"
      rx="0.6"
    />
  </MotionIcon>
);
