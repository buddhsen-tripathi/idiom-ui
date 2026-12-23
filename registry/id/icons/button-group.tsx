"use client";

import { MotionIcon, type MotionIconProps, tint } from "../internal/motion-icon";

const tracks = [tint("left", 0, 400), tint("center", 120, 400), tint("right", 240, 400)];

export const ButtonGroupIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="9" y="7" width="6" height="10" rx="0" />}
  >
    <rect x="2" y="7" width="20" height="10" rx="1.5" />
    <path d="M9 7v10M15 7v10" />
    <rect
      data-part="left"
      fill="currentColor"
      fillOpacity="0"
      stroke="none"
      x="2"
      y="7"
      width="7"
      height="10"
      rx="1"
    />
    <rect
      data-part="center"
      fill="currentColor"
      fillOpacity="0"
      stroke="none"
      x="9"
      y="7"
      width="6"
      height="10"
      rx="1"
    />
    <rect
      data-part="right"
      fill="currentColor"
      fillOpacity="0"
      stroke="none"
      x="15"
      y="7"
      width="7"
      height="10"
      rx="1"
    />
  </MotionIcon>
);
