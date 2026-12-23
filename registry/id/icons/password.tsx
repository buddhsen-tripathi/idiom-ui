"use client";

import { MotionIcon, type MotionIconProps, type Track } from "../internal/motion-icon";

const tracks: Track[] = [
  { part: "digit-1", frames: { opacity: [1, 0, 0, 1] }, duration: 520, delay: 0 },
  { part: "digit-2", frames: { opacity: [1, 0, 0, 1] }, duration: 520, delay: 80 },
  { part: "digit-3", frames: { opacity: [1, 0, 0, 1] }, duration: 520, delay: 160 },
];

export const PasswordIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="4.75" y="10" width="14.5" height="11" rx="1.75" />}
  >
    <rect x="4.75" y="10" width="14.5" height="11" rx="1.75" />
    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    <circle data-part="digit-1" fill="currentColor" stroke="none" cx="8.5" cy="15.5" r="0.95" />
    <circle data-part="digit-2" fill="currentColor" stroke="none" cx="12" cy="15.5" r="0.95" />
    <circle data-part="digit-3" fill="currentColor" stroke="none" cx="15.5" cy="15.5" r="0.95" />
  </MotionIcon>
);
