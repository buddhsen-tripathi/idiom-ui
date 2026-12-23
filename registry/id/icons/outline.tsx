"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [
  trace("line-1", 0),
  trace("line-2", 70),
  trace("line-3", 140),
  trace("line-4", 210),
];

export const OutlineIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <>
        <rect x="3" y="5" width="18" height="5" rx="1.25" />
        <rect x="3" y="15" width="18" height="5" rx="1.25" />
      </>
    }
  >
    <path data-part="line-1" pathLength="1" d="M3 5h18" />
    <path data-part="line-2" pathLength="1" d="M3 10h12" />
    <path data-part="line-3" pathLength="1" d="M3 15h18" />
    <path data-part="line-4" pathLength="1" d="M3 20h12" />
  </MotionIcon>
);
