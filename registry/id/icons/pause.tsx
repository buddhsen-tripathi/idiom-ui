"use client";

import { MotionIcon, type MotionIconProps, sweep, tint } from "../internal/motion-icon";

const tracks = [
  sweep("first", 0, 560),
  tint("first"),
  sweep("second", 110, 560),
  tint("second", 110),
];

export const PauseIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <>
        <rect x="5.5" y="5" width="4" height="14" rx="1" />
        <rect x="14.5" y="5" width="4" height="14" rx="1" />
      </>
    }
  >
    <rect
      data-part="first"
      pathLength="1"
      fill="currentColor"
      fillOpacity="0"
      x="5.5"
      y="5"
      width="4"
      height="14"
      rx="1"
    />
    <rect
      data-part="second"
      pathLength="1"
      fill="currentColor"
      fillOpacity="0"
      x="14.5"
      y="5"
      width="4"
      height="14"
      rx="1"
    />
  </MotionIcon>
);
