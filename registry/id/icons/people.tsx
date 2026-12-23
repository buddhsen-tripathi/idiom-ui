"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("head", 0), trace("shoulder", 135)];

export const PeopleIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<circle cx="9" cy="7.5" r="3.5" />}>
    <circle cx="9" cy="7.5" r="3.5" />
    <path d="M2.5 20q0-6 6.5-6t6.5 6" />
    <path data-part="head" pathLength="1" d="M16.25 4.5a3.5 3.5 0 0 1 0 6.25" />
    <path data-part="shoulder" pathLength="1" d="M17.5 14.5q4 .75 4 5.5" />
  </MotionIcon>
);
