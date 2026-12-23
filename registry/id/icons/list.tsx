"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("first", 0), trace("second", 80), trace("third", 160)];

export const ListIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <>
        <circle cx="4.5" cy="6" r="2.6" />
        <circle cx="4.5" cy="12" r="2.6" />
        <circle cx="4.5" cy="18" r="2.6" />
      </>
    }
  >
    <circle fill="currentColor" stroke="none" cx="4.5" cy="6" r="1.05" />
    <path data-part="first" pathLength="1" d="M9 6h11" />
    <circle fill="currentColor" stroke="none" cx="4.5" cy="12" r="1.05" />
    <path data-part="second" pathLength="1" d="M9 12h11" />
    <circle fill="currentColor" stroke="none" cx="4.5" cy="18" r="1.05" />
    <path data-part="third" pathLength="1" d="M9 18h11" />
  </MotionIcon>
);
