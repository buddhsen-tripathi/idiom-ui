"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("first", 0), trace("second", 140)];

export const PanelRightIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d="M13.5 4.5h6q1.5 0 1.5 1.5v12q0 1.5-1.5 1.5h-6Z" />}
  >
    <rect x="3" y="4.5" width="18" height="15" rx="1.75" />
    <path d="M13.5 4.5v15" />
    <path data-part="first" pathLength="1" d="M16.25 9h2" />
    <path data-part="second" pathLength="1" d="M16.25 13h2" />
  </MotionIcon>
);
