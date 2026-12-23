"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("check", 0), trace("time", 115)];

export const ToastIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d="M3 13h18v4.75q0 1.75-1.75 1.75H4.75Q3 19.5 3 17.75Z" />}
  >
    <rect x="3" y="4.5" width="18" height="15" rx="1.75" />
    <path data-part="check" pathLength="1" d="M7 10l2 2 3.5-4" />
    <path data-part="time" pathLength="1" d="M7 16h10" />
  </MotionIcon>
);
