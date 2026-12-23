"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("text", 0)];

export const InputGroupIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d="M9 6v12H3.5Q2 18 2 16.5v-9Q2 6 3.5 6Z" />}
  >
    <rect x="2" y="6" width="20" height="12" rx="1.5" />
    <path d="M9 6v12M4.5 12h2" />
    <path data-part="text" pathLength="1" d="M12.5 12h5.75" />
  </MotionIcon>
);
