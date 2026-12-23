"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("first", 0), trace("second", 125)];

export const TasksIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d="M9 4.5v15H5q-2 0-2-2v-11q0-2 2-2Z" />}>
    <rect x="3" y="4.5" width="18" height="15" rx="1.75" />
    <circle fill="currentColor" stroke="none" cx="7" cy="9" r="1.05" />
    <circle fill="currentColor" stroke="none" cx="7" cy="15" r="1.05" />
    <path data-part="first" pathLength="1" d="M11 9h6" />
    <path data-part="second" pathLength="1" d="M11 15h4" />
  </MotionIcon>
);
