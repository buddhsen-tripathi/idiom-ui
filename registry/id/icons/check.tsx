"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("tick")];

export const CheckIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d="M4 12l5 5L20 6v4L9 21l-5-5Z" />}>
    <path data-part="tick" pathLength="1" d="M4 12l5 5L20 6" />
  </MotionIcon>
);
