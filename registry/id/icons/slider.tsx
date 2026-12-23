"use client";

import { draw, MotionIcon, type MotionIconProps, transform } from "../internal/motion-icon";

const tracks = [
  transform("thumb", ["none", "translateX(-6px)", "translateX(5px)", "none"], 0, 800),
  transform("level", ["none", "scaleX(.4)", "scaleX(1.5)", "none"], 0, 800),
  draw("tick", 180),
];

export const SliderIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <rect
        data-part="level"
        style={{ transformOrigin: "3px 12px" }}
        x="3"
        y="10"
        width="10"
        height="4"
        rx="2"
      />
    }
  >
    <path d="M3 12h18" />
    <circle data-part="thumb" fill="currentColor" stroke="none" cx="13" cy="12" r="2.8" />
    <path data-part="tick" pathLength="1" opacity="0" d="M18 6v1.5" />
  </MotionIcon>
);
