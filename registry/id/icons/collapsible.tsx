"use client";

import {
  MotionIcon,
  type MotionIconProps,
  reveal,
  type Track,
  transform,
} from "../internal/motion-icon";

const tracks: Track[] = [
  transform("top", ["none", "translate(0px, -1px)"], 0, 300),
  transform("base", ["none", "translate(0px, 1px)"], 0, 300),
  transform("fold", ["none", "translate(0px, 1.5px)"], 0, 300),
  reveal("line", 60),
];

export const CollapsibleIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path data-follow="fold" d="M8 10l4 4 4-4Z" />}
    holdOnHover
  >
    <path data-part="top" d="M3 5h18" />
    <path data-part="base" d="M3 19h18" />
    <path data-part="fold" style={{ transformOrigin: "12px 12px" }} d="M8 10l4 4 4-4" />
    <path data-part="line" pathLength="1" opacity="0" d="M8 8h8" />
  </MotionIcon>
);
