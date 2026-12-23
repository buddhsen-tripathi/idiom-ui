"use client";

import { MotionIcon, type MotionIconProps, sweep, trace } from "../internal/motion-icon";

const tracks = [sweep("ring"), trace("first", 135), trace("second", 55)];

export const KeyIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<circle cx="15.75" cy="8.25" r="5.25" />}>
    <circle data-part="ring" pathLength="1" cx="15.75" cy="8.25" r="5.25" />
    <path d="M12 12l-9 9" />
    <path data-part="first" pathLength="1" d="M5.5 18.5 8 21" />
    <path data-part="second" pathLength="1" d="M8.5 15.5 11 18" />
  </MotionIcon>
);
