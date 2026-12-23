"use client";

import { draw, MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("back", 0), draw("detail", 100)];

export const LayerCardIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d="M7 7.5V4h14v12h-3.5V7.5Z" />}>
    <rect x="3" y="7.5" width="14.5" height="12.5" rx="1.5" />
    <path d="M3 12h14.5" />
    <path data-part="back" pathLength="1" d="M7 7.5V4h14v12h-3.5" />
    <path data-part="detail" pathLength="1" opacity="0" d="M6.5 16h4" />
  </MotionIcon>
);
