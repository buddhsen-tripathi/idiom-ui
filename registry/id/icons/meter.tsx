"use client";

import { MotionIcon, type MotionIconProps, sweep, transform } from "../internal/motion-icon";

const tracks = [
  sweep("dial", 0, 680),
  transform("needle", ["none", "rotate(-64deg)", "rotate(9deg)", "none"], 0, 765),
];

export const MeterIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d="M12 18l4-8 4.5 8Z" />}>
    <path data-part="dial" pathLength="1" d="M3.5 18a9.5 9.5 0 1 1 17 0Z" />
    <path d="M7 12h1M12 7.5v1" />
    <path data-part="needle" style={{ transformOrigin: "12px 18px" }} d="M12 18l4-8" />
  </MotionIcon>
);
