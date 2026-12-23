"use client";

import { MotionIcon, type MotionIconProps, sweep, tint, trace } from "../internal/motion-icon";

const tracks = [sweep("medal", 0, 725), tint("medal", 75), trace("insignia", 135)];

export const MedalIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<circle cx="12" cy="15" r="6" />}>
    <path d="M8 10 4 3h6l3 6m1-6h6l-4 7" />
    <circle
      data-part="medal"
      pathLength="1"
      fill="currentColor"
      fillOpacity="0"
      cx="12"
      cy="15"
      r="6"
    />
    <path data-part="insignia" pathLength="1" d="M9.5 16l2.5-3 2.5 3" />
  </MotionIcon>
);
