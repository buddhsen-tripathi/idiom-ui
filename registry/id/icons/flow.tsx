"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("top"), trace("bottom", 90)];

export const FlowIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d="M5 9c8 0 6-3 14-3v12c-8 0-6-3-14-3Z" />}
  >
    <path d="M2 3h3v18H2zm17 0h3v7h-3zm0 11h3v7h-3z" />
    <path data-part="top" pathLength="1" d="M5 9c8 0 6-3 14-3" />
    <path data-part="bottom" pathLength="1" d="M5 15c8 0 6 3 14 3" />
  </MotionIcon>
);
