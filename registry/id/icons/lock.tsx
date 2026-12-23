"use client";

import { draw, MotionIcon, type MotionIconProps, sweep, type Track } from "../internal/motion-icon";

const tracks: Track[] = [sweep("shackle", 0, 600), draw("glint", 100)];

export const LockIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="4" y="10" width="16" height="11" rx="3" />}
  >
    <path data-part="shackle" pathLength="1" d="M7.5 10V7a4.5 4.5 0 1 1 9 0v3" />
    <rect x="4" y="10" width="16" height="11" rx="3" />
    <path data-part="key" d="M12 14.5v2" style={{ transformOrigin: "12px 15.5px" }} />
    <path data-part="glint" pathLength="1" opacity="0" d="M7 13.25v2.5" />
  </MotionIcon>
);
