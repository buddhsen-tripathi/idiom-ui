"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("head", 0), trace("row", 80), trace("divider", 150)];

export const TableIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d="M3 9.5V6.25Q3 4.5 4.75 4.5h14.5Q21 4.5 21 6.25V9.5Z" />}
  >
    <rect x="3" y="4.5" width="18" height="15" rx="1.75" />
    <path data-part="head" pathLength="1" d="M3 9.5h18" />
    <path data-part="row" pathLength="1" d="M3 14.5h18" />
    <path data-part="divider" pathLength="1" d="M10 9.5v10" />
  </MotionIcon>
);
