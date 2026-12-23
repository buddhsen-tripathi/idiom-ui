"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("cursor"), trace("title", 50), trace("subtitle", 140)];

export const ContentsIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="3" y="9" width="3" height="7" rx="1" />}
  >
    <path d="M3 4.5h18M3 19.5h18" />
    <path data-part="cursor" pathLength="1" d="M3 9v6" />
    <path data-part="title" pathLength="1" d="M7 9.5h12" />
    <path data-part="subtitle" pathLength="1" d="M7 14.5h9" />
  </MotionIcon>
);
