"use client";

import { MotionIcon, type MotionIconProps, sweep, trace } from "../internal/motion-icon";

const tracks = [sweep("lens"), trace("vertical", 90), trace("horizontal", 165)];

export const AutocompleteIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<circle cx="9.5" cy="10.75" r="6.5" />}>
    <circle data-part="lens" pathLength="1" cx="9.5" cy="10.75" r="6.5" />
    <path d="M14.25 15.5 20 21" />
    <path data-part="vertical" pathLength="1" d="M19 2.5v6" />
    <path data-part="horizontal" pathLength="1" d="M16 5.5h6" />
  </MotionIcon>
);
