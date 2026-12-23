"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("title", 0), trace("text", 100)];

export const CardIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d="M3 9V6.25A1.75 1.75 0 0 1 4.75 4.5h14.5A1.75 1.75 0 0 1 21 6.25V9Z" />}
  >
    <rect x="3" y="4.5" width="18" height="15" rx="1.75" />
    <path d="M3 9h18" />
    <path data-part="title" pathLength="1" d="M7 13h8" />
    <path data-part="text" pathLength="1" d="M7 16.5h5" />
  </MotionIcon>
);
