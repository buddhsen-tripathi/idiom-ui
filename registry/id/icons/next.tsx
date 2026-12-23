"use client";

import {
  MotionIcon,
  type MotionIconProps,
  reveal,
  type Track,
  transform,
} from "../internal/motion-icon";

const tracks: Track[] = [
  reveal("shaft", 15),
  transform("tip", ["none", "translate(4px, 0px)"], 0, 300),
];

export const NextIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path data-follow="tip" d="M9 5.5l6.5 6.5L9 18.5Z" />}
    holdOnHover
  >
    <path data-part="tip" d="M9 5.5l6.5 6.5L9 18.5" />
    <path data-part="shaft" pathLength="1" opacity="0" d="M4 12h14.5" />
  </MotionIcon>
);
