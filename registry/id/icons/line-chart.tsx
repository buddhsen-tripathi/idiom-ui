"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("trend")];

export const LineChartIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d="M6 14l4-6 5 5 6-9v17H6Z" />}>
    <path d="M3 3v18h18" />
    <path data-part="trend" pathLength="1" d="M6 14l4-6 5 5 6-9" />
  </MotionIcon>
);
