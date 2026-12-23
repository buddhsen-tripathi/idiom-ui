"use client";

import { draw, MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("line", 0), draw("chart", 110)];

export const DashboardIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d="M3.25 10 12 3l8.75 7Z" />}>
    <path d="M3.25 10 12 3l8.75 7v9a1.5 1.5 0 0 1-1.5 1.5H4.75a1.5 1.5 0 0 1-1.5-1.5Z" />
    <path data-part="line" pathLength="1" d="M8.5 16h7" />
    <path data-part="chart" pathLength="1" opacity="0" d="M7 13l3-3 2 2 4-4" />
  </MotionIcon>
);
