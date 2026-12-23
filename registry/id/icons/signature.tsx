"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("ink")];

export const SignatureIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d="M4 16q6-14 8-11t-4 11Z" />}>
    <path d="M3 20h18" />
    <path data-part="ink" pathLength="1" d="M4 16q6-14 8-11t-4 11q6-6 6-3t6-2" />
  </MotionIcon>
);
