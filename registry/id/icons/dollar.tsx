"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("curve")];

export const DollarIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d="M12 5C5 4.5 4 11 12 12V5Zm0 7v7c7 1 7-6 0-7Z" />}
  >
    <path d="M12 3v18" />
    <path data-part="curve" pathLength="1" d="M17 7c-1-3-10-3-10 1 0 5 10 2 10 7 0 5-9 5-10 1" />
  </MotionIcon>
);
