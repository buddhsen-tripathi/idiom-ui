"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("first", 0), trace("second", 110)];

export const InputAreaIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="3" y="4.5" width="18" height="15" rx="1.75" />}
  >
    <rect x="3" y="4.5" width="18" height="15" rx="1.75" />
    <path d="M15.5 16.75l2.75-2.75" />
    <path data-part="first" pathLength="1" d="M6.75 9h10.5" />
    <path data-part="second" pathLength="1" d="M6.75 13h5.5" />
  </MotionIcon>
);
