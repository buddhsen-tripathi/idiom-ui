"use client";

import { MotionIcon, type MotionIconProps, sweep, tint } from "../internal/motion-icon";

const tracks = [
  sweep("first", 0, 490),
  tint("first", 0, 490),
  sweep("second", 100, 490),
  tint("second", 100, 490),
  sweep("third", 200, 490),
  tint("third", 200, 490),
];

export const ParallelIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <>
        <circle cx="17" cy="5" r="2.4" />
        <circle cx="17" cy="12" r="2.4" />
        <circle cx="17" cy="19" r="2.4" />
      </>
    }
  >
    <path d="M4 5v11q0 3 3 3h7.5M4 5h10.5M4 12h10.5" />
    <circle
      data-part="first"
      pathLength="1"
      fill="currentColor"
      fillOpacity="0"
      cx="17"
      cy="5"
      r="2.4"
    />
    <circle
      data-part="second"
      pathLength="1"
      fill="currentColor"
      fillOpacity="0"
      cx="17"
      cy="12"
      r="2.4"
    />
    <circle
      data-part="third"
      pathLength="1"
      fill="currentColor"
      fillOpacity="0"
      cx="17"
      cy="19"
      r="2.4"
    />
  </MotionIcon>
);
