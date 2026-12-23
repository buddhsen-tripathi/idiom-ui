"use client";

import { draw, MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("chart", 0), draw("total", 125)];

export const LedgerIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d="M9 4.5v15H5q-2 0-2-2v-11q0-2 2-2Z" />}>
    <rect x="3" y="4.5" width="18" height="15" rx="1.75" />
    <path d="M9 4.5v15" />
    <path data-part="chart" pathLength="1" d="M12 14l2-4 2 1 2-3.5" />
    <path data-part="total" pathLength="1" opacity="0" d="M12 16.5h6" />
  </MotionIcon>
);
