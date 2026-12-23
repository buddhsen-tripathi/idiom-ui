"use client";

import { MotionIcon, type MotionIconProps, tint, trace } from "../internal/motion-icon";

const tracks = [trace("left", 0), trace("right", 75), trace("axis", 130), tint("face", 150)];

export const CubeIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d="M12 2.5 21 7.5l-9 5-9-5Z" />}>
    <path d="M12 2.5 21 7.5v9l-9 5-9-5v-9Z" />
    <path data-part="left" pathLength="1" d="M3 7.5l9 5" />
    <path data-part="right" pathLength="1" d="M21 7.5l-9 5" />
    <path data-part="axis" pathLength="1" d="M12 12.5v9" />
    <path
      data-part="face"
      fill="currentColor"
      fillOpacity="0"
      stroke="none"
      d="M3 7.5l9 5v9l-9-5Z"
    />
  </MotionIcon>
);
