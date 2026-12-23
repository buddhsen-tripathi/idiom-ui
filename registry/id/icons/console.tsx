"use client";

import { MotionIcon, type MotionIconProps, type Track, trace } from "../internal/motion-icon";

const tracks: Track[] = [
  trace("prompt", 0),
  { part: "cursor", frames: { opacity: [1, 0, 0, 1] }, duration: 465, delay: 110 },
];

export const ConsoleIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d="M9 4.5v15H5q-2 0-2-2v-11q0-2 2-2Z" />}>
    <rect x="3" y="4.5" width="18" height="15" rx="1.75" />
    <path d="M9 4.5v15" />
    <circle fill="currentColor" stroke="none" cx="6" cy="9" r="0.85" />
    <circle fill="currentColor" stroke="none" cx="6" cy="13.5" r="0.85" />
    <path data-part="prompt" pathLength="1" d="M12 9l3 3-3 3" />
    <path data-part="cursor" d="M16 15h2" />
  </MotionIcon>
);
