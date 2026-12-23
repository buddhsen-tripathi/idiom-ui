"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("first", 0), trace("second", 120)];

export const ClipboardTextIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="8.75" y="2.75" width="6.5" height="4.5" rx="1.25" />}
  >
    <path d="M8.75 5H6.5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2.25" />
    <rect x="8.75" y="2.75" width="6.5" height="4.5" rx="1.25" />
    <path data-part="first" pathLength="1" d="M8.5 12h7" />
    <path data-part="second" pathLength="1" d="M8.5 16h4" />
  </MotionIcon>
);
