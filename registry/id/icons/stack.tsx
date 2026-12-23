"use client";

import { MotionIcon, type MotionIconProps, sweep, tint, trace } from "../internal/motion-icon";

const top = "M3 9.5 12 4l9 5.5-9 5.25Z";

const tracks = [sweep("top", 0, 620), tint("top", 45), trace("base", 130)];

export const StackIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d={top} />}>
    <path data-part="top" pathLength="1" fill="currentColor" fillOpacity="0" d={top} />
    <path data-part="base" pathLength="1" d="M3 14.5 12 20l9-5.5" />
  </MotionIcon>
);
