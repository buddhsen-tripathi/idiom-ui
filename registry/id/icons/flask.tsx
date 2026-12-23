"use client";

import { MotionIcon, type MotionIconProps, type Track, transform } from "../internal/motion-icon";

const tracks: Track[] = [
  transform("liquid", ["none", "rotate(11deg)", "rotate(-7deg)", "none"], 0, 740),
  {
    part: "bubble",
    frames: { transform: ["none", "translateY(-8px)"], opacity: [0, 1, 0] },
    duration: 590,
    delay: 0,
  },
  {
    part: "small",
    frames: { transform: ["none", "translateY(-7px)"], opacity: [0, 1, 0] },
    duration: 525,
    delay: 165,
  },
];

export const FlaskIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d="M7 14h10l3 5q1 2-2 2H6q-3 0-2-2Z" />}>
    <path d="M9 3h6m-5 0v6L4 19q-1 2 2 2h12q3 0 2-2L14 9V3" />
    <path data-part="liquid" style={{ transformOrigin: "12px 14px" }} d="M7.25 14h9.5" />
    <circle
      data-part="bubble"
      opacity="0"
      fill="currentColor"
      stroke="none"
      cx="11"
      cy="17"
      r="0.95"
    />
    <circle
      data-part="small"
      opacity="0"
      fill="currentColor"
      stroke="none"
      cx="13"
      cy="18"
      r="0.7"
    />
  </MotionIcon>
);
