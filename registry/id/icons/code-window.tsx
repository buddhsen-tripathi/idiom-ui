"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("left", 0), trace("right", 110)];

export const CodeWindowIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="3" y="4.5" width="18" height="15" rx="1.75" />}
  >
    <rect x="3" y="4.5" width="18" height="15" rx="1.75" />
    <path data-part="left" pathLength="1" d="M9.5 9l-3 3 3 3" />
    <path data-part="right" pathLength="1" d="M14.5 9l3 3-3 3" />
  </MotionIcon>
);
