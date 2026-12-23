"use client";

import { MotionIcon, type MotionIconProps, type Track, transform } from "../internal/motion-icon";

const tracks: Track[] = [
  transform("teeth", ["rotate(0deg)", "rotate(36deg)"], 0, 385),
  { part: "hub", duration: 280, frames: { fillOpacity: [0, 0.2] } },
];

export const SettingsIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<circle cx="12" cy="12" r="3.3" />} holdOnHover>
    <path
      data-part="teeth"
      style={{ transformOrigin: "12px 12px" }}
      d="M10 2.75h4l.6 2.3 2 .95 2.25-.9 2 3.5-1.75 1.7v3.4l1.75 1.7-2 3.5-2.25-.9-2 .95-.6 2.3h-4l-.6-2.3-2-.95-2.25.9-2-3.5 1.75-1.7v-3.4L3.15 8.6l2-3.5L7.4 6l2-.95Z"
    />
    <circle
      data-part="hub"
      pathLength="1"
      fill="currentColor"
      fillOpacity="0"
      cx="12"
      cy="12"
      r="3.3"
    />
  </MotionIcon>
);
