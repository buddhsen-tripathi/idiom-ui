"use client";

import { MotionIcon, type MotionIconProps, tint, trace } from "../internal/motion-icon";

const tracks = [tint("fold", 0, 435), trace("title", 50), trace("text", 160)];

export const DocumentIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d="M14 3v5h5Z" />}>
    <path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H14l5 5v11.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5Z" />
    <path data-part="fold" fill="currentColor" fillOpacity="0" d="M14 3v5h5" />
    <path data-part="title" pathLength="1" d="M9 12.5h6" />
    <path data-part="text" pathLength="1" d="M9 16.5h4" />
  </MotionIcon>
);
