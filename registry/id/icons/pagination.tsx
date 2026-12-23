"use client";

import { MotionIcon, type MotionIconProps, trace, transform } from "../internal/motion-icon";

const tracks = [
  trace("previous", 0, 490),
  transform("index", ["rotate(0deg)", "rotate(180deg)"], 80, 550),
  trace("next", 150, 490),
];

export const PaginationIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d="M7.5 7l-5 5 5 5ZM16.5 7l5 5-5 5Z" />}>
    <path data-part="previous" pathLength="1" d="M7.5 7l-5 5 5 5" />
    <path data-part="index" style={{ transformOrigin: "12px 12px" }} d="M12 8v8" />
    <path data-part="next" pathLength="1" d="M16.5 7l5 5-5 5" />
  </MotionIcon>
);
