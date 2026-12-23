"use client";

import { MotionIcon, type MotionIconProps, type Track, trace } from "../internal/motion-icon";

const tracks: Track[] = [
  { part: "status", frames: { opacity: [1, 0, 0, 1] }, duration: 510, delay: 15 },
  trace("text", 95),
];

export const BadgeIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="2.5" y="6.5" width="19" height="11" rx="5.5" />}
  >
    <rect x="2.5" y="6.5" width="19" height="11" rx="5.5" />
    <circle data-part="status" fill="currentColor" stroke="none" cx="7.5" cy="12" r="1.35" />
    <path data-part="text" pathLength="1" d="M11.5 12h5.5" />
  </MotionIcon>
);
