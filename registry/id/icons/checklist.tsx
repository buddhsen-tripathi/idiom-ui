"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("first"), trace("second", 120)];

export const ChecklistIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <>
        <rect x="11" y="4.5" width="11" height="3" rx="1.5" />
        <rect x="11" y="11.5" width="11" height="3" rx="1.5" />
        <rect x="2" y="18.5" width="20" height="3" rx="1.5" />
      </>
    }
  >
    <path d="M12 6h9m-9 7h9M3 20h18" />
    <path data-part="first" pathLength="1" d="m3 6 2 2 3-4" />
    <path data-part="second" pathLength="1" d="m3 13 2 2 3-4" />
  </MotionIcon>
);
