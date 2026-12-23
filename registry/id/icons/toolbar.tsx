"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("first", 0), trace("second", 90), trace("third", 180)];

export const ToolbarIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="9.5" y="6" width="5" height="12" rx="0" />}
  >
    <rect x="2" y="6" width="20" height="12" rx="1.5" />
    <path data-part="first" pathLength="1" d="M7 10v4" />
    <path data-part="second" pathLength="1" d="M12 10v4" />
    <path data-part="third" pathLength="1" d="M17 10v4" />
  </MotionIcon>
);
