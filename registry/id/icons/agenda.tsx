"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [
  trace("day-1", 0),
  trace("day-2", 55),
  trace("day-3", 110),
  trace("day-4", 165),
  trace("day-5", 220),
];

export const AgendaIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d="M3 10V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3Z" />}
  >
    <g>
      <rect x="3" y="5" width="18" height="16" rx="1.8" />
      <path d="M7.5 3v4m9-4v4M3 10h18" />
    </g>
    <path data-part="day-1" pathLength="1" d="M6.5 14h2" />
    <path data-part="day-2" pathLength="1" d="M11 14h2" />
    <path data-part="day-3" pathLength="1" d="M15.5 14h2" />
    <path data-part="day-4" pathLength="1" d="M6.5 17.5h2" />
    <path data-part="day-5" pathLength="1" d="M11 17.5h2" />
  </MotionIcon>
);
