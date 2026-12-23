"use client";

import { MotionIcon, type MotionIconProps, type Track, tint } from "../internal/motion-icon";

const tracks: Track[] = [
  tint("top", 0, 470),
  tint("bottom", 205, 470),
  { part: "first", frames: { opacity: [1, 0, 0, 1] }, duration: 310, delay: 0 },
  { part: "second", frames: { opacity: [1, 0, 0, 1] }, duration: 310, delay: 160 },
];

export const ServerIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="3.75" y="3.75" width="16.5" height="6.5" rx="1.5" />}
  >
    <rect
      data-part="top"
      fill="currentColor"
      fillOpacity="0"
      x="3.75"
      y="3.75"
      width="16.5"
      height="6.5"
      rx="1.5"
    />
    <rect
      data-part="bottom"
      fill="currentColor"
      fillOpacity="0"
      x="3.75"
      y="13.75"
      width="16.5"
      height="6.5"
      rx="1.5"
    />
    <circle data-part="first" fill="currentColor" stroke="none" cx="7" cy="7" r="1.1" />
    <circle data-part="second" fill="currentColor" stroke="none" cx="7" cy="17" r="1.1" />
  </MotionIcon>
);
