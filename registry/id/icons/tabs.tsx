"use client";

import { MotionIcon, type MotionIconProps, reveal, type Track } from "../internal/motion-icon";

const tracks: Track[] = [
  { part: "second", duration: 280, frames: { fillOpacity: [0, 0.19] } },
  reveal("preview", 60, 220),
];

export const TabsIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    holdOnHover
    secondary={<path d="M3 13V8q0-1 1-1h5q1 0 1 1v5Z" />}
  >
    <path d="M3 17h18" opacity=".35" />
    <path data-part="first" fill="currentColor" fillOpacity="0" d="M3 13V8q0-1 1-1h5q1 0 1 1v5" />
    <path data-part="second" fill="currentColor" fillOpacity="0" d="M14 13V8q0-1 1-1h5q1 0 1 1v5" />
    <path d="M3 17h7" />
    <path data-part="preview" pathLength="1" opacity="0" d="M15.75 10.5h3.5" />
  </MotionIcon>
);
