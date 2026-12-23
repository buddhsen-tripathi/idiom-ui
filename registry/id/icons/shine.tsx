"use client";

import { draw, MotionIcon, type MotionIconProps, sweep, tint } from "../internal/motion-icon";

const shine = "M12 2.25Q13 11 21.75 12 13 13 12 21.75 11 13 2.25 12 11 11 12 2.25Z";

const tracks = [sweep("outline"), tint("outline", 100), draw("glimmer", 135), draw("echo", 210)];

export const ShineIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d={shine} />}>
    <path data-part="outline" pathLength="1" fill="currentColor" fillOpacity="0" d={shine} />
    <path data-part="glimmer" pathLength="1" opacity="0" d="m17 6 3-3" />
    <path data-part="echo" pathLength="1" opacity="0" d="M7 18l-3 3" />
  </MotionIcon>
);
