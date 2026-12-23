"use client";

import { draw, MotionIcon, type MotionIconProps, sweep } from "../internal/motion-icon";

const tracks = [sweep("slot"), draw("empty", 130)];

export const EmptyIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d="M3 14h5l2 2h4l2-2h5v5.5H3Z" />}>
    <path d="M7 5h10l4 9v5.5H3V14Z" />
    <path data-part="slot" pathLength="1" d="M3 14h5l2 2h4l2-2h5" />
    <path data-part="empty" pathLength="1" opacity="0" d="M9 10h6" />
  </MotionIcon>
);
