"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("top", 0), trace("bottom", 125)];

export const ResourcesIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <>
        <rect x="3" y="4.5" width="5" height="5" rx="1" />
        <rect x="3" y="14.5" width="5" height="5" rx="1" />
      </>
    }
  >
    <rect x="3" y="4.5" width="5" height="5" rx="1" />
    <rect x="3" y="14.5" width="5" height="5" rx="1" />
    <path data-part="top" pathLength="1" d="M12 7h9" />
    <path data-part="bottom" pathLength="1" d="M12 17h9" />
  </MotionIcon>
);
