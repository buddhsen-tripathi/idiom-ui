"use client";

import { MotionIcon, type MotionIconProps, tint } from "../internal/motion-icon";

const tracks = [
  tint("start", 0, 475),
  tint("rise", 82, 475),
  tint("peak", 164, 475),
  tint("end", 246, 475),
];

export const HeatmapIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <>
        <rect x="3.75" y="14.75" width="5.5" height="5.5" rx="0.5" />
        <rect x="9.25" y="9.25" width="5.5" height="5.5" rx="0.5" />
        <rect x="14.75" y="3.75" width="5.5" height="5.5" rx="0.5" />
      </>
    }
  >
    <rect x="3.75" y="3.75" width="16.5" height="16.5" rx="1.5" />
    <path d="M9.25 3.75v16.5m5.5-16.5v16.5M3.75 9.25h16.5m-16.5 5.5h16.5" />
    <rect
      data-part="start"
      fill="currentColor"
      fillOpacity="0"
      stroke="none"
      x="3.75"
      y="14.75"
      width="5.5"
      height="5.5"
      rx="0.6"
    />
    <rect
      data-part="rise"
      fill="currentColor"
      fillOpacity="0"
      stroke="none"
      x="9.25"
      y="9.25"
      width="5.5"
      height="5.5"
      rx="0.6"
    />
    <rect
      data-part="peak"
      fill="currentColor"
      fillOpacity="0"
      stroke="none"
      x="14.75"
      y="3.75"
      width="5.5"
      height="5.5"
      rx="0.6"
    />
    <rect
      data-part="end"
      fill="currentColor"
      fillOpacity="0"
      stroke="none"
      x="14.75"
      y="9.25"
      width="5.5"
      height="5.5"
      rx="0.6"
    />
  </MotionIcon>
);
