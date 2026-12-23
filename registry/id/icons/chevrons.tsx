"use client";

import {
  MotionIcon,
  type MotionIconProps,
  reveal,
  type Track,
  transform,
} from "../internal/motion-icon";

const tracks: Track[] = [
  transform("up", ["none", "translate(0px, -1.25px)"], 0, 300),
  transform("down", ["none", "translate(0px, 1.25px)"], 0, 300),
  reveal("middle", 55),
];

export const ChevronsIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <>
        <path data-follow="up" d="M8 9l4-4 4 4Z" />
        <path data-follow="down" d="M8 15l4 4 4-4Z" />
      </>
    }
    holdOnHover
  >
    <path data-part="up" pathLength="1" d="M8 9l4-4 4 4" />
    <path data-part="down" pathLength="1" d="M8 15l4 4 4-4" />
    <path data-part="middle" pathLength="1" opacity="0" d="M8 12h8" />
  </MotionIcon>
);
