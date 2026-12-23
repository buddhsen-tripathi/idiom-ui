"use client";

import { MotionIcon, type MotionIconProps, sweep, tint } from "../internal/motion-icon";

const tracks = [
  sweep("top-left", 0, 470),
  tint("top-left", 0, 430),
  sweep("top-right", 75, 470),
  tint("top-right", 75, 430),
  sweep("bottom-right", 150, 470),
  tint("bottom-right", 150, 430),
  sweep("bottom-left", 225, 470),
  tint("bottom-left", 225, 430),
];

export const GridIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <>
        <rect x="3.25" y="3.25" width="7" height="7" rx="1.4" />
        <rect x="13.75" y="13.75" width="7" height="7" rx="1.4" />
      </>
    }
  >
    <rect
      data-part="top-left"
      pathLength="1"
      fill="currentColor"
      fillOpacity="0"
      x="3.25"
      y="3.25"
      width="7"
      height="7"
      rx="1.4"
    />
    <rect
      data-part="top-right"
      pathLength="1"
      fill="currentColor"
      fillOpacity="0"
      x="13.75"
      y="3.25"
      width="7"
      height="7"
      rx="1.4"
    />
    <rect
      data-part="bottom-right"
      pathLength="1"
      fill="currentColor"
      fillOpacity="0"
      x="13.75"
      y="13.75"
      width="7"
      height="7"
      rx="1.4"
    />
    <rect
      data-part="bottom-left"
      pathLength="1"
      fill="currentColor"
      fillOpacity="0"
      x="3.25"
      y="13.75"
      width="7"
      height="7"
      rx="1.4"
    />
  </MotionIcon>
);
