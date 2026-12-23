"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [
  trace("stem", 0),
  trace("left", 70),
  trace("right", 140),
  trace("top", 210),
  trace("base", 280),
];

export const SnowflakeIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d="M12 2.5l8.25 4.75v9.5L12 21.5l-8.25-4.75v-9.5Z" />}
  >
    <path data-part="stem" pathLength="1" d="M12 2.5v19" />
    <path data-part="left" pathLength="1" d="M3.75 7.25 20.25 16.75" />
    <path data-part="right" pathLength="1" d="M3.75 16.75 20.25 7.25" />
    <path data-part="top" pathLength="1" d="M9 5.5l3-3 3 3" />
    <path data-part="base" pathLength="1" d="M9 18.5l3 3 3-3" />
  </MotionIcon>
);
