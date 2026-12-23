"use client";

import { MotionIcon, type MotionIconProps, sweep, trace } from "../internal/motion-icon";

const tracks = [sweep("arc", 0, 740), trace("head", 160, 565)];

export const ReplayIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d="M3.5 4v6h6Z" />}>
    <path data-part="arc" pathLength="1" d="M4.25 9.5a8.25 8.25 0 1 1 1 7.5" />
    <path data-part="head" pathLength="1" d="M3.5 4v6h6" />
  </MotionIcon>
);
