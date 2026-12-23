"use client";

import { MotionIcon, type MotionIconProps, sweep, type Track } from "../internal/motion-icon";

const ribbon = "M5.5 5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v16L12 16.75 5.5 21Z";

const tracks: Track[] = [
  { part: "ribbon", duration: 280, frames: { fillOpacity: [0, 0.21] } },
  sweep("mark", 0, 495),
];

export const BookmarkIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d={ribbon} />}>
    <path data-part="ribbon" fill="currentColor" fillOpacity="0" d={ribbon} />
    <path data-part="mark" pathLength="1" d="M9 9.5l2 2 4-4" />
  </MotionIcon>
);
