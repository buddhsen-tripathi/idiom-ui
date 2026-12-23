"use client";

import { MotionIcon, type MotionIconProps, sweep, transform } from "../internal/motion-icon";

const fabric = "M5.5 4q3.5-2 7.5 0t7.5 0v9q-3.5 2-7.5 0t-7.5 0Z";

const tracks = [
  transform("fabric", ["none", "skewY(6deg) scaleX(.91)", "skewY(-4deg)", "none"], 0, 765),
  sweep("fabric", 0, 760),
];

export const FlagIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d={fabric} data-follow="fabric" style={{ transformOrigin: "5.5px 12px" }} />}
  >
    <path d="M5.5 21V4" />
    <path data-part="fabric" style={{ transformOrigin: "5.5px 12px" }} pathLength="1" d={fabric} />
  </MotionIcon>
);
