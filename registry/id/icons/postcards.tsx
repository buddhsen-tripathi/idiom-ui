"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("back"), trace("landscape", 100)];

export const PostcardsIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d="M7.75 16.5 11 11l3.5 2 2.25-2.5 4 4 .75 3-13 2.75Z" />}
  >
    <path data-part="back" pathLength="1" d="M2.75 5.75 4.5 20.5" />
    <path d="M5.5 6.5l13-2.75 3 13.75-13 2.75Z" />
    <path data-part="landscape" pathLength="1" d="M7.75 16.5 11 11l3.5 2 2.25-2.5 4 4" />
  </MotionIcon>
);
