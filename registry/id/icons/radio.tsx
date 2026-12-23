"use client";

import { MotionIcon, type MotionIconProps, type Track, transform } from "../internal/motion-icon";

const tracks: Track[] = [
  { part: "button", duration: 280, frames: { fillOpacity: [0, 0.3] } },
  transform("button", ["none", "scale(1.28)"], 0, 285),
];

export const RadioIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <circle
        data-follow="button"
        style={{ transformOrigin: "12px 12px" }}
        cx="12"
        cy="12"
        r="3.5"
      />
    }
    holdOnHover
  >
    <circle data-part="ring" pathLength="1" cx="12" cy="12" r="9.25" />
    <circle
      data-part="button"
      fill="currentColor"
      fillOpacity="0"
      style={{ transformOrigin: "12px 12px" }}
      cx="12"
      cy="12"
      r="3.5"
    />
  </MotionIcon>
);
