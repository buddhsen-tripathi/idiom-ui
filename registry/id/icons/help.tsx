"use client";

import { MotionIcon, type MotionIconProps, reveal, type Track } from "../internal/motion-icon";

const tracks: Track[] = [reveal("hint", 0, 360)];

export const HelpIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<circle cx="12" cy="12" r="9.25" />}
    holdOnHover
  >
    <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 17h.01" />
    <path data-part="question" pathLength="1" d="M9 9a3 3 0 1 1 4 3q-1 0-1 2" />
    <path data-part="hint" pathLength="1" opacity="0" d="M5.5 12A6.5 6.5 0 0 1 12 5.5" />
  </MotionIcon>
);
