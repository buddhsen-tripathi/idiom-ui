"use client";

import { MotionIcon, type MotionIconProps, sweep, tint, trace } from "../internal/motion-icon";

const tracks = [sweep("top"), tint("top"), trace("sector", 100)];

export const DatabaseIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<ellipse cx="12" cy="6" rx="8" ry="3" />}>
    <path d="M4 6v12a8 3 0 0 0 16 0V6" />
    <ellipse
      data-part="top"
      pathLength="1"
      fill="currentColor"
      fillOpacity="0"
      cx="12"
      cy="6"
      rx="8"
      ry="3"
    />
    <path data-part="sector" pathLength="1" d="M4 12a8 3 0 0 0 16 0" />
  </MotionIcon>
);
