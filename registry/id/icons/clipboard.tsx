"use client";

import { MotionIcon, type MotionIconProps, reveal, type Track } from "../internal/motion-icon";

const tracks: Track[] = [
  reveal("first"),
  reveal("second", 60),
  { part: "clip", duration: 280, frames: { fillOpacity: [0, 0.21] } },
];

export const ClipboardIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="8.75" y="2.75" width="6.5" height="4.5" rx="1.25" />}
    holdOnHover
  >
    <path d="M8.75 5H6.5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2.25" />
    <rect
      data-part="clip"
      fill="currentColor"
      fillOpacity="0"
      x="8.75"
      y="2.75"
      width="6.5"
      height="4.5"
      rx="1.25"
    />

    <path data-part="first" pathLength="1" opacity="0" d="M8.5 12.5h7" />
    <path data-part="second" pathLength="1" opacity="0" d="M8.5 16.5h4" />
  </MotionIcon>
);
