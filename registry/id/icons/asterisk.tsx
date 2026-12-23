"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [
  trace("north", 0),
  trace("north-east", 75),
  trace("east", 150),
  trace("south-east", 225),
];

export const AsteriskIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <path d="M12 3 14 7 18.4 5.6 17 10 21 12 17 14 18.4 18.4 14 17 12 21 10 17 5.6 18.4 7 14 3 12 7 10 5.6 5.6 10 7Z" />
    }
  >
    <path data-part="north" pathLength="1" d="M12 3v18" />
    <path data-part="north-east" pathLength="1" d="M18.4 5.6 5.6 18.4" />
    <path data-part="east" pathLength="1" d="M21 12H3" />
    <path data-part="south-east" pathLength="1" d="M18.4 18.4 5.6 5.6" />
  </MotionIcon>
);
