"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("slash", 0), trace("cross", 130)];

export const VariableIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d="M5.5 4Q2 12 5.5 20h13q3.5-8 0-16Z" />}>
    <path d="M5.5 4Q2 12 5.5 20m13-16q3.5 8 0 16" />
    <path data-part="slash" pathLength="1" d="M9 15l6-6" />
    <path data-part="cross" pathLength="1" d="M9 9l6 6" />
  </MotionIcon>
);
