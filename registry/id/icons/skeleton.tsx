"use client";

import { MotionIcon, type MotionIconProps, sweep, tint } from "../internal/motion-icon";

const tracks = [sweep("title"), tint("title"), sweep("text", 155), tint("text", 155)];

export const SkeletonIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="3" y="5" width="18" height="4.5" rx="1.3" />}
  >
    <rect
      data-part="title"
      pathLength="1"
      fill="currentColor"
      fillOpacity="0"
      x="3"
      y="5"
      width="18"
      height="4.5"
      rx="1.3"
    />
    <rect
      data-part="text"
      pathLength="1"
      fill="currentColor"
      fillOpacity="0"
      x="3"
      y="14.5"
      width="12"
      height="4.5"
      rx="1.3"
    />
  </MotionIcon>
);
