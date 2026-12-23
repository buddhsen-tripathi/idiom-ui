"use client";

import { MotionIcon, type MotionIconProps, type Track } from "../internal/motion-icon";

const spark = "M10 6q1 7 8 8-7 1-8 8-1-7-8-8 7-1 8-8Z";

const tracks: Track[] = [
  { part: "star", frames: { transform: ["none", "scale(.7) rotate(-15deg)", "rotate(90deg)"] } },
  {
    part: "plus",
    frames: { transform: ["scale(1)", "scale(0.15)", "scale(1.1)", "scale(1)"] },
    delay: 80,
  },
];

export const SparkIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d={spark} data-follow="star" style={{ transformOrigin: "10px 14px" }} />}
  >
    <path data-part="star" style={{ transformOrigin: "10px 14px" }} d={spark} />
    <path data-part="plus" style={{ transformOrigin: "18px 5px" }} d="M18 2v6m-3-3h6" />
  </MotionIcon>
);
