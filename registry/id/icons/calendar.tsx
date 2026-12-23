"use client";

import { MotionIcon, type MotionIconProps, reveal, type Track } from "../internal/motion-icon";

const tracks: Track[] = [reveal("corner")];

export const CalendarIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d="M3 10V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3Z" />}
    holdOnHover
  >
    <g>
      <rect x="3" y="5" width="18" height="16" rx="1.8" />
      <path d="M7.5 3v4m9-4v4M3 10h18" />
    </g>
    <path data-part="corner" pathLength="1" opacity="0" d="M14 21v-4.5A2.5 2.5 0 0 1 16.5 14H21" />
  </MotionIcon>
);
