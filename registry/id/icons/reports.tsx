"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("one", 0), trace("two", 90), trace("three", 180)];

export const ReportsIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="3" y="3.5" width="18" height="11.5" rx="1.25" />}
  >
    <rect x="3" y="3.5" width="18" height="11.5" rx="1.25" />
    <path d="M5 18h14M7 21h10" />
    <path data-part="one" pathLength="1" d="M7.5 11.5v-2" />
    <path data-part="two" pathLength="1" d="M12 11.5V7" />
    <path data-part="three" pathLength="1" d="M16.5 11.5V8.5" />
  </MotionIcon>
);
