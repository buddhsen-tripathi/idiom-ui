"use client";

import { draw, MotionIcon, type MotionIconProps, transform } from "../internal/motion-icon";

const tracks = [
  transform(
    "pencil",
    ["none", "translate(2px,-2px)", "translate(-1px,0)", "translate(3px,-1px)", "none"],
    0,
    790,
  ),
  draw("ink", 150),
];

export const EditIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path data-follow="pencil" d="M4 16 14 6l4 4L8 20Z" />}
  >
    <path
      data-part="pencil"
      d="M4 16 16.25 3.75a1 1 0 0 1 1.5 0l2.5 2.5a1 1 0 0 1 0 1.5L8 20H4ZM14 6l4 4"
    />
    <path data-part="ink" pathLength="1" opacity="0" d="M4 21h15" />
  </MotionIcon>
);
