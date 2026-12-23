"use client";

import { MotionIcon, type MotionIconProps, sweep } from "../internal/motion-icon";

const tracks = [sweep("signal", 0, 815)];

export const PulseIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d="M7 12l3-9 4 18 3-9Z" />}>
    <path data-part="signal" pathLength="1" d="M2 12h5l3-9 4 18 3-9h5" />
  </MotionIcon>
);
