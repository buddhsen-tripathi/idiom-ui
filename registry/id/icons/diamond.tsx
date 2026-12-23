"use client";

import { MotionIcon, type MotionIconProps, sweep, tint, transform } from "../internal/motion-icon";

const tracks = [
  sweep("outer"),
  tint("inner", 80),
  transform("inner", ["rotate(0deg)", "rotate(-90deg)"], 95, 580),
];

export const DiamondIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d="M12 2 22 12 12 22 2 12ZM12 7 7 12 12 17 17 12Z" />}
  >
    <path data-part="outer" pathLength="1" d="M12 2 22 12 12 22 2 12Z" />
    <path
      data-part="inner"
      fill="currentColor"
      fillOpacity="0"
      style={{ transformOrigin: "12px 12px" }}
      d="M12 7 17 12 12 17 7 12Z"
    />
  </MotionIcon>
);
