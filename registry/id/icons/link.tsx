"use client";

import { MotionIcon, type MotionIconProps, sweep, trace } from "../internal/motion-icon";

const tracks = [sweep("upper", 0, 545), sweep("lower", 55, 545), trace("join", 125)];

export const LinkIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d="M10 8l3-3a4.5 4.5 0 0 1 6.5 6.5l-3 3Z" />}
  >
    <path data-part="upper" pathLength="1" d="M10 8l3-3a4.5 4.5 0 0 1 6.5 6.5l-3 3" />
    <path data-part="lower" pathLength="1" d="M14 16l-3 3a4.5 4.5 0 0 1-6.5-6.5l3-3" />
    <path data-part="join" pathLength="1" d="M8.75 15.25l6.5-6.5" />
  </MotionIcon>
);
