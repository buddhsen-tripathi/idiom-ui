"use client";

import { MotionIcon, type MotionIconProps, reveal, type Track } from "../internal/motion-icon";

const tracks: Track[] = [reveal("reflection"), reveal("glint", 75, 180)];

export const SearchIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<circle cx="10.5" cy="10.5" r="7.25" />}
    holdOnHover
  >
    <circle data-part="rim" pathLength="1" cx="10.5" cy="10.5" r="7.25" />
    <path d="M15.75 15.75 21 21" />
    <path data-part="reflection" pathLength="1" opacity="0" d="M6.5 10.5a4 4 0 0 1 4-4" />
    <path data-part="glint" pathLength="1" opacity="0" d="M13 12.75q-.5.75-1.25 1.1" />
  </MotionIcon>
);
