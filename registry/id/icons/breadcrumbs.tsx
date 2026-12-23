"use client";

import { MotionIcon, type MotionIconProps, tint, trace } from "../internal/motion-icon";

const tracks = [tint("parent", 0, 420), trace("crumb", 30, 520), tint("child", 245, 420)];

export const BreadcrumbsIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <>
        <rect x="2" y="8" width="5" height="8" rx="1" />
        <rect x="17" y="8" width="5" height="8" rx="1" />
      </>
    }
  >
    <rect
      data-part="parent"
      fill="currentColor"
      fillOpacity="0"
      x="2"
      y="8"
      width="5"
      height="8"
      rx="1"
    />
    <path data-part="crumb" pathLength="1" d="M10.5 9l3 3-3 3" />
    <rect
      data-part="child"
      fill="currentColor"
      fillOpacity="0"
      x="17"
      y="8"
      width="5"
      height="8"
      rx="1"
    />
  </MotionIcon>
);
