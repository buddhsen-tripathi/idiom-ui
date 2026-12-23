"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("range", 0), trace("end", 130, 540)];

export const DateRangeIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d="M3 10V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3Z" />}
  >
    <g>
      <rect x="3" y="5" width="18" height="16" rx="1.8" />
      <path d="M7.5 3v4m9-4v4M3 10h18" />
    </g>
    <path data-part="range" pathLength="1" d="M6.5 15.5h11" />
    <path data-part="end" pathLength="1" d="M15 13l2.5 2.5L15 18" />
  </MotionIcon>
);
