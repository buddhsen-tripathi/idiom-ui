"use client";

import { MotionIcon, type MotionIconProps, type Track, transform } from "../internal/motion-icon";

const tracks: Track[] = [
  { part: "track", duration: 280, frames: { fillOpacity: [0, 0.25] } },
  transform("thumb", ["none", "scale(1.25, .85)"], 0, 280),
];

export const SwitchIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="2.5" y="6.5" width="19" height="11" rx="5.5" />}
    holdOnHover
  >
    <rect
      data-part="track"
      fill="currentColor"
      fillOpacity="0"
      x="2.5"
      y="6.5"
      width="19"
      height="11"
      rx="5.5"
    />
    <circle
      data-part="thumb"
      style={{ transformOrigin: "16px 12px" }}
      fill="currentColor"
      stroke="none"
      cx="16"
      cy="12"
      r="3"
    />
  </MotionIcon>
);
