"use client";

import { draw, MotionIcon, type MotionIconProps, sweep, tint } from "../internal/motion-icon";

const tracks = [sweep("back"), tint("front"), draw("action", 105)];

export const LayerDialogIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d="M7.5 7V3.5h13v13h-3.75V7Z" />}>
    <path data-part="back" pathLength="1" d="M7.5 7V3.5h13v13h-3.75" />
    <rect
      data-part="front"
      fill="currentColor"
      fillOpacity="0"
      x="3.5"
      y="7"
      width="13.25"
      height="13.5"
      rx="1.5"
    />
    <path data-part="action" pathLength="1" opacity="0" d="M7 16h5" />
  </MotionIcon>
);
