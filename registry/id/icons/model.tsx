"use client";

import { MotionIcon, type MotionIconProps, sweep, transform } from "../internal/motion-icon";

const tracks = [
  sweep("sphere"),
  transform("arc", ["none", "scaleX(-1)", "scaleX(-1)", "none"], 0, 810),
  transform("equator", ["none", "scaleY(-1)", "scaleY(-1)", "none"], 65, 735),
];

export const ModelIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<circle cx="12" cy="12" r="9.25" />}>
    <circle data-part="sphere" pathLength="1" cx="12" cy="12" r="9.25" />
    <path
      data-part="arc"
      style={{ transformOrigin: "12px 12px" }}
      d="M12 2.75c-9 2.5-9 16 0 18.5"
    />
    <path data-part="equator" style={{ transformOrigin: "12px 12px" }} d="M2.75 12q9.25 7 18.5 0" />
  </MotionIcon>
);
