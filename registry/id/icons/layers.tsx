"use client";

import { MotionIcon, type MotionIconProps, sweep, tint, trace } from "../internal/motion-icon";

const top = "M12 3l9.5 4.75L12 12.5 2.5 7.75Z";

const tracks = [sweep("top", 0, 590), tint("top"), trace("middle", 90), trace("base", 185)];

export const LayersIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d={top} />}>
    <path data-part="top" pathLength="1" fill="currentColor" fillOpacity="0" d={top} />
    <path data-part="middle" pathLength="1" d="M2.5 12.25 12 17l9.5-4.75" />
    <path data-part="base" pathLength="1" d="M2.5 16.5l9.5 4.75 9.5-4.75" />
  </MotionIcon>
);
