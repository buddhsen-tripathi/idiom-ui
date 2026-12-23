"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("action", 150), trace("slash", 0), trace("cross", 95)];

export const DialogIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d="M3 12h18v5.75q0 1.75-1.75 1.75H4.75Q3 19.5 3 17.75Z" />}
  >
    <rect x="3" y="4.5" width="18" height="15" rx="1.75" />
    <path data-part="action" pathLength="1" d="M7 15h5" />
    <path data-part="slash" pathLength="1" d="M15 8l2.5 2.5" />
    <path data-part="cross" pathLength="1" d="M17.5 8 15 10.5" />
  </MotionIcon>
);
