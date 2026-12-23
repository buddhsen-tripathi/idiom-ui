"use client";

import { draw, MotionIcon, type MotionIconProps, sweep, trace } from "../internal/motion-icon";

const tracks = [sweep("front", 0, 690), trace("back", 95), draw("stamp", 45)];

export const CoinsIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<circle cx="10" cy="10" r="7" />}>
    <circle data-part="front" pathLength="1" cx="10" cy="10" r="7" />
    <path data-part="back" pathLength="1" d="M19.5 9.5A7 7 0 0 1 10 20" />
    <path data-part="stamp" pathLength="1" opacity="0" d="M10 7v6" />
  </MotionIcon>
);
