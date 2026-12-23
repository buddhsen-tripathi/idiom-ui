"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("line")];

export const TrendIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d="M4 18 10 12l4 3 6-9v12Z" />}>
    <path d="M14 6h6v6" />
    <path data-part="line" pathLength="1" d="M4 18 10 12l4 3 6-9" />
  </MotionIcon>
);
