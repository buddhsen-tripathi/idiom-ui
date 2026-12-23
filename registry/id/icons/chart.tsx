"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("first", 0), trace("second", 70), trace("third", 140), trace("fourth", 210)];

export const ChartIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <>
        <rect x="6" y="12" width="3" height="9" rx="0.8" />
        <rect x="10.5" y="6" width="3" height="15" rx="0.8" />
        <rect x="15" y="9" width="3" height="12" rx="0.8" />
        <rect x="19.5" y="4" width="3" height="17" rx="0.8" />
      </>
    }
  >
    <path d="M3 3v18h18" />
    <path data-part="first" pathLength="1" d="M7.5 17v-5" />
    <path data-part="second" pathLength="1" d="M12 17V6" />
    <path data-part="third" pathLength="1" d="M16.5 17V9" />
    <path data-part="fourth" pathLength="1" d="M21 17V4" />
  </MotionIcon>
);
