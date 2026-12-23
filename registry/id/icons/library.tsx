"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("hills", 0)];

export const LibraryIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d="M3 17l5-5 4 4 3-3 6 6v1.5H3Z" />}>
    <rect x="3" y="6.5" width="18" height="14" rx="1.5" />
    <circle fill="currentColor" stroke="none" cx="16" cy="10.5" r="1.05" />
    <path d="M6 3.25h12" />
    <path data-part="hills" pathLength="1" d="M3 17l5-5 4 4 3-3 6 6" />
  </MotionIcon>
);
