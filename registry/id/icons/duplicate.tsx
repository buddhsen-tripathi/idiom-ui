"use client";

import { draw, MotionIcon, type MotionIconProps, sweep, tint } from "../internal/motion-icon";

const tracks = [
  sweep("original"),
  tint("sheet", 120),
  draw("horizontal", 85),
  draw("vertical", 125),
];

export const DuplicateIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="8" y="8" width="12" height="12" rx="1.5" />}
  >
    <path data-part="original" pathLength="1" d="M4 12V5a1 1 0 0 1 1-1h7" />
    <rect
      data-part="sheet"
      fill="currentColor"
      fillOpacity="0"
      x="8"
      y="8"
      width="12"
      height="12"
      rx="1.5"
    />
    <path data-part="horizontal" pathLength="1" opacity="0" d="M11 14h6" />
    <path data-part="vertical" pathLength="1" opacity="0" d="M14 11v6" />
  </MotionIcon>
);
