"use client";

import { MotionIcon, type MotionIconProps, sweep, transform } from "../internal/motion-icon";

const tracks = [
  sweep("arc", 0, 770),
  transform("hands", ["rotate(0deg)", "rotate(-360deg)"], 0, 770),
];

export const RecentIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d="M12 4a8 8 0 0 1 7 12l-7-4Z" />}>
    <path data-part="arc" pathLength="1" d="M4.25 9.5a8.25 8.25 0 1 1 1 7.5" />
    <path d="M3.5 4v6h6" />
    <path data-part="hands" style={{ transformOrigin: "12px 12px" }} d="M12 7.5V12l3 2" />
  </MotionIcon>
);
