"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("slash")];

export const HideIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<circle cx="12" cy="12" r="3.25" />}>
    <path d="M6 7Q4 8 2 12q5 8 13 6m-5-12q7-2 12 6l-3 4" />
    <path data-part="slash" pathLength="1" d="m3 3 18 18" />
  </MotionIcon>
);
