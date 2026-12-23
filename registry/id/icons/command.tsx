"use client";

import { MotionIcon, type MotionIconProps, sweep } from "../internal/motion-icon";

const loop = "M9 9H6a3 3 0 1 1 3-3v12a3 3 0 1 1-3-3h12a3 3 0 1 1-3 3V6a3 3 0 1 1 3 3Z";

const tracks = [sweep("loop", 0, 920)];

export const CommandIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d={loop} />}>
    <path data-part="loop" pathLength="1" d={loop} />
  </MotionIcon>
);
